/*
 * SPDX-FileCopyrightText: 2007-2015 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

template <class Customer>
Tree utils::HasName<Customer>::st;
const MetaCategory* Customer::metadata;
const MetaClass* CustomerDefault::metadata;

int Customer::initialize() {
  // Initialize the metadata
  metadata = MetaCategory::registerCategory<Customer>("customer", "customers",
                                                      reader, finder);
  registerFields<Customer>(const_cast<MetaCategory*>(metadata));

  // Initialize the Python class
  return FreppleCategory<Customer>::initialize();
}

int CustomerDefault::initialize() {
  // Initialize the metadata
  CustomerDefault::metadata = MetaClass::registerClass<CustomerDefault>(
      "customer", "customer_default", Object::create<CustomerDefault>, true);

  // Initialize the Python class
  return FreppleClass<CustomerDefault, Customer>::initialize();
}

Customer::~Customer() {
  // Remove all references from demands to this customer
  for (auto& i : Demand::all())
    if (i.getCustomer() == this) i.setCustomer(nullptr);
}

}  // namespace frepple
