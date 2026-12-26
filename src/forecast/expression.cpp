/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

#include "expression.h"

// Keep ExprTk independent of the forecast headers to avoid costly rebuilds.
#define exprtk_disable_comments
#define exprtk_disable_break_continue
#define exprtk_disable_return_statement
#define exprtk_disable_superscalar_unroll
#define exprtk_disable_rtl_io_file
#define exprtk_disable_rtl_vecops
#define exprtk_disable_caseinsensitivity
#include "exprtk.h"

namespace frepple {

struct ForecastExpression::Impl {
  exprtk::expression<double> expression;
};

ForecastExpression::ForecastExpression() : impl(std::make_unique<Impl>()) {}

ForecastExpression::~ForecastExpression() = default;

double ForecastExpression::value() const { return impl->expression.value(); }

struct ForecastExpressionContext::Impl {
  struct Attribute final : exprtk::igeneric_function<double> {
    using Base = exprtk::igeneric_function<double>;
    using parameter_list_t = Base::parameter_list_t;
    using string_t = Base::generic_type::string_view;

    explicit Attribute(AttributeFunction f) : Base("S"), function(f) {}

    double operator()(parameter_list_t parameters) override {
      return function(to_str(string_t(parameters[0])));
    }

    AttributeFunction function;
  };

  Impl(AttributeFunction item, AttributeFunction location,
       AttributeFunction customer)
      : item(item), location(location), customer(customer) {}

  Attribute item;
  Attribute location;
  Attribute customer;
  exprtk::symbol_table<double> symboltable;
  std::unique_ptr<exprtk::parser<double>> parser;
};

ForecastExpressionContext::ForecastExpressionContext(AttributeFunction item,
                                                     AttributeFunction location,
                                                     AttributeFunction customer)
    : impl(std::make_unique<Impl>(item, location, customer)) {}

ForecastExpressionContext::~ForecastExpressionContext() = default;

void ForecastExpressionContext::clear() {
  impl->symboltable.clear();
  impl->symboltable.add_function("item", impl->item);
  impl->symboltable.add_function("location", impl->location);
  impl->symboltable.add_function("customer", impl->customer);
}

void ForecastExpressionContext::addVariable(const std::string& name,
                                            double& value) {
  impl->symboltable.add_variable(name, value);
}

bool ForecastExpressionContext::compile(const std::string& formula,
                                        ForecastExpression& expression,
                                        std::vector<std::string>& variables,
                                        bool assignments) {
  expression.impl->expression.register_symbol_table(impl->symboltable);
  if (!impl->parser) {
    impl->parser = std::make_unique<exprtk::parser<double>>();
    impl->parser->dec().collect_variables() = true;
    impl->parser->dec().collect_assignments() = true;
  }
  if (!impl->parser->compile(formula, expression.impl->expression)) return false;

  using Parser = exprtk::parser<double>;
  std::deque<Parser::dependent_entity_collector::symbol_t> symbols;
  if (assignments)
    impl->parser->dec().assignment_symbols(symbols);
  else
    impl->parser->dec().symbols(symbols);
  for (const auto& symbol : symbols)
    if (symbol.second == Parser::e_st_variable)
      variables.push_back(symbol.first);
  return true;
}

bool ForecastExpressionContext::compileTemporary(
    const std::string& formula, ForecastExpression& expression) {
  exprtk::parser<double> parser;
  expression.impl->expression.register_symbol_table(impl->symboltable);
  return parser.compile(formula, expression.impl->expression);
}

}  // namespace frepple
