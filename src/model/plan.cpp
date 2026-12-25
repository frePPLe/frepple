/*
 * SPDX-FileCopyrightText: 2007-2015 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

const MetaClass* Plan::metadata;
const MetaCategory* Plan::metacategory;

int Plan::initialize() {
  // Initialize the plan metadata.
  metacategory = MetaCategory::registerCategory<Plan>("plan", "");
  Plan::metadata =
      MetaClass::registerClass<OperationPlan>("plan", "plan", true);
  registerFields<Plan>(const_cast<MetaCategory*>(metacategory));

  // Initialize the Python type
  auto& x = FreppleCategory<Plan>::getPythonType();
  x.setName("parameters");
  x.setDoc("Frepple global settings");
  x.supportgetattro();
  x.supportsetattro();
  x.addMethod("setBaseClass", setBaseClass, METH_VARARGS,
              "specifies a Python base class to use for the engine objects");
  int tmp = x.typeReady();
  metadata->setPythonClass(x);

  // Add access to the information with a global attribute.
  PythonInterpreter::registerGlobalObject("settings", &Plan::instance());
  return tmp;
}

PyObject* Plan::setBaseClass(PyObject*, PyObject* args) {
  PyObject* class_cpp = nullptr;
  PyObject* class_py = nullptr;
  if (!PyArg_ParseTuple(args, "OO:setBaseClass", &class_cpp, &class_py))
    return nullptr;
  if (!class_cpp || !PyType_Check(class_cpp)) {
    PyErr_SetString(PyExc_TypeError, "First argument must be a type");
    return nullptr;
  }
  if (!class_py || !PyType_Check(class_py)) {
    PyErr_SetString(PyExc_TypeError, "Second argument must be a type");
    return nullptr;
  }
  auto t = MetaClass::findClass(class_cpp);
  if (t) const_cast<MetaClass*>(t)->pythonBaseClass = (PyTypeObject*)(class_py);
  return Py_BuildValue("");
}

Plan::~Plan() {
  resetReferenceCount();
  cmds.resetReferenceCount();
  Environment::setLogFile("");
}

Plan& Plan::instance() {
  static Plan p;
  return p;
}

void Plan::setFcstCurrent(Date l) { fcst_cur_Date = l; }

void Plan::erase(const string& e) {
  if (e == "item")
    Item::clear();
  else if (e == "location")
    Location::clear();
  else if (e == "customer")
    Customer::clear();
  else if (e == "operation")
    Operation::clear();
  else if (e == "demand" || e == "forecast")
    // TODO handling demand and forecast here as the same is not correct.
    // In this file, we can't make the distinction - as the forecast class isn't
    // known at this point yet.
    Demand::clear();
  else if (e == "buffer")
    Buffer::clear();
  else if (e == "skill")
    Skill::clear();
  else if (e == "resource")
    Resource::clear();
  else if (e == "setupmatrix")
    SetupMatrix::clear();
  else if (e == "calendar")
    Calendar::clear();
  else if (e == "supplier")
    Supplier::clear();
  else if (e == "operationplan")
    OperationPlan::clear();
  // Not supported on itemsupplier, itemdistribution, resourceskill, flow, load,
  // setupmatrixrule...
  else
    throw DataException("erase operation not supported");
}

void Plan::setSuppressFlowplanCreation(bool b) {
  suppress_flowplan_creation = b;

  if (!suppress_flowplan_creation) {
    // Delayed creation of flowplans - basically deplayed execution of
    // Operationplan::createFlowLoads.
    //
    // If an operationplan doesn't have a single consunming flowplan.yet, we
    // create them now. If there are existing flowplans, we assume they are
    // complete.
    // Similar logic for producing flowplans.
    for (auto opplan = OperationPlan::begin(); opplan != OperationPlan::end();
         ++opplan) {
      if (!opplan->getConsumeMaterial() && !opplan->getProduceMaterial())
        continue;
      bool consumptionexists = false;
      bool productionexists = false;
      auto flplniter = opplan->beginFlowPlans();
      while (auto f = flplniter.next()) {
        if (f->getQuantity() < 0)
          consumptionexists = true;
        else if (f->getQuantity() > 0)
          productionexists = true;
      };
      if (!productionexists || !consumptionexists) {
        for (auto& h : opplan->getOperation()->getFlows()) {
          if (!h.getAlternate() && ((!consumptionexists && h.isConsumer() &&
                                     opplan->getConsumeMaterial()) ||
                                    (!productionexists && h.isProducer() &&
                                     opplan->getProduceMaterial())))
            new FlowPlan(&*opplan, &h);
        }
      }
      opplan->updateFeasible();
    }
  }
}

}  // namespace frepple
