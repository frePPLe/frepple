/*
 * SPDX-FileCopyrightText: 2014 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

template <class Supplier>
Tree utils::HasName<Supplier>::st;
const MetaCategory* Supplier::metadata;
const MetaClass* SupplierDefault::metadata;

int Supplier::initialize() {
  // Initialize the metadata
  metadata = MetaCategory::registerCategory<Supplier>("supplier", "suppliers",
                                                      reader, finder);
  registerFields<Supplier>(const_cast<MetaCategory*>(metadata));

  // Initialize the Python class
  return FreppleCategory<Supplier>::initialize();
}

int SupplierDefault::initialize() {
  // Initialize the metadata
  SupplierDefault::metadata = MetaClass::registerClass<SupplierDefault>(
      "supplier", "supplier_default", Object::create<SupplierDefault>, true);

  // Initialize the Python class
  return FreppleClass<SupplierDefault, Supplier>::initialize();
}

Supplier::~Supplier() {}

}  // namespace frepple
