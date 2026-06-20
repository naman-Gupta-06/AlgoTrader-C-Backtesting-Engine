#include <iostream>

#include "../include/csv_reader.hpp"
#include "../include/data_handler.hpp"
#include "../include/strategy.hpp"
#include "../include/portfolio.hpp"
#include "../include/event_queue.hpp"
#include "../include/execution_handler.hpp"
#include "../include/engine.hpp"

int main() {
    CSVReader reader;
    
    auto bars = reader.load("data/AAPL.csv");

    EventQueue eventqueue;
    Portfolio portfolio(10000, eventqueue);
    DataHandler dataHandler(bars, "AAPL");
    ExecutionHandler executionHandler(eventqueue);

    SMAStrategy strategy(dataHandler, eventqueue, 5, 20);
    Engine engine(eventqueue, portfolio, executionHandler);

    strategy.calculateSignals();

    engine.run();


    std::cout << portfolio.getCash() << "\n";
    std::cout << portfolio.getShares() << "\n";
    std::cout << portfolio.getPortfolioValue(bars.back().close)<< "\n";

    std::cout << "Trades : " << portfolio.getTradeCount() << "\n";
    std::cout << "Return (%): " << portfolio.getTotalReturn(bars.back().close) << "\n";

    return 0;
}