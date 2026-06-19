#pragma once

class Portfolio {
private:
    double cash;
    int shares;

public:
    explicit Portfolio(double initialCash);

    double getCash() const;
    double getShares() const;

    void buy(double price);
    void sell(double price);

    double getPortfolioValue(double currentPrice) const;
};