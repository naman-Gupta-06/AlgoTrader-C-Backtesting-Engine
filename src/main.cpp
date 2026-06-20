#include <iostream>

#include "../include/csv_reader.hpp"
#include "../include/data_handler.hpp"
#include "../include/strategy.hpp"
#include "../include/portfolio.hpp"
#include "../include/event_queue.hpp"
#include "../include/execution_handler.hpp"

int main() {
    CSVReader reader;
    
    auto bars = reader.load("data/AAPL.csv");

    EventQueue eventqueue;
    Portfolio portfolio(10000, eventqueue);
    DataHandler dataHandler(bars);
    ExecutionHandler executionHandler(eventqueue);

    SMAStrategy strategy(dataHandler, eventqueue, 5, 20);

    strategy.calculateSignals();
    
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

                std::cout << order->symbol << " " << order->quantity << " " << order->direction << "\n";
                
                executionHandler.executeOrder(*order, bars.back().close);

                break;
            }

            case EventType::Fill: {
                auto fill = std::static_pointer_cast<FillEvent>(event);

                portfolio.processFill(*fill);

                std::cout << fill->direction << " @ " << fill->fillPrice << "\n";

                break;
            }

            default:
                break;
        }

    }

    std::cout << portfolio.getCash() << "\n";
    std::cout << portfolio.getShares() << "\n";
   
    return 0;
}