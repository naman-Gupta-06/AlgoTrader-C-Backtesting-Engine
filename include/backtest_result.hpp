#pragma once

#include <vector>

struct BacktestResult {
    double finalValue;
    double returnPct;
    double pnl;
    int tradeCount;
    double maxDrawdown;
    double winRate;
    double averageTradePnL;
    double sharpeRatio;

    std::vector<double> equityCurve;
    std::vector<double> tradePnLs;
};