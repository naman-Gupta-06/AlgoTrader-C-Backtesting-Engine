#include <iostream>

#include "../include/csv_reader.hpp"
#include "../include/data_handler.hpp"
#include "../include/sma_strategy.hpp"
#include "../include/rsi_strategy.hpp"
#include "../include/portfolio.hpp"
#include "../include/event_queue.hpp"
#include "../include/execution_handler.hpp"
#include "../include/engine.hpp"
#include "../include/metrics.hpp"
#include "../include/backtest_result.hpp"

int main() {
    CSVReader reader;
    
    auto bars = reader.load("data/AAPL.csv");

    double initialCash = 10000;

    EventQueue eventqueue;
    Portfolio portfolio(initialCash, eventqueue);
    DataHandler dataHandler(bars, "AAPL");
    ExecutionHandler executionHandler(eventqueue);

    // SMAStrategy strategy(dataHandler, eventqueue, 5, 20);
    RSIStrategy strategy(dataHandler, eventqueue, 14);
    Engine engine(eventqueue, portfolio, executionHandler);

    Metrics metrics;
    BacktestResult result; 

    strategy.calculateSignals();

    engine.run();

    
    // std::cout << portfolio.getCash() << "\n";
    // std::cout << portfolio.getShares() << "\n";
    // std::cout << portfolio.getPortfolioValue(bars.back().close)<< "\n";
    
    double finalValue = portfolio.getPortfolioValue(bars.back().close);

    result.finalValue = finalValue;
    result.returnPct = Metrics::calculateReturn(initialCash, finalValue);
    result.pnl = Metrics::calculatePnL(initialCash, finalValue);
    result.tradeCount = portfolio.getTradeCount();

    std::cout << "Final Value : " << result.finalValue << "\n";
    std::cout << "Trade Count : " << result.tradeCount << "\n";
    std::cout << "Return (%) : " << result.returnPct << "\n";
    std::cout << "PnL : " << result.pnl << "\n";
    
    return 0;
}