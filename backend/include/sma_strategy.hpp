#pragma once

#include "strategy.hpp"

class SMAStrategy : public Strategy {
private:
    double calculateSMA(const std::vector<Bar>& bars, size_t endIndex, int window);
    
    DataHandler& dataHandler;
    EventQueue& eventqueue;

    int shortWindow;
    int longWindow;

public:
    SMAStrategy(DataHandler& dataHandler, EventQueue& eventqueue, int shortWindow, int longWindow);

    void calculateSignals() override;

    StrategyInfo getStrategyInfo() const override;
};