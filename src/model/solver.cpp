/*
 * SPDX-FileCopyrightText: 2009 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

template <class Solver>
Tree utils::HasName<Solver>::st;
const MetaCategory* Solver::metadata;

int Solver::initialize() {
  // Initialize the metadata
  metadata = MetaCategory::registerCategory<Solver>(
      "solver", "solvers", MetaCategory::ControllerDefault);
  registerFields<Solver>(const_cast<MetaCategory*>(metadata));

  // Initialize the Python class
  auto& x = FreppleCategory<Solver>::getPythonType();
  x.setName("solver");
  x.setDoc("frePPLe solver");
  x.supportgetattro();
  x.supportsetattro();
  x.addMethod("solve", solve, METH_NOARGS, "run the solver");
  metadata->setPythonClass(x);
  return x.typeReady();
}

PyObject* Solver::solve(PyObject* self, PyObject*) {
  Py_BEGIN_ALLOW_THREADS;
  try {
    static_cast<Solver*>(self)->solve();
  } catch (...) {
    Py_BLOCK_THREADS;
    PythonType::evalException();
    return nullptr;
  }
  Py_END_ALLOW_THREADS;
  return Py_BuildValue("");
}

}  // namespace frepple
