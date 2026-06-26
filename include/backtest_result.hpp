#pragma once

#include <vector>
#include <string>

struct Trade {
    int id;
    std::string side;      // BUY or SELL
    double entryPrice;
    double exitPrice;
    double pnl;
};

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

    std::vector<double> drawdownCurve;

    // std::vector<double> benchmarkCurve;

    std::vector<Trade> trades;

    std::string strategyName;
};