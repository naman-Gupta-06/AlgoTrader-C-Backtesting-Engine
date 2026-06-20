#include <iostream>
#include "../include/portfolio.hpp"

Portfolio::Portfolio(double initialCash, EventQueue& eventqueue) 
         : cash(initialCash), shares(0), eventqueue(eventqueue) {}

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

void Portfolio::processSignal(const SignalEvent& signal) {
    eventqueue.push(std::make_shared<OrderEvent>(signal.symbol, 1, signal.direction));
}

void Portfolio::processFill(const FillEvent& fill) {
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