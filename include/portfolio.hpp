#pragma once
#include "event.hpp"
#include "portfolio.hpp"
#include "event_queue.hpp"

class Portfolio {
private:
    double initialCash;
    double cash;
    int shares;
    int tradeCount;
    EventQueue& eventqueue;

public:
    explicit Portfolio(double initialCash, EventQueue& eventqueue);

    double getCash() const;
    double getShares() const;

    double getPortfolioValue(double currentPrice) const;

    void processSignal(const SignalEvent& signal);

    void processFill(const FillEvent& fill);
    
    int getTradeCount() const;

    double getTotalReturn(double currentPrice) const;
};