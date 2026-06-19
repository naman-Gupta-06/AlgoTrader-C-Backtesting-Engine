#include "data_handler.hpp"
#include "portfolio.hpp"

class Strategy {
public:
    virtual ~Strategy() = default;
    virtual void calculateSignals() = 0;
};


class SMAStrategy : public Strategy {
private:
    double calculateSMA(const std::vector<Bar>& bars, size_t endIndex, int window);
    
    DataHandler& dataHandler;
    Portfolio& portfolio;

    int shortWindow;
    int longWindow;

public:
    SMAStrategy(DataHandler& dataHandler, Portfolio& portfolio, int shortWindow, int longWindow);

    void calculateSignals() override;
};