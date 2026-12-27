/*
 * SPDX-FileCopyrightText: 2007-2015 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"
namespace frepple {

const MetaCategory* Flow::metadata;
const MetaClass* FlowStart::metadata;
const MetaClass* FlowEnd::metadata;

int Flow::initialize() {
  // Initialize the metadata
  int ok = 0;
  metadata = MetaCategory::registerCategory<Flow>(
      "flow", "flows", Association<Operation, Buffer, Flow>::reader, finder);
  registerFields<Flow>(const_cast<MetaCategory*>(metadata));
  FlowStart::metadata = MetaClass::registerClass<FlowStart>(
      "flow", "flow_start", Object::create<FlowStart>, true);
  FlowEnd::metadata = MetaClass::registerClass<FlowEnd>(
      "flow", "flow_end", Object::create<FlowEnd>);

  // Initialize the Flow type
  auto& x = FreppleCategory<Flow>::getPythonType();
  x.setName("flow");
  x.setDoc("Frepple flow");
  x.supportgetattro();
  x.supportsetattro();
  x.supportcreate(create);
  x.addMethod("toXML", toXML, METH_VARARGS, "return a XML representation");
  metadata->setPythonClass(x);
  FlowStart::metadata->setPythonClass(x);
  FlowEnd::metadata->setPythonClass(x);
  return ok + x.typeReady();
}

Flow::~Flow() {
  // Set a flag to make sure the level computation is triggered again
  HasLevel::triggerLazyRecomputation();

  // Delete existing flowplans
  if (getOperation() && getBuffer()) {
    // Loop over operationplans
    for (OperationPlan::iterator i(getOperation()); i != OperationPlan::end();
         ++i)
      // Loop over flowplans
      for (auto j = i->beginFlowPlans(); j != i->endFlowPlans();) {
        if (j->getFlow() == this)
          j.deleteFlowPlan();
        else
          ++j;
      }
  }

  // Delete the flow from the operation and the buffer
  if (getOperation()) getOperation()->flowdata.erase(this);
  if (getBuffer()) getBuffer()->flows.erase(this);
}

PyObject* Flow::create(PyTypeObject*, PyObject*, PyObject* kwds) {
  try {
    // Pick up the operation
    PyObject* oper = kwds ? PyDict_GetItemString(kwds, "operation") : nullptr;
    if (!oper) throw DataException("missing operation on Flow");
    if (!PythonObject::checkType(oper, Operation::metadata->pythonClass))
      throw DataException("flow operation must be of type operation");
    auto* cpp_oper = PythonObject::cast<Operation>(oper);
    if (!cpp_oper->getLocation())
      throw DataException("operation location is unspecified");

    // Pick up the item
    PyObject* item = PyDict_GetItemString(kwds, "item");
    if (!item) throw DataException("missing item on Flow");
    if (!PythonObject::checkType(item, Item::metadata->pythonClass))
      throw DataException("flow item must be of type item");

    // Pick up the optional location
    PyObject* location = PyDict_GetItemString(kwds, "location");
    if (location == Py_None)
      location = nullptr;
    else if (location && !PythonObject::checkType(
                             location, Location::metadata->pythonClass))
      throw DataException("flow location must be of type location");

    // Pick up the quantity
    PyObject* q1 = PyDict_GetItemString(kwds, "quantity");
    double q2 = q1 ? PythonData(q1).getDouble() : 1.0;

    // Pick up the effectivity dates
    DateRange eff;
    PyObject* eff_start = PyDict_GetItemString(kwds, "effective_start");
    if (eff_start) {
      PythonData d(eff_start);
      eff.setStart(d.getDate());
    }
    PyObject* eff_end = PyDict_GetItemString(kwds, "effective_end");
    if (eff_end) {
      PythonData d(eff_end);
      eff.setEnd(d.getDate());
    }

    // Find or create a buffer for the item at the operation location
    Buffer* buf =
        Buffer::findOrCreate(PythonObject::cast<Item>(item),
                             location ? PythonObject::cast<Location>(location)
                                      : cpp_oper->getLocation());

    // Pick up the type and create the flow
    Flow* l;
    PyObject* t = PyDict_GetItemString(kwds, "type");
    if (t) {
      PythonData d(t);
      if (d.getString() == "flow_end")
        l = new FlowEnd(cpp_oper, buf, q2);
      else
        l = new FlowStart(cpp_oper, buf, q2);
    } else
      l = new FlowStart(cpp_oper, buf, q2);

    // Iterate over extra keywords, and set attributes.   @todo move this
    // responsibility to the readers...
    if (l) {
      l->setEffective(eff);
      PyObject *key, *value;
      Py_ssize_t pos = 0;
      while (kwds && PyDict_Next(kwds, &pos, &key, &value)) {
        PythonData field(value);
        const char* key_utf8 = PyUnicode_AsUTF8(key);
        if (!key_utf8) {
          delete l;
          return nullptr;
        }
        DataKeyword attr(key_utf8);
        if (!attr.isA(Tags::effective_end) &&
            !attr.isA(Tags::effective_start) && !attr.isA(Tags::operation) &&
            !attr.isA(Tags::item) && !attr.isA(Tags::location) &&
            !attr.isA(Tags::quantity) && !attr.isA(Tags::type) &&
            !attr.isA(Tags::action)) {
          const MetaFieldBase* fmeta = l->getType().findField(attr.getHash());
          if (!fmeta && l->getType().category)
            fmeta = l->getType().category->findField(attr.getHash());
          if (fmeta)
            // Update the attribute
            fmeta->setField(l, field);
          else
            l->setProperty(attr.getName(), value);
        }
      };
    }

    // Return the object
    PyObject* result = l->getPythonObject();
    if (!result) delete l;
    return result;
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
}

Object* Flow::finder(const DataValueDict& d) {
  // Check operation
  const DataValue* tmp = d.get(Tags::operation);
  if (!tmp) return nullptr;
  auto* oper = static_cast<Operation*>(tmp->getObject());

  // Check buffer field
  tmp = d.get(Tags::buffer);
  if (!tmp) return nullptr;
  auto* buf = static_cast<Buffer*>(tmp->getObject());

  // Walk over all flows of the operation, and return
  // the first one with matching
  const DataValue* hasEffectiveStart = d.get(Tags::effective_start);
  Date effective_start;
  if (hasEffectiveStart) effective_start = hasEffectiveStart->getDate();
  const DataValue* hasEffectiveEnd = d.get(Tags::effective_end);
  Date effective_end;
  if (hasEffectiveEnd) effective_end = hasEffectiveEnd->getDate();
  const DataValue* hasPriority = d.get(Tags::priority);
  int priority = 1;
  if (hasPriority) priority = hasPriority->getInt();
  const DataValue* hasName = d.get(Tags::name);
  string name;
  if (hasName) name = hasName->getString();
  for (const auto& fl : oper->getFlows()) {
    if (fl.getBuffer() != buf) continue;
    if (hasEffectiveStart && fl.getEffectiveStart() != effective_start)
      continue;
    if (hasEffectiveEnd && fl.getEffectiveEnd() != effective_end) continue;
    if (hasPriority && fl.getPriority() != priority) continue;
    if (hasName && fl.getName() != name) continue;
    return const_cast<Flow*>(&fl);
  }
  return nullptr;
}

pair<Date, double> FlowStart::getFlowplanDateQuantity(
    const FlowPlan* fl) const {
  auto offset = fl->getFlow()->getOffset();
  auto dt = fl->getOperationPlan()->getSetupEnd();
  if (offset && !fl->getOperationPlan()->getCompleted()) {
    DateRange d = getOperation()->calculateOperationTime(
        fl->getOperationPlan(), dt, offset, true, nullptr, offset > 0L);
    dt = offset > 0L ? d.getEnd() : d.getStart();
  }
  auto* oper = fl->getOperation();
  const bool is_correction_fixedtime =
      oper->hasType<OperationFixedTime>() &&
      oper->getName().starts_with("Correction for ");

  if (fl->getOperationPlan()->getConfirmed() &&
      !fl->getOperationPlan()->getCompleted() &&
      dt < Plan::instance().getCurrent() &&
      !oper->hasType<OperationInventory>() && !is_correction_fixedtime)
    // Confirmed material production and consumption is always in the future
    dt = Plan::instance().getCurrent() + Duration(1L);
  if (isConsumer() && !fl->getOperationPlan()->getConsumeMaterial())
    return make_pair(dt, 0.0);
  else if (isProducer() && !fl->getOperationPlan()->getProduceMaterial())
    return make_pair(dt, 0.0);
  else if (!getEffective().within(fl->getOperationPlan()->getEnd()) ||
           !fl->getOperationPlan()->getQuantity())
    return make_pair(dt, 0.0);
  else {
    auto q = getQuantityFixed() +
             fl->getOperationPlan()->getQuantity() * getQuantity();
    if (fl->getOperationPlan()->getQuantityCompleted() &&
        (isConsumer() || !Plan::instance().getWipProduceFullQuantity()))
      return make_pair(dt, q * fl->getOperationPlan()->getQuantityRemaining() /
                               fl->getOperationPlan()->getQuantity());
    else
      return make_pair(dt, q);
  }
}

pair<Date, double> FlowEnd::getFlowplanDateQuantity(const FlowPlan* fl) const {
  auto offset = fl->getFlow()->getOffset();
  auto dt = fl->getOperationPlan()->getEnd();
  if (offset && !fl->getOperationPlan()->getCompleted()) {
    DateRange d = getOperation()->calculateOperationTime(
        fl->getOperationPlan(), dt, offset, true, nullptr, offset < 0L);
    dt = offset > 0L ? d.getEnd() : d.getStart();
  }
  auto* oper = fl->getOperation();
  const bool is_correction_fixedtime =
      oper->hasType<OperationFixedTime>() &&
      oper->getName().starts_with("Correction for ");
  if (fl->getOperationPlan()->getConfirmed() &&
      !fl->getOperationPlan()->getCompleted() &&
      dt < Plan::instance().getCurrent() &&
      !oper->hasType<OperationInventory>() && !is_correction_fixedtime)
    // Confirmed material production and consumption is always in the future
    dt = Plan::instance().getCurrent() + Duration(1L);
  if (isConsumer() && !fl->getOperationPlan()->getConsumeMaterial())
    return make_pair(dt, 0.0);
  else if (isProducer() && !fl->getOperationPlan()->getProduceMaterial())
    return make_pair(dt, 0.0);
  else if (fl->getOperationPlan()->getQuantity() == 0.0 ||
           !getEffective().within(fl->getOperationPlan()->getEnd()))
    return make_pair(dt, 0.0);
  else {
    auto q = getQuantityFixed() +
             fl->getOperationPlan()->getQuantity() * getQuantity();
    if (fl->getOperationPlan()->getQuantityCompleted() != 0.0 &&
        (isConsumer() || !Plan::instance().getWipProduceFullQuantity()))
      return make_pair(dt, q * fl->getOperationPlan()->getQuantityRemaining() /
                               fl->getOperationPlan()->getQuantity());
    else
      return make_pair(dt, q);
  }
}

Date FlowEnd::computeFlowToOperationDate(const OperationPlan* opplan, Date d) {
  if (!getOffset() || (opplan && opplan->getCompleted())) return d;
  DateRange dr = getOperation()->calculateOperationTime(
      opplan, d, getOffset(), false, nullptr, getOffset() < 0L);
  return getOffset() > 0L ? dr.getStart() : dr.getEnd();
}

Date FlowEnd::computeOperationToFlowDate(const OperationPlan* opplan, Date d) {
  if (!getOffset() || (opplan && opplan->getCompleted())) return d;
  DateRange dr = getOperation()->calculateOperationTime(
      opplan, d, getOffset(), true, nullptr, getOffset() < 0L);
  return getOffset() > 0L ? dr.getEnd() : dr.getStart();
}

Date FlowStart::computeFlowToOperationDate(const OperationPlan* opplan,
                                           Date d) {
  if (!getOffset() || (opplan && opplan->getCompleted())) return d;
  DateRange dr = getOperation()->calculateOperationTime(
      opplan, d, getOffset(), false, nullptr, getOffset() > 0L);
  return getOffset() > 0L ? dr.getStart() : dr.getEnd();
}

Date FlowStart::computeOperationToFlowDate(const OperationPlan* opplan,
                                           Date d) {
  if (!getOffset() || (opplan && opplan->getCompleted())) return d;
  DateRange dr = getOperation()->calculateOperationTime(
      opplan, d, getOffset(), true, nullptr, getOffset() > 0L);
  return getOffset() > 0L ? dr.getEnd() : dr.getStart();
}

}  // namespace frepple
