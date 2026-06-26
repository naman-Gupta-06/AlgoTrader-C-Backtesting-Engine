#pragma once

#include "strategy.hpp"

#include <vector>
#include <string>

struct Trade {
    int id;
    std::string side;      // BUY or SELL
    double entryPrice;
    double exitPrice;
    double pnl;
};

struct BacktestInfo {
    double initialCapital;

    int totalBars;
};

struct BacktestResult {
    BacktestInfo backtestInfo;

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
    std::vector<Trade> trades;

    StrategyInfo strategyInfo;

};