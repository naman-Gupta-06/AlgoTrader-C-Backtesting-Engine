#pragma once

class Metrics {
public: 
    // static used, because we don't object to be created.
    static double calculateReturn(double initialValue, double finalValue);

    // pnl stands for profit and loss
    static double calculatePnL(double initialValue, double finalValue);
};