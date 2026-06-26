#include "../include/metrics.hpp"

#include <cmath>

double Metrics::calculateReturn(double initialValue, double finalValue) {
    return ((finalValue - initialValue) / initialValue) * 100;
}

double Metrics::calculatePnL(double initialValue, double finalValue) {
    return finalValue - initialValue;
}

double Metrics::calculateMaxDrawdown(const std::vector<double>& equityCurve) {
    if(equityCurve.empty()) return 0.0;

    double peak = equityCurve[0];
    double maxDrawdown = 0.0;

    for(double val : equityCurve) {

        peak = std::max(val, peak);

        double drawdown = (peak - val) / peak;
         
        maxDrawdown = std::max(maxDrawdown, drawdown);
    }

    return maxDrawdown * 100.0;
}

double Metrics::calculateWinRate(const std::vector<Trade>& trades) {
    if(trades.empty()) return 0.0;

    int winners = 0;
    for(const auto& trade : trades) {
        if(trade.pnl > 0) winners++;
    }

    return (static_cast<double>(winners) / trades.size()) * 100.0;
}

double Metrics::calculateAverageTradePnL(const std::vector<Trade>& trades) {
    if(trades.empty()) return 0.0;

    double totalPnL = 0.0;
    for(const auto& trade : trades) {
        totalPnL += trade.pnl;
    }

    return totalPnL / trades.size();
}


double Metrics::calculateSharpeRatio(const std::vector<double>& equityCurve) {
    if(equityCurve.size() < 2) {
        return 0.0;
    }

    std::vector<double> returns;
    for(size_t i = 1; i < equityCurve.size(); i++) {

        double r = (equityCurve[i] - equityCurve[i-1]) / equityCurve[i-1];

        returns.push_back(r);
    }

    double meanReturn = 0.0;
    for(double r : returns) {
        meanReturn += r;
    }

    meanReturn /= returns.size();

    double variance = 0.0;
    for(double r : returns) {
        variance += (r - meanReturn) * (r - meanReturn);
    }

    variance /= returns.size();

    double stdDev = std::sqrt(variance);

    if(stdDev == 0.0) return 0.0;

    return meanReturn / stdDev;
}