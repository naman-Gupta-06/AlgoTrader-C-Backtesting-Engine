#include "data_handler.hpp"
#include "event_queue.hpp"

class Strategy {
public:
    virtual ~Strategy() = default;
    virtual void calculateSignals() = 0;
};


class SMAStrategy : public Strategy {
private:
    double calculateSMA(const std::vector<Bar>& bars, size_t endIndex, int window);
    
    DataHandler& dataHandler;
    EventQueue& eventqueue;

    int shortWindow;
    int longWindow;

public:
    SMAStrategy(DataHandler& dataHandler, EventQueue& eventqueue, int shortWindow, int longWindow);

    void calculateSignals() override;
};