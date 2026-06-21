#pragma once

#include <string>

#include "backtest_result.hpp"

struct StrategyResult {
    std::string strategyName;
    BacktestResult result;
};