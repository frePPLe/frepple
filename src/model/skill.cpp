/*
 * SPDX-FileCopyrightText: 2007-2015 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#include "frepple/model.h"

namespace frepple {

template <class Skill>
Tree utils::HasName<Skill>::st;
const MetaCategory* Skill::metadata;
const MetaClass* SkillDefault::metadata;

int Skill::initialize() {
  // Initialize the metadata
  metadata =
      MetaCategory::registerCategory<Skill>("skill", "skills", reader, finder);
  registerFields<Skill>(const_cast<MetaCategory*>(metadata));

  // Initialize the Python class
  return FreppleCategory<Skill>::initialize();
}

int SkillDefault::initialize() {
  // Initialize the metadata
  SkillDefault::metadata = MetaClass::registerClass<SkillDefault>(
      "skill", "skill_default", Object::create<SkillDefault>, true);

  // Initialize the Python class
  return FreppleClass<SkillDefault, Skill>::initialize();
}

Skill::~Skill() {
  // The ResourceSkill objects are automatically deleted by the destructor
  // of the Association list class.

  // Clean up the references on the load models
  for (auto& o : Operation::all())
    for (auto& l : o.getLoads())
      if (l.getSkill() == this) const_cast<Load&>(l).setSkill(nullptr);
}

}  // namespace frepple
