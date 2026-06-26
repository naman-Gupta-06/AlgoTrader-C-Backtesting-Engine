#include <iostream>
#include "../include/portfolio.hpp"
#include "../include/backtest_result.hpp"

Portfolio::Portfolio(double initialCash, EventQueue& eventqueue) 
         : initialCash(initialCash), cash(initialCash), shares(0), 
           eventqueue(eventqueue), entryPrice(0.0), tradeCount(0),
           peakEquity(initialCash) {}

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

        if(fill.direction == "BUY") {
            if(fill.quantity * fill.fillPrice > cash) {
                std::cerr << "NOT ENOUGH CASH TO BUY SHARES\n";
                return;
            }

            entryPrice = fill.fillPrice;

            cash -= fill.quantity * fill.fillPrice;
            shares += fill.quantity;
            
        } else if(fill.direction == "SELL") {
            if(fill.quantity > shares) {
                std::cerr << "NOT ENOUGH SHARES TO SELL\n";
                return;
            }

            double tradePnL = (fill.fillPrice - entryPrice) * fill.quantity;

            Trade trade;

            trade.id = trades.size() + 1;

            trade.side = fill.direction;

            trade.entryPrice = entryPrice;

            trade.exitPrice = fill.fillPrice;

            trade.pnl = tradePnL;

            trades.push_back(trade);

            shares -= fill.quantity;
            cash += fill.quantity * fill.fillPrice;

            tradeCount++;
        }

        double currentEquity = cash + shares * fill.fillPrice;

        equityCurve.push_back(currentEquity);


        if (currentEquity > peakEquity) {
            peakEquity = currentEquity;
        }

        double drawdown = (currentEquity - peakEquity) / peakEquity * 100.0;

        drawdownCurve.push_back(drawdown);
    }

int Portfolio::getTradeCount() const {
    return tradeCount;
}

const std::vector<double>& Portfolio::getEquityCurve() const {
    return equityCurve;
}

const std::vector<Trade>& Portfolio::getTrades() const {
    return trades;
}

const std::vector<double>& Portfolio::getDrawdownCurve() const {
    return drawdownCurve;
}
