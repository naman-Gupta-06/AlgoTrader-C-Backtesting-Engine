#pragma once

struct BacktestResult {
    double finalValue;
    double returnPct;
    double pnl;
    int tradeCount;
    double maxDrawdown;
    double winRate;
    double averageTradePnL;
    double sharpeRatio;
};