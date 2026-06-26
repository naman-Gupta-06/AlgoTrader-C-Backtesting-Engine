#include "../include/macd_strategy.hpp"

MACDStrategy::MACDStrategy(DataHandler& dataHandler, EventQueue& eventqueue, 
        int fastPeriod, int slowPeriod, int signalPeriod) 
        : dataHandler(dataHandler), eventqueue(eventqueue), 
        fastPeriod(fastPeriod), slowPeriod(slowPeriod), signalPeriod(signalPeriod) {}


std::vector<double> MACDStrategy::calculateEMA(const std::vector<Bar>& bars, int period) {
    std::vector<double> ema;

    double multiplier = 2.0 / (period + 1);

    ema.push_back(bars[0].close);

    for(size_t i = 1; i < bars.size(); i++) {
        double currEMA = (bars[i].close * multiplier) + (ema.back() * (1 - multiplier));

        ema.push_back(currEMA);
    }

    return ema;
}

std::vector<double> MACDStrategy::calculateMACD
    (const std::vector<double>& fastEMA, 
    const std::vector<double>& slowEMA) {
        std::vector<double> macd;

        for(size_t i = 0; i < fastEMA.size(); i++) {
            macd.push_back(fastEMA[i] - slowEMA[i]);
        }

        return macd;
    }

// overloaded function
std::vector<double> MACDStrategy::calculateEMA(const std::vector<double>& values, int period) {
    std::vector<double> ema;

    double multiplier = 2.0 / (period + 1);

    ema.push_back(values[0]);

    for(size_t i = 1; i < values.size(); i++) {
        double currEMA = (values[i] * multiplier) + (ema.back() * (1 - multiplier));

        ema.push_back(currEMA);
    }

    return ema;    
}


void MACDStrategy::calculateSignals() {
    const auto& bars = dataHandler.getBars();

    auto ema12 = calculateEMA(bars, fastPeriod);
    auto ema26 = calculateEMA(bars, slowPeriod);

    auto macd = calculateMACD(ema12, ema26);

    auto signal = calculateEMA(macd, signalPeriod);

    bool inPosition = false;

    for(size_t i = 1; i < macd.size(); i++) {
        if(macd[i-1] <= signal[i-1] && macd[i] > signal[i] && !inPosition) {
            // std::cout << "MACD BUY @ " << bars[i].close << "\n";
            eventqueue.push(std::make_shared<SignalEvent>(dataHandler.getSymbol(), "BUY", 0, 1.0, bars[i].close));
            inPosition = true;
        }
        
        else if(macd[i-1] >= signal[i-1] && macd[i] < signal[i] && inPosition) {
            // std::cout << "MACD SELL @ " << bars[i].close << "\n";
            eventqueue.push(std::make_shared<SignalEvent>(dataHandler.getSymbol(), "SELL", 0, 1.0, bars[i].close));
            inPosition = false;
        }
    }
}

StrategyInfo MACDStrategy::getStrategyInfo() const {
    return {
        "MACD",
        {
            {"Fast EMA", std::to_string(fastPeriod)},
            {"Slow EMA", std::to_string(slowPeriod)},
            {"Signal", std::to_string(signalPeriod)}
        }
    };
}