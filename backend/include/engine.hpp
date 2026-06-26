#pragma once

#include "portfolio.hpp"
#include "event_queue.hpp"
#include "execution_handler.hpp"

class Engine {
private:
    EventQueue& eventqueue;
    Portfolio& portfolio;
    ExecutionHandler& executionHandler;

public:
    Engine(EventQueue& eventqueue, Portfolio& portfolio, ExecutionHandler& executionHandler);

    void run();
};