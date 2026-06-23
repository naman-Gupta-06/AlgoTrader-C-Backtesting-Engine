#include "../../include/api/api_service.hpp"

#include "../../include/csv_reader.hpp"
#include "../../include/data_handler.hpp"

#include "../../include/sma_strategy.hpp"

#include "../../include/portfolio.hpp"
#include "../../include/event_queue.hpp"
#include "../../include/execution_handler.hpp"
#include "../../include/engine.hpp"

#include "../../include/backtester.hpp"

BacktestResult getSMAResult() {
    double initialCash = 10000;

    CSVReader reader;
    auto bars = reader.load("data/AAPL.csv");

    DataHandler dataHandler(bars, "AAPL");

    // SMA strategy 
    EventQueue smaQueue;
    Portfolio smaPortfolio(initialCash, smaQueue);
    ExecutionHandler smaExecutionHandler(smaQueue);
    SMAStrategy smaStrategy(dataHandler, smaQueue, 5, 20);
    Engine smaEngine(smaQueue, smaPortfolio, smaExecutionHandler);

    BacktestResult smaResult = runBackTest(smaStrategy, smaPortfolio, smaEngine, bars, initialCash);    

    return smaResult;
}