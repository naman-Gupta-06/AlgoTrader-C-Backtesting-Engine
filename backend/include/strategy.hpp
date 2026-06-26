#pragma once 

#include "data_handler.hpp"
#include "event_queue.hpp"

#include <string>

struct StrategyParameter {
    std::string name;
    std::string value;
};

struct StrategyInfo {
    std::string strategyName;

    std::vector<StrategyParameter> parameters;
};


class Strategy {
public:
    virtual ~Strategy() = default;

    virtual void calculateSignals() = 0;

    virtual StrategyInfo getStrategyInfo() const = 0;

};
