#include "../include/csv_reader.hpp"

#include <fstream>
#include <sstream>
#include <iostream>

std::vector<Bar> CSVReader::load(const std::string& filename) {
    std::vector<Bar> bars;

    std::ifstream file("data/AAPL.csv");

    if(!file.is_open()) {
        std::cerr << "Failed to open file: " << filename << '\n';
        return bars;
    }

    std::string line;

    // Skip CSV header
    std::getline(file, line);

    while (std::getline(file, line))
    {
        // std::cout << line << "\n";
        std::stringstream ss(line);

        std::string date;
        std::string open;
        std::string high;
        std::string low;
        std::string close;
        std::string adjClose;
        std::string volume;

        std::getline(ss, date, ',');
        std::getline(ss, open, ',');
        std::getline(ss, high, ',');
        std::getline(ss, low, ',');
        std::getline(ss, close, ',');
        std::getline(ss, adjClose, ',');
        std::getline(ss, volume, ',');

        Bar bar{
            date,
            std::stod(open),
            std::stod(high),
            std::stod(low),
            std::stod(close),
            std::stod(adjClose),
            std::stol(volume)
        };

        bars.push_back(bar);
    }

    return bars;
}