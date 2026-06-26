#include "../include/rsi_strategy.hpp"

RSIStrategy::RSIStrategy(DataHandler& dataHandler, EventQueue& eventqueue, int period)
            : dataHandler(dataHandler), eventqueue(eventqueue), period(period) {}

double RSIStrategy::calculateRSI(const std::vector<Bar>& bars, size_t endIndex, int period) {

    double gainSum = 0.0;
    double lossSum = 0.0;

    for(size_t i = endIndex - period + 1; i <= endIndex; i++) {
        double change = bars[i].close - bars[i-1].close;

        if(change > 0) {
            gainSum += change;
        } else {
            lossSum += -change;
        }
    }
    double avgGain = gainSum / period;
    double avgLoss = lossSum / period;

    if(avgLoss == 0) return 100.0;

    double rs = avgGain / avgLoss;

    return 100.0 - (100.0 / (1.0 + rs));
}

void RSIStrategy::calculateSignals() {
    const auto& bars = dataHandler.getBars();

    /* inPosition 
     * true means we own the stock
     * false we don't own the stock
     * initially we don't own the stock, hence false initialized
     */ 
    bool inPosition = false;

    for(size_t i = period ; i < bars.size(); i++) {
        double rsi = calculateRSI(bars, i, period);

        if(rsi < 30 && !inPosition) {
            eventqueue.push(std::make_shared<SignalEvent>(dataHandler.getSymbol(), "BUY", 0, 1.0, bars[i].close));
            inPosition = true;
            
        } else if(rsi > 70 && inPosition) {
            eventqueue.push(std::make_shared<SignalEvent>(dataHandler.getSymbol(), "SELL", 0, 1.0, bars[i].close));
            inPosition = false;
        }
    }
}

StrategyInfo RSIStrategy::getStrategyInfo() const {
    return {
        "RSI",
        {
            {"Period", std::to_string(period)}
        }
    };
}