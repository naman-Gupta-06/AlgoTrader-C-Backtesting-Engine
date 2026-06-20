#include <iostream>
#include "../include/portfolio.hpp"

Portfolio::Portfolio(double initialCash, EventQueue& eventqueue) 
         : initialCash(initialCash), cash(initialCash), shares(0), eventqueue(eventqueue), tradeCount(0) {}

double Portfolio::getCash() const {
    return cash;
}

double Portfolio::getShares() const {
    return shares;
}

double Portfolio::getPortfolioValue(double currentPrice) const {
    return cash + (shares * currentPrice);
}

void Portfolio::processSignal(const SignalEvent& signal) {
    eventqueue.push(std::make_shared<OrderEvent>(signal.symbol, 1, signal.direction, signal.price));
}

void Portfolio::processFill(const FillEvent& fill) {
    tradeCount++;

    if(fill.direction == "BUY") {
        if(fill.quantity * fill.fillPrice > cash) {
            std::cerr << "NOT ENOUGH CASH TO BUY SHARES\n";
            return;
        }

        cash -= fill.quantity * fill.fillPrice;
        shares += fill.quantity;
    } else if(fill.direction == "SELL") {
        if(fill.quantity > shares) {
            std::cerr << "NOT ENOUGH SHARES TO SELL\n";
        }

        shares -= fill.quantity;
        cash += fill.quantity * fill.fillPrice;
    }
}

int Portfolio::getTradeCount() const {
    return tradeCount;
}

double Portfolio::getTotalReturn(double currentPrice) const {
    double finalPrice = getPortfolioValue(currentPrice);

    return ((finalPrice - initialCash) / initialCash) * 100.0; 
}
