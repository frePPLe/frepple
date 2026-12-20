/*
 * SPDX-FileCopyrightText: 2007-2015 frePPLe bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

template <class Location>
Tree utils::HasName<Location>::st;
const MetaCategory* Location::metadata;
const MetaClass* LocationDefault::metadata;

int Location::initialize() {
  // Initialize the metadata
  metadata = MetaCategory::registerCategory<Location>("location", "locations",
                                                      reader, finder);
  registerFields<Location>(const_cast<MetaCategory*>(metadata));

  // Initialize the Python class
  return FreppleCategory<Location>::initialize();
}

int LocationDefault::initialize() {
  // Initialize the metadata
  LocationDefault::metadata = MetaClass::registerClass<LocationDefault>(
      "location", "location_default", Object::create<LocationDefault>, true);

  // Initialize the Python class
  return FreppleClass<LocationDefault, Location>::initialize();
}

Location::~Location() {
  // Remove all references from buffers to this location
  for (auto buf = Buffer::begin(); buf != Buffer::end();) {
    if (buf->getLocation() == this) {
      auto tmp = &*buf;
      ++buf;
      delete tmp;
    } else
      ++buf;
  }

  // Remove all references from resources to this location
  for (auto res = Resource::begin(); res != Resource::end();) {
    if (res->getLocation() == this) {
      auto tmp = &*res;
      ++res;
      delete tmp;
    } else
      ++res;
  }

  // Remove all references from operations to this location
  for (auto oper = Operation::begin(); oper != Operation::end();) {
    if (oper->getLocation() == this) {
      auto tmp = &*oper;
      ++oper;
      delete tmp;
    } else
      ++oper;
  }

  // Remove all references from demands to this location
  for (auto& dmd : Demand::all())
    if (dmd.getLocation() == this) dmd.setLocation(nullptr);

  // Remove all item suppliers referencing this location
  for (auto& sup : Supplier::all()) {
    for (auto it = sup.getItems().begin(); it != sup.getItems().end();) {
      if (it->getLocation() == this) {
        const ItemSupplier* itemsup = &*it;
        ++it;  // Advance iterator before the delete
        delete itemsup;
      } else
        ++it;
    }
  }

  // Remove all item distributions referencing this location
  for (auto& it : Item::all()) {
    for (auto dist = it.getDistributions().begin();
         dist != it.getDistributions().end();) {
      if (dist->getOrigin() == this) {
        const ItemDistribution* itemdist = &*dist;
        ++dist;  // Advance iterator before the delete
        delete itemdist;
      } else
        ++dist;
    }
  }
}

}  // namespace frepple
