#pragma once

#include <iostream>

#include "strategy.hpp"
#include "data_handler.hpp"
#include "event_queue.hpp"

class MACDStrategy : public Strategy {
private:
    DataHandler& dataHandler;
    EventQueue& eventqueue;

    int fastPeriod;
    int slowPeriod;
    int signalPeriod;

public:
    MACDStrategy(DataHandler& dataHandler, EventQueue& eventqueue, 
        int fastPeriod = 12, int slowPeriod = 26, int signalPeriod = 9);

    void calculateSignals() override;

    StrategyInfo getStrategyInfo() const override;

    std::vector<double> calculateEMA(const std::vector<Bar>& bars, int period);

    std::vector<double> calculateMACD(const std::vector<double>& fastEMA, const std::vector<double>& slowEMA);

    std::vector<double> calculateEMA(const std::vector<double>& values, int period);
};