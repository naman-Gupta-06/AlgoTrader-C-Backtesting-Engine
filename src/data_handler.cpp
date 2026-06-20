#include "../include/data_handler.hpp"

DataHandler::DataHandler(const std::vector<Bar>& bars, std::string symbol)
    : bars(bars), symbol(symbol), currentIndex(0) {}

bool DataHandler::hasNext() const {
    return currentIndex < bars.size();
}

const Bar& DataHandler::currentBar() const {
    return bars[currentIndex];
}

void DataHandler::update() {
    if (hasNext()) {
        currentIndex++;
    }
}

size_t DataHandler::currentPosition() const {
    return currentIndex;
}

size_t DataHandler::totalBars() const {
    return bars.size();
}

const std::vector<Bar>& DataHandler::getBars() const {
    return bars;
}

const std::string& DataHandler::getSymbol() const {
    return symbol;
}