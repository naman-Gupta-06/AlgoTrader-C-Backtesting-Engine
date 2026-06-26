#pragma once

#include "strategy.hpp"
#include "data_handler.hpp"
#include "event_queue.hpp"

class RSIStrategy : public Strategy {
private:
    DataHandler& dataHandler;
    EventQueue& eventqueue;

    int period;

public: 
    RSIStrategy(DataHandler& dataHandler, EventQueue& eventqueue, int period = 14);

    void calculateSignals() override;

    double calculateRSI(const std::vector<Bar>& bars, size_t endIndex, int period);

    StrategyInfo getStrategyInfo() const override;

};