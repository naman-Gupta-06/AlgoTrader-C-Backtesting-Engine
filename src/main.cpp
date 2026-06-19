#include <iostream>

#include "../include/csv_reader.hpp"
#include "../include/data_handler.hpp"
#include "../include/strategy.hpp"

int main() {
    CSVReader reader;

    auto bars = reader.load("data/AAPL.csv");

    DataHandler dataHandler(bars);

    SMAStrategy strategy(dataHandler, 5, 20);

    strategy.calculateSignals();
    return 0;
}