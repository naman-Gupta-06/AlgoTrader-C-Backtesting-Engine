#pragma once

#include <vector>
#include "./backtest_result.hpp"

class Metrics {
public: 
    // static used, because we don't object to be created.
    static double calculateReturn(double initialValue, double finalValue);

    // pnl stands for profit and loss
    static double calculatePnL(double initialValue, double finalValue);

    static double calculateMaxDrawdown(const std::vector<double>& equityCurve);

    static double calculateWinRate(const std::vector<Trade>& trades);

    static double calculateAverageTradePnL(const std::vector<Trade>& trades);

    static double calculateSharpeRatio(const std::vector<double>& equityCurve);
};