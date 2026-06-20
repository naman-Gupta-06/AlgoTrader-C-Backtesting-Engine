#pragma once
#include "event.hpp"
#include "portfolio.hpp"
#include "event_queue.hpp"

class Portfolio {
private:
    double cash;
    int shares;
    EventQueue& eventqueue;

public:
    explicit Portfolio(double initialCash, EventQueue& eventqueue);

    double getCash() const;
    double getShares() const;

    void buy(double price);
    void sell(double price);

    double getPortfolioValue(double currentPrice) const;

    void processSignal(const SignalEvent& signal);

    void processFill(const FillEvent& fill);
};