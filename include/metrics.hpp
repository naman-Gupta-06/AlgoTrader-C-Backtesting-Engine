#pragma once

#include <vector>

class Metrics {
public: 
    // static used, because we don't object to be created.
    static double calculateReturn(double initialValue, double finalValue);

    // pnl stands for profit and loss
    static double calculatePnL(double initialValue, double finalValue);

    static double calculateMaxDrawdown(const std::vector<double>& equityCurve);

    static double calculateWinRate(const std::vector<double>& tradePnLs);

    static double calculateAverageTradePnL(const std::vector<double>& tradePnLs);

    static double calculateSharpeRatio(const std::vector<double>& equityCurve);
};