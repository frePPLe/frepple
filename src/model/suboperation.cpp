/*
 * SPDX-FileCopyrightText: 2015 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

const MetaCategory* SubOperation::metacategory;
const MetaClass* SubOperation::metadata;

int SubOperation::initialize() {
  // Initialize the metadata
  metacategory = MetaCategory::registerCategory<SubOperation>(
      "suboperation", "suboperations",
      MetaCategory::ControllerDefault  // TODO Need controller to find
                                       // suboperations. Currently can only add
  );
  metadata = MetaClass::registerClass<SubOperation>(
      "suboperation", "suboperation", Object::create<SubOperation>, true);
  registerFields<SubOperation>(const_cast<MetaCategory*>(metacategory));

  // Initialize the Python class
  auto& x = FreppleCategory<SubOperation>::getPythonType();
  x.setName("suboperation");
  x.setDoc("Frepple suboperation");
  x.supportgetattro();
  x.supportsetattro();
  x.supportcreate(create);
  x.addMethod("toXML", toXML, METH_VARARGS, "return a XML representation");
  metadata->setPythonClass(x);
  return x.typeReady();
}

SubOperation::~SubOperation() {
  if (owner) owner->getSubOperations().remove(this);
  if (oper) oper->owner = nullptr;
}

void SubOperation::setOwner(Operation* o) {
  if (o == owner)
    // No change
    return;

  if (o && !o->hasSubOperations()) {
    // Some operation types don't have suboperations
    logger << "Warning: Operation '" << o << "' can't have suboperations\n";
    return;
  }

  // Remove from previous owner
  if (oper && owner) oper->owner = nullptr;
  if (owner) owner->getSubOperations().remove(this);

  // Update
  owner = o;

  // Insert at new owner
  if (oper && owner) oper->owner = owner;
  if (owner) {
    auto iter = owner->getSubOperations().begin();
    while (iter != owner->getSubOperations().end() &&
           prio >= (*iter)->getPriority())
      ++iter;
    owner->getSubOperations().insert(iter, this);
  }
}

void SubOperation::setOperation(Operation* o) {
  if (o == oper) return;

  // Remove from previous oper
  if (oper && owner) oper->owner = nullptr;

  // Update
  oper = o;

  // Insert at new oper
  if (owner) oper->owner = owner;
}

void SubOperation::setPriority(int pr) {
  if (prio == pr) return;
  prio = pr;
  if (owner) {
    // Maintain the list in order of priority
    owner->getSubOperations().remove(this);
    auto iter = owner->getSubOperations().begin();
    while (iter != owner->getSubOperations().end() &&
           prio >= (*iter)->getPriority())
      ++iter;
    owner->getSubOperations().insert(iter, this);
  }
}

PyObject* SubOperation::create(PyTypeObject*, PyObject*, PyObject* kwds) {
  try {
    // Pick up the operation
    PyObject* oper = kwds ? PyDict_GetItemString(kwds, "operation") : nullptr;
    if (!oper) throw DataException("Missing operation on SubOperation");
    if (!PythonObject::checkType(oper, Operation::metadata->pythonClass))
      throw DataException(
          "field 'operation' of suboperation must be of type operation");
    auto* cpp_oper = PythonObject::cast<Operation>(oper);

    // Pick up the owner
    PyObject* owner = PyDict_GetItemString(kwds, "owner");
    if (!owner) throw DataException("Missing owner on SubOperation");
    if (!PythonObject::checkType(owner, Operation::metadata->pythonClass))
      throw DataException(
          "field 'operation' of suboperation must be of type operation");
    auto* cpp_owner = PythonObject::cast<Operation>(owner);

    // Pick up the type and create the suboperation
    auto* l = new SubOperation();
    l->setOperation(cpp_oper);
    l->setOwner(cpp_owner);

    // Iterate over extra keywords, and set attributes.   @todo move this
    // responsibility to the readers...
    if (l) {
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
        if (!attr.isA(Tags::operation) && !attr.isA(Tags::owner) &&
            !attr.isA(Tags::type) && !attr.isA(Tags::action)) {
          const MetaFieldBase* fmeta =
              SubOperation::metacategory->findField(attr.getHash());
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

}  // namespace frepple
