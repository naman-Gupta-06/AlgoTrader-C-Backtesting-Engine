#pragma once

#include "event.hpp"
#include "event_queue.hpp"

class ExecutionHandler {
private:
    EventQueue& eventqueue;

public:
    explicit ExecutionHandler(EventQueue& eventQueue);
   
    void executeOrder(const OrderEvent& order, double price);
};