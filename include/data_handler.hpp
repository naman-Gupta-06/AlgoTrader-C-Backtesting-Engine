#pragma once

#include <vector>

#include "bar.hpp"

class DataHandler {
private:
    const std::vector<Bar>& bars;
    size_t currentIndex;

public:
    explicit DataHandler(const std::vector<Bar>& bars);

    bool hasNext() const;

    const Bar& currentBar() const;

    void update();

    size_t currentPosition() const;

    size_t totalBars() const;

    const std::vector<Bar>& getBars() const;
};