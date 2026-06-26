#pragma once

#include "event.hpp"
#include "portfolio.hpp"
#include "event_queue.hpp"
#include <backtest_result.hpp>

#include <vector>

class Portfolio {
private:
    double initialCash;
    double cash;
    int shares;
    int tradeCount;
    double entryPrice;
    // bool inPosition;
    double peakEquity;
    

    std::vector<double> drawdownCurve;
    EventQueue& eventqueue;
    std::vector<double> equityCurve;
    std::vector<Trade> trades;


public:
    explicit Portfolio(double initialCash, EventQueue& eventqueue);

    double getCash() const;
    double getShares() const;

    double getPortfolioValue(double currentPrice) const;

    void processSignal(const SignalEvent& signal);

    void processFill(const FillEvent& fill);
    
    int getTradeCount() const;

    const std::vector<double>& getEquityCurve() const;

    const std::vector<Trade>& getTrades() const;

    const std::vector<double>& getDrawdownCurve() const;
};