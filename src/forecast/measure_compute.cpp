/*
 * SPDX-FileCopyrightText: 2019 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#include "forecast.h"

namespace frepple {

const Keyword ForecastMeasureComputed::tag_update_expression(
    "update_expression");
const Keyword ForecastMeasureComputed::tag_compute_expression(
    "compute_expression");
double ForecastMeasureComputed::newvalue = 0.0;

ForecastExpressionContext ForecastMeasureComputed::symboltable(
    itemAttribute, locationAttribute, customerAttribute);
double ForecastMeasureComputed::cost;
ForecastBucket* ForecastMeasureComputed::fcstbckt;

int ForecastMeasureComputed::initialize() {
  // Initialize the metadata
  metadata = MetaClass::registerClass<ForecastMeasureLocal>(
      "measure", "measure_computed", Object::create<ForecastMeasureComputed>);
  registerFields<ForecastMeasureComputed>(const_cast<MetaClass*>(metadata));

  PythonInterpreter::registerGlobalMethod(
      "compileMeasures", compileMeasuresPython, METH_NOARGS,
      "Compiles all expressions on the measures.");

  // Initialize the Python class
  return FreppleClass<ForecastMeasureComputed, ForecastMeasure>::initialize();
}

int ForecastMeasureComputedPlanned::initialize() {
  // Initialize the metadata
  metadata = MetaClass::registerClass<ForecastMeasureLocal>(
      "measure", "measure_computedplanned",
      Object::create<ForecastMeasureComputedPlanned>);
  registerFields<ForecastMeasureComputedPlanned>(
      const_cast<MetaClass*>(metadata));

  PythonInterpreter::registerGlobalMethod(
      "compileMeasures", compileMeasuresPython, METH_NOARGS,
      "Compiles all expressions on the measures.");

  // Initialize the Python class
  return FreppleClass<ForecastMeasureComputedPlanned,
                      ForecastMeasure>::initialize();
}

double ForecastMeasureComputed::itemAttribute(const string& attr) {
  if (attr == "cost")
    return fcstbckt->getItem()->getCost();
  else if (attr == "volume")
    return fcstbckt->getItem()->getVolume();
  else if (attr == "weight")
    return fcstbckt->getItem()->getWeight();
  else
    return fcstbckt->getItem()->getDoubleProperty(attr, 0);
}

double ForecastMeasureComputed::locationAttribute(const string& attr) {
  return fcstbckt->getLocation()->getDoubleProperty(attr, 0);
}

double ForecastMeasureComputed::customerAttribute(const string& attr) {
  return fcstbckt->getCustomer()->getDoubleProperty(attr, 0);
}

void ForecastMeasureComputed::appendDependents(
    list<const ForecastMeasureComputed*>& l) const {
  l.push_back(this);
  for (auto& i : dependents)
    if (i != this) i->appendDependents(l);
}

PyObject* ForecastMeasureComputed::compileMeasuresPython(PyObject*, PyObject*) {
  try {
    compileMeasures();
  } catch (...) {
    PythonType::evalException();
    return nullptr;
  }
  return Py_BuildValue("");
}

void ForecastMeasureComputed::compileMeasures() {
  short errors = 0;
  // Fill the symbol table and reset previous compilation results
  symboltable.clear();
  symboltable.addVariable("cost", cost);
  symboltable.addVariable("newvalue", newvalue);
  for (auto& m : all()) {
    if (!m.isTemporary())
      symboltable.addVariable(m.getName(), m.expressionvalue);
    m.alldependents.clear();
    m.dependents.clear();
    m.assignments.clear();
  }

  for (auto& m : all()) {
    if (m.isTemporary() || (!m.hasType<ForecastMeasureComputed>() &&
                            !m.hasType<ForecastMeasureComputedPlanned>()))
      continue;
    auto c = static_cast<ForecastMeasureComputed*>(&m);

    // Compile the compute-expression
    vector<string> symbols;
    if (!symboltable.compile(c->compute_expression_string,
                             c->compute_expression, symbols)) {
      logger << c->getName() << " error compiling expression \""
             << c->compute_expression_string << "\"\n";
      ++errors;
    } else {
      // Get all dependent measures
      for (const auto& i : symbols) {
        auto m = const_cast<ForecastMeasure*>(find(i));
        if (m) m->dependents.push_back(c);
      }
    }

    // Compile the update-expression
    if (!c->update_expression_string.empty()) {
      symbols.clear();
      if (!symboltable.compile(c->update_expression_string,
                               c->update_expression, symbols, true)) {
        logger << c->getName() << " error compiling update expression \""
               << c->update_expression_string << "\"\n";
        ++errors;
      } else {
        // Get all assignments
        for (const auto& i : symbols) {
          auto m = const_cast<ForecastMeasure*>(find(i));
          if (m) c->assignments.push_back(m);
        }
      }
    }
  }

  for (auto& m : all()) {
    // Get all recursive dependents
    for (auto& i : m.dependents) i->appendDependents(m.alldependents);

    for (auto i = m.alldependents.begin(); i != m.alldependents.end(); ++i) {
      // Remove duplicate dependents
      auto j = i;
      for (++j; j != m.alldependents.end(); ++j) {
        if (*j == *i) {
          auto k = j++;
          m.alldependents.erase(k);
          if (j == m.alldependents.end()) break;
        }
      }
    }
  }

  if (errors) throw DataException("Errors when compiling expressions");
}

void ForecastMeasure::evalExpression(const string& formula, ForecastBase* fcst,
                                     Date startdate, Date enddate) {
  // Find the forecast if not specified
  if (!fcst)
    fcst = Forecast::findForecast(Item::getRoot(), Customer::getRoot(),
                                  Location::getRoot());

  // Compile the expression
  ForecastExpression expression;
  if (!ForecastMeasureComputed::symboltable.compileTemporary(formula,
                                                             expression))
    throw DataException("Error compiling expression");

  // Evaluate the expression for all leaf forecast buckets
  // double remainder = 0.0;
  for (auto c = fcst->getLeaves(true, this); c; ++c) {
    auto fcstdata = c->getData();
    lock_guard<recursive_mutex> exclusive(fcstdata->lock);
    for (auto bckt = fcstdata->getBuckets().begin();
         bckt != fcstdata->getBuckets().end() && bckt->getStart() <= enddate;
         ++bckt) {
      if ((bckt->getStart() >= startdate && bckt->getStart() < enddate) ||
          (bckt->getDates().within(startdate) &&
           bckt->getDates().between(enddate))) {
        // Fill the symbol table
        for (auto& m : all()) m.expressionvalue = bckt->getValue(m);

        // Evaluate the expression
        auto result = expression.value();
        if (getDiscrete()) {
          // Note: We just round the numbers to discrete values.
          // We are not rolling forward remainders across buckets.
          auto qty = floor(result + ROUNDING_ERROR);
          // remainder = result - qty;
          result = qty;
        }

        // Store the results
        update(*bckt, result);
      }
    }
  }
}

}  // namespace frepple
