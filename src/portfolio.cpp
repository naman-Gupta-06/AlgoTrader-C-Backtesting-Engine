#include <iostream>
#include "../include/portfolio.hpp"

Portfolio::Portfolio(double initialCash) 
        : cash(initialCash), shares(0) {}

double Portfolio::getCash() const {
    return cash;
}

double Portfolio::getShares() const {
    return shares;
}

void Portfolio::buy(double price) {
    if(cash >= price) {
        std::cout << "BUY @ " << price << "\n";
        cash -= price;
        shares++;
    }
}

void Portfolio::sell(double price) {
    if(shares > 0) {
        std::cout << "SELL @ " << price << "\n";
        cash += price;
        shares--;
    }
}

double Portfolio::getPortfolioValue(double currentPrice) const {
    return cash + (shares * currentPrice);
}