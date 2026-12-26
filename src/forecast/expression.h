/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#pragma once

#include <memory>
#include <string>
#include <vector>

namespace frepple {

class ForecastExpressionContext;

class ForecastExpression {
 public:
  ForecastExpression();
  ~ForecastExpression();

  double value() const;

 private:
  friend class ForecastExpressionContext;
  struct Impl;
  std::unique_ptr<Impl> impl;
};

class ForecastExpressionContext {
 public:
  using AttributeFunction = double (*)(const std::string&);

  ForecastExpressionContext(AttributeFunction item, AttributeFunction location,
                            AttributeFunction customer);
  ~ForecastExpressionContext();

  void clear();
  void addVariable(const std::string&, double&);
  bool compile(const std::string&, ForecastExpression&,
               std::vector<std::string>&, bool assignments = false);
  bool compileTemporary(const std::string&, ForecastExpression&);

 private:
  struct Impl;
  std::unique_ptr<Impl> impl;
};

}  // namespace frepple
