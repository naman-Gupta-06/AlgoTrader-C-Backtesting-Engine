#include "../include/engine.hpp"

#include <iostream>

Engine::Engine(EventQueue& eventqueue, Portfolio& portfolio, ExecutionHandler& executionHandler)
      : eventqueue(eventqueue), portfolio(portfolio), executionHandler(executionHandler) {}


void Engine::run() {
    while(!eventqueue.empty()) {
        auto event = eventqueue.front();
        eventqueue.pop();

        switch(event->type) {
            case EventType::Signal: {

                auto signal = std::static_pointer_cast<SignalEvent>(event);
                portfolio.processSignal(*signal);

                break;
            }

            case EventType::Order: {

                auto order = std::static_pointer_cast<OrderEvent>(event);

                // std::cout << order->symbol << " " << order->quantity << " " << order->direction << "\n";
                
                executionHandler.executeOrder(*order);

                break;
            }

            case EventType::Fill: {
                auto fill = std::static_pointer_cast<FillEvent>(event);

                portfolio.processFill(*fill);
                // std::cout << fill->direction << " @ " << fill->fillPrice << "\n";

                break;
            }

            default:
                break;
        }
    }    
}