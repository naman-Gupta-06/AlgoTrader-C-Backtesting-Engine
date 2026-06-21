#include "../include/metrics.hpp"

double Metrics::calculateReturn(double initialValue, double finalValue) {
    return ((finalValue - initialValue) / initialValue) * 100;
}

double Metrics::calculatePnL(double initialValue, double finalValue) {
    return finalValue - initialValue;
}