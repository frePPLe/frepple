/*
 * SPDX-FileCopyrightText: 2007-2015 Frepple bv
 * SPDX-License-Identifier: MIT
 */

/* Reusable functions for python functionality.
 * The structure of the C++ wrappers around the C Python API is heavily
 * inspired on the design of PyCXX.
 * More information can be found on http://cxx.sourceforge.net
 */

#include "frepple/json.h"
#include "frepple/utils.h"
#include "frepple/xml.h"

namespace frepple::utils {

PyObject* PythonLogicException = nullptr;
PyObject* PythonDataException = nullptr;
PyObject* PythonRuntimeException = nullptr;

PyObject* PythonInterpreter::module = nullptr;
PyThreadState* PythonInterpreter::mainThreadState = nullptr;

static Object* getCppObject(PyObject* obj) {
  if (Py_TYPE(obj)->tp_dealloc != PythonObject::deallocator) {
    PyErr_SetString(PyExc_TypeError, "Expected a Frepple object");
    return nullptr;
  }
  return static_cast<PythonObject*>(obj)->getObject();
}

Object* PythonObject::cast(PyObject* obj) {
  if (!obj) return nullptr;
  if (Py_TYPE(obj)->tp_dealloc != deallocator)
    throw DataException("Expected a Frepple object");
  auto* result = static_cast<PythonObject*>(obj)->object;
  if (!result) throw RuntimeException("Referencing a deleted Frepple object");
  return result;
}

PythonObject* PythonObject::create(Object& obj, PyTypeObject* type) {
  if (!type || !PyType_HasFeature(type, Py_TPFLAGS_READY) ||
      PyType_HasFeature(type, Py_TPFLAGS_HAVE_GC) ||
      type->tp_basicsize < static_cast<Py_ssize_t>(sizeof(PythonObject)) ||
      type->tp_itemsize || !type->tp_alloc || !type->tp_free ||
      type->tp_dealloc != deallocator || type->tp_new == PyType_GenericNew ||
      type->tp_new == PyBaseObject_Type.tp_new) {
    PyErr_SetString(PyExc_TypeError, "Invalid Python wrapper type");
    return nullptr;
  }
  if (obj.pythonWrapper) {
    if (Py_TYPE(obj.pythonWrapper) != type) {
      PyErr_SetString(PyExc_TypeError,
                      "Object already has a different wrapper type");
      return nullptr;
    }
    Py_INCREF(obj.pythonWrapper);
    return obj.pythonWrapper;
  }

  // The storage for the wrapper is allocated by Python, not by us.
  // We just construct our wrapper object in that storage.
  PyObject* storage = type->tp_alloc(type, 0);
  if (!storage) return nullptr;
  return new (storage) PythonObject(obj);
}

PythonObject* PythonObject::createOwned(Object& obj) {
  return createOwned(obj, obj.getType().pythonBaseClass);
}

PythonObject* PythonObject::createOwned(Object& obj, PyTypeObject* type) {
  if (obj.pythonWrapper) {
    PyErr_SetString(PyExc_RuntimeError, "Object already has a Python wrapper");
    return nullptr;
  }
  auto* result = create(obj, type);
  if (result) result->ownsObject = true;
  return result;
}

void PythonObject::deallocator(PyObject* wrapper) {
  PyTypeObject* type = Py_TYPE(wrapper);
  static_cast<PythonObject*>(wrapper)->~PythonObject();
  type->tp_free(wrapper);
  if (PyType_HasFeature(type, Py_TPFLAGS_HEAPTYPE)) Py_DECREF(type);
}

PyObject* Object::getPythonObject() {
  PyTypeObject* type = getType().pythonBaseClass;
  if (!type) {
    PyErr_SetString(PyExc_TypeError, "Missing Python type for object");
    return nullptr;
  }
  return PythonObject::create(*this, type);
}

void Object::writeElement(Serializer* o, const Keyword& tag,
                          FieldCategory m) const {
  // Don't serialize hidden objects
  if (getHidden() && !o->getWriteHidden()) return;

  const MetaClass& meta = getType();

  bool cur_skiptail = o->getSkipTail();
  if (cur_skiptail) o->skipTail(false);

  // Write the head
  if (o->getSkipHead())
    o->skipHead(false);
  else {
    if (meta.isDefault)
      o->BeginObject(tag);
    else
      o->BeginObject(tag, Tags::type, getType().type);
  }

  // Write the content
  switch (m) {
    case MANDATORY:
      // Write references only
      if (meta.category)
        for (auto i : meta.category->getFields())
          if (i->getFlag(MANDATORY)) i->writeField(*o);
      for (auto i : meta.getFields())
        if (i->getFlag(MANDATORY)) i->writeField(*o);
      break;
    case BASE:
      // Write only the fields required to successfully save&restore the object.
      if (meta.category)
        for (auto i : meta.category->getFields())
          if (i->getFlag(BASE + MANDATORY)) i->writeField(*o);
      for (auto i : meta.getFields())
        if (i->getFlag(BASE + MANDATORY)) i->writeField(*o);
      writeProperties(*o);
      break;
    case DETAIL:
      // Write detailed info on the object.
      if (meta.category)
        for (auto i : meta.category->getFields())
          if (i->getFlag(DETAIL + MANDATORY)) i->writeField(*o);
      for (auto i : meta.getFields())
        if (i->getFlag(DETAIL + MANDATORY)) i->writeField(*o);
      writeProperties(*o);
      break;
    case PLAN:
      // Write plan info on the object.
      if (meta.category)
        for (auto i : meta.category->getFields())
          if (i->getFlag(BASE + PLAN + MANDATORY)) i->writeField(*o);
      for (auto i : meta.getFields())
        if (i->getFlag(BASE + PLAN + MANDATORY)) i->writeField(*o);
      writeProperties(*o);
      break;
    default:
      throw LogicException("Unknown serialization mode");
  }

  // Write the tail
  if (!cur_skiptail) o->EndObject(tag);
}

size_t Object::getSize() const {
  // Default size
  const MetaClass& meta = getType();
  size_t tmp = meta.size;

  // ... plus the size of fields consuming extra memory
  if (meta.category)
    for (auto i : meta.category->getFields())
      if (!i->getFlag(COMPUTED)) tmp += i->getSize(this);
  for (auto i : meta.getFields())
    if (!i->getFlag(COMPUTED)) tmp += i->getSize(this);

  // ... plus the size of a custom Python attributes
  if (dict) {
    auto pythonstate = PyGILState_Ensure();
    static PyObject* getsizeof = nullptr;
    if (!getsizeof) {
      PyObject* sysmod = PyImport_ImportModule("sys");
      if (sysmod) {
        getsizeof = PyObject_GetAttrString(sysmod, "getsizeof");
        Py_DECREF(sysmod);
      } else
        PyErr_Clear();
    }

    auto sizeof_pyobject = [&](PyObject* obj) -> size_t {
      if (!getsizeof) return 0;
      PyObject* sizeobj = PyObject_CallFunctionObjArgs(getsizeof, obj, nullptr);
      if (!sizeobj) {
        PyErr_Clear();
        return 0;
      }
      size_t sz = PyLong_AsSize_t(sizeobj);
      Py_DECREF(sizeobj);
      if (sz == static_cast<size_t>(-1) && PyErr_Occurred()) {
        PyErr_Clear();
        return 0;
      }
      return sz;
    };

    PyObject *key, *value;
    Py_ssize_t pos = 0;
    tmp += sizeof_pyobject(dict);
    while (dict && PyDict_Next(dict, &pos, &key, &value)) {
      tmp += sizeof_pyobject(key);
      tmp += sizeof_pyobject(value);
    }
    PyGILState_Release(pythonstate);
  }
  return tmp;
}

PyObject* PythonInterpreter::createModule() {
  static PyMethodDef freppleMethods[] = {{nullptr, nullptr, 0, nullptr}};
  static struct PyModuleDef frepplemodule = {
      PyModuleDef_HEAD_INIT,
      "frepple",
      "Bindings for the Frepple production planning application",
      -1,
      freppleMethods,
      nullptr,
      nullptr,
      nullptr,
      nullptr};
  module = PyModule_Create(&frepplemodule);
  return module;
}

void PythonInterpreter::initialize() {
  int init = Py_IsInitialized();
  if (init)
    // Running as a module in existing interpreter
    PythonInterpreter::createModule();
  else {
    // Embedding a python interpreter in Frepple.
    PyImport_AppendInittab("frepple", &PythonInterpreter::createModule);
    // The arg 0 indicates that the interpreter doesn't
    // implement its own signal handler
    Py_InitializeEx(0);
    mainThreadState = PyEval_SaveThread();
  }

  // Capture global lock
  auto pythonstate = PyGILState_Ensure();

  if (!init) {
    // Create the logging function.
    // In Python3 this also creates the frepple module, by calling the
    // createModule callback.
    PyRun_SimpleString(
        "import frepple, sys\n"
        "class redirect:\n"
        "\tdef write(self,str):\n"
        "\t\tfrepple.log(str)\n"
        "\tdef flush(self):\n"
        "\t\tpass\n"
        "sys.stdout = redirect()\n"
        "sys.stderr = redirect()");
  }

  if (!module) {
    PyGILState_Release(pythonstate);
    throw RuntimeException("Can't initialize Python interpreter");
  }

  // Make the datetime types available
  PyDateTime_IMPORT;

  // Create python exception types
  int nok = 0;
  PythonLogicException =
      PyErr_NewException((char*)"frepple.LogicException", nullptr, nullptr);
  Py_IncRef(PythonLogicException);
  nok += PyModule_AddObject(module, "LogicException", PythonLogicException);
  PythonDataException =
      PyErr_NewException((char*)"frepple.DataException", nullptr, nullptr);
  Py_IncRef(PythonDataException);
  nok += PyModule_AddObject(module, "DataException", PythonDataException);
  PythonRuntimeException =
      PyErr_NewException((char*)"frepple.RuntimeException", nullptr, nullptr);
  Py_IncRef(PythonRuntimeException);
  nok += PyModule_AddObject(module, "RuntimeException", PythonRuntimeException);

  // Add a string constant for the version
  nok += PyModule_AddStringConstant(module, "version",
                                    PACKAGE_VERSION "." PACKAGE_BRANCH);

  // Redirect the stderr and stdout streams of Python
  registerGlobalMethod("log", python_log, METH_VARARGS,
                       "Prints a string to the Frepple log file.", false);

  // Release the lock
  if (init) PyGILState_Release(pythonstate);

  // A final check...
  if (nok) throw RuntimeException("Can't initialize Python interpreter");
}

void PythonInterpreter::execute(const char* cmd) {
  // Capture global lock
  auto pythonstate = PyGILState_Ensure();

  // Execute the command
  PyObject* m = PyImport_AddModule("__main__");
  if (!m) {
    // Release the global Python lock
    PyGILState_Release(pythonstate);
    throw RuntimeException("Can't initialize Python interpreter");
  }
  PyObject* d = PyModule_GetDict(m);
  if (!d) {
    // Release the global Python lock
    PyGILState_Release(pythonstate);
    throw RuntimeException("Can't initialize Python interpreter");
  }

  // Execute the Python code. Note that during the call the Python lock can be
  // temporarily released.
  PyObject* v = PyRun_String(cmd, Py_file_input, d, d);
  if (v)
    Py_DECREF(v);
  else {
    // Print the error message
    PyErr_Print();
    // Release the global Python lock
    PyGILState_Release(pythonstate);
    throw RuntimeException("Error executing Python command");
  }
  PyErr_Clear();
  // Release the global Python lock
  PyGILState_Release(pythonstate);
}

void PythonInterpreter::executeFile(string filename) {
  // Replacing ' with \' to escape the quotes in the Python command
  for (auto pos = filename.find_first_of("'", 0); pos < string::npos;
       pos = filename.find_first_of("'", pos)) {
    filename.replace(pos, 1, "\\'", 2);
    pos += 2;
  }

  // Execute the Python script
  string cmd = "with open(r'" + filename +
               "', 'rb') as f: exec(compile(f.read(), r'" + filename +
               "', 'exec'), globals(), locals())";
  execute(cmd.c_str());
}

void PythonInterpreter::registerGlobalMethod(const char* name,
                                             PyCFunction method, int flags,
                                             const char* doc, bool lock) {
  // Define a new method object.
  // We need are leaking the memory allocated for it to assure the data
  // are available at all times to Python.
  auto* leakingName = new string(name);
  auto* leakingDoc = new string(doc);
  auto* newMethod = new PyMethodDef;
  newMethod->ml_name = leakingName->c_str();
  newMethod->ml_meth = method;
  newMethod->ml_flags = flags;
  newMethod->ml_doc = leakingDoc->c_str();

  // Lock the interpreter
  PyGILState_STATE pythonstate = PyGILState_LOCKED;
  if (lock) pythonstate = PyGILState_Ensure();

  // Register a new C function in Python
  PyObject* mod = PyUnicode_FromString("frepple");
  if (!mod) {
    if (lock) PyGILState_Release(pythonstate);
    throw RuntimeException("Error registering a new Python method");
  }
  PyObject* func = PyCFunction_NewEx(newMethod, nullptr, mod);
  Py_DECREF(mod);
  if (!func) {
    if (lock) PyGILState_Release(pythonstate);
    throw RuntimeException("Error registering a new Python method");
  }

  // Add the method to the module dictionary
  PyObject* moduledict = PyModule_GetDict(module);
  if (!moduledict) {
    Py_DECREF(func);
    if (lock) PyGILState_Release(pythonstate);
    throw RuntimeException("Error registering a new Python method");
  }
  if (PyDict_SetItemString(moduledict, leakingName->c_str(), func) < 0) {
    Py_DECREF(func);
    if (lock) PyGILState_Release(pythonstate);
    throw RuntimeException("Error registering a new Python method");
  }
  Py_DECREF(func);

  // Release the interpeter
  if (lock) PyGILState_Release(pythonstate);
}

void PythonInterpreter::registerGlobalMethod(const char* c,
                                             PyCFunctionWithKeywords f, int i,
                                             const char* d, bool b) {
  registerGlobalMethod(c, reinterpret_cast<PyCFunction>(f), i | METH_KEYWORDS,
                       d, b);
}

void PythonInterpreter::registerGlobalObject(const char* name, Object* obj,
                                             bool lock) {
  PyGILState_STATE pythonstate;
  if (lock) pythonstate = PyGILState_Ensure();
  try {
    PyObject* wrapper = obj->getPythonObject();
    if (!wrapper)
      throw RuntimeException(string("Can't create Python object for ") + name);
    if (PyModule_AddObject(module, name, wrapper) < 0) {
      Py_DECREF(wrapper);
      throw RuntimeException(string("Can't register Python object ") + name);
    }
  } catch (...) {
    if (lock) PyGILState_Release(pythonstate);
    throw;
  }
  if (lock) PyGILState_Release(pythonstate);
}

PyObject* PythonInterpreter::python_log(PyObject*, PyObject* args) {
  // Pick up arguments
  char* data;
  if (!PyArg_ParseTuple(args, "s:log", &data)) return nullptr;

  // Print and flush the output stream
  logger << data;
  logger.flush();

  // Return code
  return Py_BuildValue("");  // Safer than using Py_None, which is not
  // portable across compilers
}

const PyTypeObject PythonType::PyTypeObjectTemplate = {
    PyVarObject_HEAD_INIT(
        nullptr, 0) "frepple.unspecified", /* WILL BE UPDATED tp_name */
    0,                                     /* WILL BE UPDATED tp_basicsize */
    0,                                     /* tp_itemsize */
    0,                                     /* CAN BE UPDATED tp_dealloc */
    0,                                     /* tp_print */
    0,                                     /* tp_getattr */
    0,                                     /* tp_setattr */
    0,                                     /* tp_compare */
    0,                                     /* tp_repr */
    0,                                     /* tp_as_number */
    0,                                     /* tp_as_sequence */
    0,                                     /* tp_as_mapping */
#if PY_VERSION_HEX >= 0x030E0000
    PyObject_GenericHash, /* tp_hash */
#else
    reinterpret_cast<hashfunc>(_Py_HashPointer), /* tp_hash */
#endif
    0,                                        /* CAN BE UPDATED tp_call */
    0,                                        /* CAN BE UPDATED tp_str */
    0,                                        /* CAN BE UPDATED tp_getattro */
    0,                                        /* CAN BE UPDATED tp_setattro */
    0,                                        /* tp_as_buffer */
    Py_TPFLAGS_DEFAULT | Py_TPFLAGS_BASETYPE, /* tp_flags */
    "std doc",                                /* CAN BE UPDATED  tp_doc */
    0,                                        /* tp_traverse */
    0,                                        /* tp_clear */
    0, /* CAN BE UPDATED tp_richcompare */
    0, /* tp_weaklistoffset */
    0, /* CAN BE UPDATED tp_iter */
    0, /* CAN BE UPDATED tp_iternext */
    0, /* tp_methods */
    0, /* tp_members */
    0, /* tp_getset */
    0, /* tp_base */
    0, /* tp_dict */
    0, /* tp_descr_get */
    0, /* tp_descr_set */
    0, /* tp_dictoffset */
    0, /* tp_init */
    0, /* tp_alloc */
    0, /* CAN BE UPDATED tp_new */
    0, /* tp_free */
    0, /* tp_is_gc */
    0, /* tp_bases */
    0, /* tp_mro */
    0, /* tp_cache */
    0, /* tp_subclasses */
    0, /* tp_weaklist */
    0, /* tp_del */
    0  /* tp_version_tag */
};

void PythonData::setDate(const Date d) {
  if (obj) Py_DECREF(obj);
  PyDateTime_IMPORT;
  struct tm t;
  d.getInfo(&t);
  obj = PyDateTime_FromDateAndTime(t.tm_year + 1900, t.tm_mon + 1, t.tm_mday,
                                   t.tm_hour, t.tm_min, t.tm_sec, 0);
}

Date PythonData::getDate() const {
  PyDateTime_IMPORT;
  if (PyDateTime_Check(obj))
    return DateDetail(PyDateTime_GET_YEAR(obj), PyDateTime_GET_MONTH(obj),
                      PyDateTime_GET_DAY(obj), PyDateTime_DATE_GET_HOUR(obj),
                      PyDateTime_DATE_GET_MINUTE(obj),
                      PyDateTime_DATE_GET_SECOND(obj));
  else if (PyDate_Check(obj))
    return DateDetail(PyDateTime_GET_YEAR(obj), PyDateTime_GET_MONTH(obj),
                      PyDateTime_GET_DAY(obj));
  else if (obj == Py_None)
    return Date();
  else if (PyUnicode_Check(obj)) {
    // Replace the unicode object with a string encoded in UTF-8.
    PyObject* tmp = obj;
    const_cast<PyObject*&>(obj) =
        PyUnicode_AsEncodedString(obj, "UTF-8", "ignore");
    Py_DECREF(tmp);
    return Date(PyBytes_AsString(obj));
  } else
    throw DataException(
        "Invalid data type. Expecting datetime.date, datetime.datetime or "
        "string");
}

Duration PythonData::getDuration() const {
  if (obj == Py_None)
    return 0L;
  else if (PyUnicode_Check(obj)) {
    // Replace the unicode object with a string encoded in the correct locale
    PyObject* utf8_string = PyUnicode_AsUTF8String(obj);
    Duration t(PyBytes_AsString(utf8_string));
    Py_DECREF(utf8_string);
    return t;
  } else if (obj && PyDelta_Check(obj)) {
    PythonData r = PyObject_CallMethod(obj, "total_seconds", nullptr);
    return r.getDouble();
  } else if (PyLong_Check(obj)) {
    long result = PyLong_AsLong(obj);
    if (result == -1 && PyErr_Occurred()) throw DataException("Invalid number");
    return result;
  } else if (PyLong_Check(obj)) {
    long result = PyLong_AsLong(obj);
    if (result == -1 && PyErr_Occurred()) throw DataException("Invalid number");
    return result;
  } else {
    double result = PyFloat_AsDouble(obj);
    if (result == -1 && PyErr_Occurred()) throw DataException("Invalid number");
    return result;
  }
}

PythonData::PythonData(Object* p) {
  obj = p ? p->getPythonObject() : Py_NewRef(Py_None);
}

void PythonData::setObject(Object* val) {
  PyObject* value = val ? val->getPythonObject() : Py_NewRef(Py_None);
  Py_XSETREF(obj, value);
}

vector<string> PythonData::getStringList() const {
  vector<string> result;
  PyObject* iter = PyObject_GetIter(obj);
  if (iter) {
    PyObject* item;
    while ((item = PyIter_Next(iter))) {
      PythonData tmp(item);
      result.push_back(tmp.getString());
      Py_DECREF(item);
    }
    Py_DECREF(iter);
  }
  PyErr_Clear();
  return result;
}

Object* PythonData::getObject() const {
  if (obj && (Py_TYPE(obj)->tp_dealloc == PythonObject::deallocator ||
              (Py_TYPE(obj)->tp_base &&
               Py_TYPE(obj)->tp_base->tp_dealloc == PythonObject::deallocator)))
    // This objects are owned by us!
    return PythonObject::cast(obj);
  else
    return nullptr;
}

PythonType::PythonType(const type_info* tp)
    : table(PyTypeObjectTemplate), cppClass(tp) {
  table.tp_basicsize = sizeof(PythonObject);
  table.tp_dealloc = PythonObject::deallocator;
}

PythonType* Object::registerPythonType(const type_info* t) {
  // Scan the types already registered
  for (auto i : table)
    if (*i == *t) return i;

  // Not found in the vector, so create a new one
  auto* cachedTypePtr = new PythonType(t);
  table.push_back(cachedTypePtr);
  return cachedTypePtr;
}

void Object::writeProperties(Serializer& o) const {
  if (!dict) return;  // No custom fields here

  // Create a sorted list of all keys
  auto pythonstate = PyGILState_Ensure();
  PyObject* key_iterator =
      PyObject_CallMethod(dict, "keys", nullptr);         // new ref
  PyObject* keylist = PySequence_Fast(key_iterator, "");  // new ref
  PyList_Sort(keylist);

  // Iterate over all keys
  PyObject *py_key, *py_value;
  Py_ssize_t len = PySequence_Size(keylist);
  for (Py_ssize_t i = 0; i < len; i++) {
    py_key = PySequence_Fast_GET_ITEM(keylist, i);  // borrowed ref
    PythonData key(py_key);
    py_value = PyDict_GetItem(dict, py_key);  // borrowed ref
    PythonData value(py_value);
    if (o.getFlattenProperties()) {
      if (PyBool_Check(py_value))
        o.writeElement(key.getString(), value.getBool() ? "1" : "0");
      else if (PyFloat_Check(py_value))
        o.writeElement(key.getString(), value.getString());
      else if (PyDateTime_Check(py_value) || PyDate_Check(py_value))
        o.writeElement(key.getString(), string(value.getDate()));
      else
        o.writeElement(key.getString(), value.getString());
    } else {
      if (PyBool_Check(py_value))
        o.writeElement(Tags::booleanproperty, Tags::name, key.getString(),
                       Tags::value, value.getBool() ? "1" : "0");
      else if (PyFloat_Check(py_value))
        o.writeElement(Tags::doubleproperty, Tags::name, key.getString(),
                       Tags::value, value.getString());
      else if (PyDateTime_Check(py_value) || PyDate_Check(py_value))
        o.writeElement(Tags::dateproperty, Tags::name, key.getString(),
                       Tags::value, string(value.getDate()));
      else
        o.writeElement(Tags::stringproperty, Tags::name, key.getString(),
                       Tags::value, value.getString());
    }
  }

  // Clean up
  Py_DECREF(key_iterator);
  Py_DECREF(keylist);
  PyGILState_Release(pythonstate);
}

void Object::setProperty(const string& name, const DataValue& value, short type,
                         CommandManager* mgr) {
  // Report the change to the manager
  if (mgr) mgr->add(new CommandSetProperty(this, name, value, type));

  // Adding the new key-value pair to the dictionary.
  auto pythonstate = PyGILState_Ensure();
  try {
    if (!dict) dict = PyDict_New();
    switch (type) {
      case 1:  // Boolean
      {
        PythonData val(value.getBool());
        PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
        break;
      }
      case 2:  // Date
      {
        PythonData val(value.getDate());
        PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
        break;
      }
      case 3:  // Double
      {
        PythonData val(value.getDouble());
        PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
        break;
      }
      default:  // String
      {
        PythonData val(value.getString());
        PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
      }
    }
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
}

void Object::setBoolProperty(const string& name, bool value) {
  // Adding the new key-value pair to the dictionary.
  auto pythonstate = PyGILState_Ensure();
  try {
    if (!dict) dict = PyDict_New();
    PythonData val(value);
    PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
}

void Object::setDateProperty(const string& name, Date value) {
  // Adding the new key-value pair to the dictionary.
  auto pythonstate = PyGILState_Ensure();
  try {
    if (!dict) dict = PyDict_New();
    PythonData val(value);
    PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
}

void Object::setDoubleProperty(const string& name, double value) {
  // Adding the new key-value pair to the dictionary.
  auto pythonstate = PyGILState_Ensure();
  try {
    if (!dict) dict = PyDict_New();
    PythonData val(value);
    PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
}

void Object::setStringProperty(const string& name, const string& value) {
  // Adding the new key-value pair to the dictionary.
  auto pythonstate = PyGILState_Ensure();
  if (!dict) dict = PyDict_New();
  PythonData val(value);
  PyDict_SetItemString(dict, name.c_str(), static_cast<PyObject*>(val));
  PyGILState_Release(pythonstate);
}

void Object::setProperty(const string& name, PyObject* value) {
  auto pythonstate = PyGILState_Ensure();
  try {
    if (!dict) dict = PyDict_New();

    // Adding the new key-value pair to the dictionary.
    // The reference count of the referenced object is increased.
    PyDict_SetItemString(dict, name.c_str(), value);
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
}

bool Object::hasProperty(const string& name) const {
  if (!dict) return false;
  auto pythonstate = PyGILState_Ensure();
  PyObject* lkp = PyDict_GetItemString(dict, name.c_str());
  bool result = lkp ? true : false;
  PyGILState_Release(pythonstate);
  return result;
}

void Object::deleteProperty(const string& name) {
  if (!dict) return;
  auto pythonstate = PyGILState_Ensure();
  PyDict_DelItemString(dict, name.c_str());
  PyGILState_Release(pythonstate);
}

bool Object::getBoolProperty(const string& name, bool def) const {
  if (!dict)
    // Not a single property has been defined
    return def;
  auto pythonstate = PyGILState_Ensure();
  PyObject* lkp = PyDict_GetItemString(dict, name.c_str());
  if (!lkp) {
    // Value not found in the dictionary
    PyGILState_Release(pythonstate);
    return def;
  }
  try {
    PythonData val(lkp);
    bool result = val.getBool();
    PyGILState_Release(pythonstate);
    return result;
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
}

Date Object::getDateProperty(const string& name, Date def) const {
  if (!dict)
    // Not a single property has been defined
    return def;
  auto pythonstate = PyGILState_Ensure();
  PyObject* lkp = PyDict_GetItemString(dict, name.c_str());
  if (!lkp) {
    // Value not found in the dictionary
    PyGILState_Release(pythonstate);
    return def;
  }
  try {
    PythonData val(lkp);
    Date result = val.getDate();
    PyGILState_Release(pythonstate);
    return result;
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
}

double Object::getDoubleProperty(const string& name, double def) const {
  if (!dict)
    // Not a single property has been defined
    return def;
  auto pythonstate = PyGILState_Ensure();
  PyObject* lkp = PyDict_GetItemString(dict, name.c_str());
  if (!lkp) {
    // Value not found in the dictionary
    PyGILState_Release(pythonstate);
    return def;
  }
  try {
    PythonData val(lkp);
    double result = val.getDouble();
    PyGILState_Release(pythonstate);
    return result;
  } catch (...) {
    PyGILState_Release(pythonstate);
    throw;
  }
}

PyObject* Object::getPyObjectProperty(const string& name) const {
  if (!dict)
    // Not a single property has been defined
    return nullptr;
  auto pythonstate = PyGILState_Ensure();
  PyObject* lkp = PyDict_GetItemString(dict, name.c_str());
  if (!lkp) {
    // Value not found in the dictionary
    PyGILState_Release(pythonstate);
    return nullptr;
  }
  PyGILState_Release(pythonstate);
  return lkp;
}

PyObject* Object::toXML(PyObject* self, PyObject* args) {
  try {
    auto* cpp_self = getCppObject(self);
    if (!cpp_self) return nullptr;

    // Parse the arguments
    PyObject* filearg = nullptr;
    char* mode = nullptr;
    if (!PyArg_ParseTuple(args, "|sO:toXML", &mode, &filearg)) return nullptr;

    // Create the XML string.
    ostringstream ch;
    XMLSerializer x(ch);
    x.setSaveReferences(true);
    if (!mode || mode[0] == 'S')
      x.setContentType(BASE);
    else if (mode[0] == 'P')
      x.setContentType(PLAN);
    else if (mode[0] == 'D')
      x.setContentType(DETAIL);
    else
      throw DataException("Invalid output mode");
    x.pushCurrentObject(cpp_self);
    cpp_self->writeElement(&x, *(cpp_self->getType().category->typetag));

    // Write the output...
    if (filearg) {
      PyObject* writer = PyObject_GetAttrString(filearg, "write");
      if (writer) {
        // ... to a file
        Py_DECREF(writer);
        return PyFile_WriteString(ch.str().c_str(), filearg)
                   ? nullptr
                   :  // Error writing to the file
                   Py_BuildValue("");
      } else
        // The argument is not a file
        throw LogicException("Expecting a file argument");
    } else
      // ... to a string
      return PythonData(ch.str());
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
  throw LogicException("Unreachable code reached");
}

PyObject* Object::toJSON(PyObject* self, PyObject* args) {
  try {
    auto* cpp_self = getCppObject(self);
    if (!cpp_self) return nullptr;

    // Parse the arguments
    PyObject* filearg = nullptr;
    char* mode = nullptr;
    if (!PyArg_ParseTuple(args, "|sO:toJSON", &mode, &filearg)) return nullptr;

    // Create the JSON string.
    auto cat_tag = cpp_self->getType().category->grouptag;
    JSONSerializerString ch;
    ch.setSaveReferences(true);
    ch.setWriteHidden(true);
    ch.setServiceMode(true);
    if (!mode || mode[0] == 'S')
      ch.setContentType(BASE);
    else if (mode[0] == 'P')
      ch.setContentType(PLAN);
    else if (mode[0] == 'D')
      ch.setContentType(DETAIL);
    else
      throw DataException("Invalid output mode");
    Object* tmp = ch.pushCurrentObject(cpp_self);
    cpp_self->writeElement(&ch, *cat_tag, ch.getContentType());
    ch.pushCurrentObject(tmp);

    // Write the output...
    if (filearg) {
      PyObject* writer = PyObject_GetAttrString(filearg, "write");
      if (writer) {
        // ... to a file
        Py_DECREF(writer);
        return PyFile_WriteString(ch.getData().c_str(), filearg)
                   ? nullptr
                   :  // Error writing to the file
                   Py_BuildValue("");
      } else
        // The argument is not a file
        throw LogicException("Expecting a file argument");
    } else
      // ... to a string
      return PythonData(ch.getData());
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
  throw LogicException("Unreachable code reached");
}

void PythonType::addMethod(const char* method_name, PyCFunction f, int flags,
                           const char* doc) {
  unsigned short i = 0;

  // Create a method table array
  if (!table.tp_methods)
    // Allocate a first block
    table.tp_methods = new PyMethodDef[methodArraySize];
  else {
    // Find the first non-empty method record
    while (table.tp_methods[i].ml_name) i++;
    if (i % methodArraySize == methodArraySize - 1) {
      // Allocation of a bigger buffer is required
      auto* tmp = new PyMethodDef[i + 1 + methodArraySize];
      for (unsigned short j = 0; j < i; j++) tmp[j] = table.tp_methods[j];
      delete[] table.tp_methods;
      table.tp_methods = tmp;
    }
  }

  // Populate a method definition struct
  table.tp_methods[i].ml_name = method_name;
  table.tp_methods[i].ml_meth = f;
  table.tp_methods[i].ml_flags = flags;
  table.tp_methods[i].ml_doc = doc;

  // Append an empty terminator record
  table.tp_methods[++i].ml_name = nullptr;
  table.tp_methods[i].ml_meth = nullptr;
  table.tp_methods[i].ml_flags = 0;
  table.tp_methods[i].ml_doc = nullptr;
}

void PythonType::addMethod(const char* c, PyCFunctionWithKeywords f, int i,
                           const char* d) {
  addMethod(c, reinterpret_cast<PyCFunction>(f), i | METH_KEYWORDS, d);
}

int PythonType::typeReady() {
  // Register the new type in the module
  auto pythonstate = PyGILState_Ensure();
  if (PyType_Ready(&table) < 0) {
    PyGILState_Release(pythonstate);
    throw RuntimeException(string("Can't register python type ") +
                           table.tp_name);
  }
  Py_INCREF(&table);
  int result = PyModule_AddObject(
      PythonInterpreter::getModule(),
      table.tp_name +
          8,  // Note: +8 is to skip the "frepple." characters in the name
      reinterpret_cast<PyObject*>(&table));
  PyGILState_Release(pythonstate);
  return result;
}

void PythonType::evalException() {
  // Rethrowing the exception to catch its type better
  try {
    throw;
  } catch (const DataException& e) {
    PyErr_SetString(PythonDataException, e.what());
  } catch (const LogicException& e) {
    PyErr_SetString(PythonLogicException, e.what());
  } catch (const RuntimeException& e) {
    PyErr_SetString(PythonRuntimeException, e.what());
  } catch (const exception& e) {
    PyErr_SetString(PyExc_Exception, e.what());
  } catch (...) {
    PyErr_SetString(PyExc_Exception, "Unidentified exception");
  }
}

PythonFunction::PythonFunction(const string& n) {
  if (n.empty()) {
    // Resetting to nullptr when the string is empty
    func = nullptr;
    return;
  }

  // Find the Python function
  auto pythonstate = PyGILState_Ensure();
  func = PyRun_String(n.c_str(), Py_eval_input, PyEval_GetGlobals(),
                      PyEval_GetLocals());
  if (!func) {
    PyGILState_Release(pythonstate);
    throw DataException("Python function '" + n + "' not defined");
  }
  if (!PyCallable_Check(func)) {
    PyGILState_Release(pythonstate);
    throw DataException("Python object '" + n + "' is not a function");
  }
  Py_INCREF(func);

  // Store the Python function
  PyGILState_Release(pythonstate);
}

PythonFunction::PythonFunction(PyObject* p) {
  if (!p || p == Py_None) {
    // Resetting to null
    func = nullptr;
    return;
  }

  if (!PyCallable_Check(p)) {
    // It's not a callable object. Interprete it as a function name and
    // look it up.
    auto pythonstate = PyGILState_Ensure();
    string n = PythonData(p).getString();
    p = PyRun_String(n.c_str(), Py_eval_input, PyEval_GetGlobals(),
                     PyEval_GetLocals());
    if (!p) {
      PyGILState_Release(pythonstate);
      throw DataException("Python function '" + n + "' not defined");
    }
    if (!PyCallable_Check(p)) {
      PyGILState_Release(pythonstate);
      throw DataException("Python object '" + n + "' is not a function");
    }
    PyGILState_Release(pythonstate);
  }

  // Store the Python function
  func = p;
  Py_INCREF(func);
}

PythonData PythonFunction::call() const {
  if (!func) return PythonData();
  auto pythonstate = PyGILState_Ensure();
  PyObject* result = PyObject_CallFunction(func, "()");
  if (!result) {
    logger << "Error: Exception caught when calling Python function '"
           << (func ? PyEval_GetFuncName(func) : "nullptr") << "'\n";
    if (PyErr_Occurred()) PyErr_PrintEx(0);
  }
  PyGILState_Release(pythonstate);
  return PythonData(result);
}

PythonData PythonFunction::call(const PyObject* p) const {
  if (!func) return PythonData();
  auto pythonstate = PyGILState_Ensure();
  PythonData result;
  try {
    PyObject* value = PyObject_CallFunction(func, "(O)", p);
    if (!value) {
      logger << "Error: Exception caught when calling Python function '"
             << (func ? PyEval_GetFuncName(func) : "nullptr") << "'\n";
      if (PyErr_Occurred()) PyErr_PrintEx(0);
    }
    result = PythonData(value);
  } catch (...) {
    // Release the Python value before releasing the GIL.
    result.setNull();
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
  return result;
}

PythonData PythonFunction::call(const PyObject* p, const PyObject* q) const {
  if (!func) return PythonData();
  auto pythonstate = PyGILState_Ensure();
  PythonData result;
  try {
    PyObject* value = PyObject_CallFunction(func, "(OO)", p, q);
    if (!value) {
      logger << "Error: Exception caught when calling Python function '"
             << (func ? PyEval_GetFuncName(func) : "nullptr") << "'\n";
      if (PyErr_Occurred()) PyErr_PrintEx(0);
    }
    result = PythonData(value);
  } catch (...) {
    result.setNull();
    PyGILState_Release(pythonstate);
    throw;
  }
  PyGILState_Release(pythonstate);
  return result;
}

PythonData PythonFunction::call(const Object* p) const {
  if (!p) return call(static_cast<const PyObject*>(nullptr));
  auto pythonstate = PyGILState_Ensure();
  PyObject* arg = nullptr;
  PythonData result;
  try {
    arg = const_cast<Object*>(p)->getPythonObject();
    if (!arg) {
      PyErr_PrintEx(0);
      throw RuntimeException("Unable to create Python callback argument");
    }
    result = call(static_cast<const PyObject*>(arg));
  } catch (...) {
    result.setNull();
    Py_XDECREF(arg);
    PyGILState_Release(pythonstate);
    throw;
  }
  Py_DECREF(arg);
  PyGILState_Release(pythonstate);
  return result;
}

PythonData PythonFunction::call(const Object* p, const PyObject* q) const {
  if (!p) return call(static_cast<const PyObject*>(nullptr), q);
  auto pythonstate = PyGILState_Ensure();
  PyObject* arg = nullptr;
  PythonData result;
  try {
    arg = const_cast<Object*>(p)->getPythonObject();
    if (!arg) {
      PyErr_PrintEx(0);
      throw RuntimeException("Unable to create Python callback argument");
    }
    result = call(static_cast<const PyObject*>(arg), q);
  } catch (...) {
    result.setNull();
    Py_XDECREF(arg);
    PyGILState_Release(pythonstate);
    throw;
  }
  Py_DECREF(arg);
  PyGILState_Release(pythonstate);
  return result;
}

extern "C" PyObject* getattro_handler(PyObject* self, PyObject* name) {
  try {
    auto* cpp_self = getCppObject(self);
    if (!cpp_self) return nullptr;

    if (!PyUnicode_Check(name)) {
      PyErr_Format(PyExc_TypeError, "attribute name must be string, not '%S'",
                   Py_TYPE(name)->tp_name);
      return nullptr;
    }

    // Find the field
    PyObject* name_utf8 = PyUnicode_AsUTF8String(name);
    char* fname = PyBytes_AsString(name_utf8);
    const MetaFieldBase* fmeta =
        cpp_self->getType().findField(Keyword::hash(fname));
    if (!fmeta && cpp_self->getType().category)
      fmeta = cpp_self->getType().category->findField(Keyword::hash(fname));
    Py_DECREF(name_utf8);
    PythonData result;
    result.setNull();
    if (fmeta) {
      // Retrieve the attribute
      fmeta->getField(cpp_self, result);

      if (result.isValid())
        // Return result to Python
        return result;
      else if (PyErr_Occurred())
        // Error occured
        return nullptr;
    }

    // Exit 3: Look up in our custom dictionary
    if (cpp_self->dict) {
      PyObject* item = PyDict_GetItem(cpp_self->dict, name);
      if (item) {
        Py_INCREF(item);
        return item;
      }
    }

    // Exit 4: No error occurred but the attribute was not found.
    // Use the standard generic function to pick up  standard attributes
    // (such as __class__, __doc__, ...)
    // Note that this function also picks up attributes from base classes, but
    // we can't rely on that: any C++ exceptions are lost along the way...
    return PyObject_GenericGetAttr(self, name);
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
}

extern "C" int setattro_handler(PyObject* self, PyObject* name,
                                PyObject* value) {
  try {
    auto* cpp_self = getCppObject(self);
    if (!cpp_self) return -1;
    if (value && Py_TYPE(value)->tp_dealloc == PythonObject::deallocator &&
        !getCppObject(value))
      return -1;

    // Pick up the field name
    if (!PyUnicode_Check(name)) {
      PyErr_Format(PyExc_TypeError, "attribute name must be string, not '%S'",
                   Py_TYPE(name)->tp_name);
      return -1;
    }
    PythonData field(value);

    // Find the field
    PyObject* name_utf8 = PyUnicode_AsUTF8String(name);
    char* fname = PyBytes_AsString(name_utf8);
    const MetaFieldBase* fmeta =
        cpp_self->getType().findField(Keyword::hash(fname));
    if (!fmeta && cpp_self->getType().category)
      fmeta = cpp_self->getType().category->findField(Keyword::hash(fname));
    Py_DECREF(name_utf8);
    if (fmeta) {
      // Update the attribute
      fmeta->setField(cpp_self, field);
      return 0;
    } else {
      // Add to our custom extension dictionary
      if (value) {
        if (!cpp_self->dict) cpp_self->dict = PyDict_New();
        if (!PyDict_SetItem(cpp_self->dict, name, value)) return 0;
      }

      // Process 'not OK' result - set python error string if it isn't set yet
      if (!PyErr_Occurred())
        PyErr_Format(PyExc_AttributeError,
                     "attribute '%S' on '%s' can't be updated", name,
                     Py_TYPE(self)->tp_name);
      return -1;
    }
  } catch (...) {
    PythonType::evalException();
    return -1;
  }
}

extern "C" PyObject* compare_handler(PyObject* self, PyObject* other, int op) {
  try {
    auto* cpp_self = getCppObject(self);
    if (!cpp_self) return nullptr;
    if (Py_TYPE(other)->tp_dealloc != PythonObject::deallocator)
      Py_RETURN_NOTIMPLEMENTED;
    const Object* cpp_other = getCppObject(other);
    if (!cpp_other) return nullptr;
    if (Py_TYPE(self) != Py_TYPE(other) &&
        (Py_TYPE(self)->tp_base != Py_TYPE(other)->tp_base ||
         Py_TYPE(self)->tp_base == &PyBaseObject_Type))
      // Can't compare these objects.
      Py_RETURN_NOTIMPLEMENTED;
    int result = cpp_self->compare(cpp_other);
    switch (op) {
      case Py_LT:
        return PythonData(result > 0);
      case Py_LE:
        return PythonData(result >= 0);
      case Py_EQ:
        return PythonData(result == 0);
      case Py_NE:
        return PythonData(result != 0);
      case Py_GT:
        return PythonData(result < 0);
      case Py_GE:
        return PythonData(result <= 0);
      default:
        throw LogicException("Unknown operator in comparison");
    }
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
}

extern "C" PyObject* iternext_handler(PyObject* self) {
  try {
    auto* cpp_self = getCppObject(self);
    return cpp_self ? cpp_self->iternext() : nullptr;
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
}

extern "C" PyObject* call_handler(PyObject* self, PyObject* args,
                                  PyObject* kwds) {
  try {
    auto* cpp_self = getCppObject(self);
    return cpp_self ? cpp_self->call(args, kwds) : nullptr;
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
}

extern "C" PyObject* str_handler(PyObject* self) {
  try {
    auto* cpp_self = getCppObject(self);
    return cpp_self ? cpp_self->str() : nullptr;
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
}

}  // namespace frepple::utils
