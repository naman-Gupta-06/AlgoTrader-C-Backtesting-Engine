#pragma once

#include "strategy.hpp"
#include "portfolio.hpp"
#include "engine.hpp"
#include "backtest_result.hpp"

BacktestResult runBackTest(
    Strategy& strategy,
    Portfolio& portfolio,
    Engine& engine,
    const std::vector<Bar>& bars,
    double initialCash
);