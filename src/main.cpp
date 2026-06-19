#include <iostream>

#include "../include/csv_reader.hpp"
#include "../include/data_handler.hpp"
#include "../include/strategy.hpp"
#include "../include/portfolio.hpp"

int main() {
    CSVReader reader;
    
    auto bars = reader.load("data/AAPL.csv");

    DataHandler dataHandler(bars);
    Portfolio portfolio(10000);

    SMAStrategy strategy(dataHandler, portfolio, 5, 20);

    strategy.calculateSignals();
    
    std::cout << portfolio.getCash() << "\n";
    std::cout << portfolio.getShares() << "\n";

    double lastPrice = bars.back().close;
    std::cout << portfolio.getPortfolioValue(lastPrice) << "\n";
    
    return 0;
}