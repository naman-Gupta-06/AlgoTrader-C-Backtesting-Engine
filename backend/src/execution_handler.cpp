#include "../include/execution_handler.hpp"

ExecutionHandler::ExecutionHandler(EventQueue& eventqueue) 
                : eventqueue(eventqueue) {}


void ExecutionHandler::executeOrder(const OrderEvent& order) {
    eventqueue.push(std::make_shared<FillEvent>(order.symbol, order.direction, order.quantity, order.price));
}