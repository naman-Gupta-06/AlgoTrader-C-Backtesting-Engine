#pragma once

#include <string>

#include "backtest_result.hpp"

class Report {
public: 
    static void printResult(const std::string& strategyName, const BacktestResult& result);
    static void printComparison(const BacktestResult& smaResult, const BacktestResult& rsiResult);
};