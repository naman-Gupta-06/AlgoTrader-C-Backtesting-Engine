#include "../include/sma_strategy.hpp"

#include <iostream>

SMAStrategy::SMAStrategy(DataHandler& dataHandler, EventQueue& eventqueue, int shortWindow, int longWindow)
            : dataHandler(dataHandler), 
              eventqueue(eventqueue),
              shortWindow(shortWindow), 
              longWindow(longWindow) {}

double SMAStrategy::calculateSMA(const std::vector<Bar>& bars, size_t endIndex, int window) {
    double sum = 0.0;

    for (size_t i = endIndex - window + 1; i <= endIndex; ++i) {
        sum += bars[i].close;
    }

    return sum / window;
}

void SMAStrategy::calculateSignals() {
    const auto& bars = dataHandler.getBars();

    /* inPosition 
     * true means we own the stock
     * false we don't own the stock
     * initially we don't own the stock, hence false initialized
     */ 
    bool inPosition = false;
    for(size_t i = longWindow - 1; i < bars.size(); i++) {

        double shortSMA = calculateSMA(bars, i, shortWindow);

        double longSMA = calculateSMA(bars, i, longWindow);

        if (shortSMA > longSMA && !inPosition) {
            eventqueue.push(std::make_shared<SignalEvent>(dataHandler.getSymbol(), "BUY", 0, 1.0, bars[i].close));
            inPosition = true;

        } else if (shortSMA < longSMA && inPosition) {
            eventqueue.push(std::make_shared<SignalEvent>(dataHandler.getSymbol(), "SELL", 0, 1.0, bars[i].close));
            inPosition = false;
            
        }
    }
}

StrategyInfo SMAStrategy::getStrategyInfo() const {
    return {
        "SMA",
        {
            {"Short Window", std::to_string(shortWindow)},
            {"Long Window", std::to_string(longWindow)}
        }
    };
}