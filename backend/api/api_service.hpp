#pragma once

#include "../include/backtest_result.hpp"

BacktestResult getSMAResult(int shortPeriod, int longPeriod);

BacktestResult getRSIResult(int period);

BacktestResult getMACDResult(int fastPeriod, int slowPeriod, int signalPeriod);