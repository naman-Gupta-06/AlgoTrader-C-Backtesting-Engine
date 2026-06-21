#pragma once 

#include "data_handler.hpp"
#include "event_queue.hpp"

class Strategy {
public:
    virtual ~Strategy() = default;
    virtual void calculateSignals() = 0;
};
