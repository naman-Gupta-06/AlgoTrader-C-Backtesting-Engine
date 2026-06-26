#pragma once

#include <vector>
#include <string>

#include "backtest_result.hpp"
#include "strategy_result.hpp"

class Report {
public: 
    static void printResult(const std::string& strategyName, const BacktestResult& result);
    static void printComparison(const std::vector<StrategyResult>& results);
};