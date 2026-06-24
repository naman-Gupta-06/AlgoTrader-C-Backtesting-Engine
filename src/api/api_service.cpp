#include "../../include/api/api_service.hpp"

#include "../../include/csv_reader.hpp"
#include "../../include/data_handler.hpp"

#include "../../include/sma_strategy.hpp"
#include "../../include/rsi_strategy.hpp"
#include "../../include/macd_strategy.hpp"

#include "../../include/portfolio.hpp"
#include "../../include/event_queue.hpp"
#include "../../include/execution_handler.hpp"
#include "../../include/engine.hpp"

#include "../../include/backtester.hpp"

BacktestResult getSMAResult(int shortPeriod, int longPeriod) {
    double initialCash = 10000;

    CSVReader reader;
    auto bars = reader.load("data/AAPL.csv");

    DataHandler dataHandler(bars, "AAPL");

    // SMA strategy 
    EventQueue smaQueue;
    Portfolio smaPortfolio(initialCash, smaQueue);
    ExecutionHandler smaExecutionHandler(smaQueue);
    SMAStrategy smaStrategy(dataHandler, smaQueue, shortPeriod, longPeriod);
    Engine smaEngine(smaQueue, smaPortfolio, smaExecutionHandler);

    BacktestResult smaResult = runBackTest(smaStrategy, smaPortfolio, smaEngine, bars, initialCash);    

    return smaResult;
}

BacktestResult getRSIResult(int period) {
    double initialCash = 10000;

    CSVReader reader;
    auto bars = reader.load("data/AAPL.csv");

    DataHandler dataHandler(bars, "AAPL");

    // RSI strategy 
    EventQueue rsiQueue;
    Portfolio rsiPortfolio(initialCash, rsiQueue);
    ExecutionHandler rsiExecutionHandler(rsiQueue);
    RSIStrategy rsiStrategy(dataHandler, rsiQueue, period);
    Engine rsiEngine(rsiQueue, rsiPortfolio, rsiExecutionHandler);

    BacktestResult rsiResult = runBackTest(rsiStrategy, rsiPortfolio, rsiEngine, bars, initialCash);

    return rsiResult;    
}

BacktestResult getMACDResult(int fastPeriod, int slowPeriod, int signalPeriod) {
    double initialCash = 10000;

    CSVReader reader;
    auto bars = reader.load("data/AAPL.csv");

    DataHandler dataHandler(bars, "AAPL");

    // MACD strategy 
    EventQueue macdQueue;
    Portfolio macdPortfolio(initialCash, macdQueue);
    ExecutionHandler macdExecutionHandler(macdQueue);
    MACDStrategy macdStrategy(dataHandler, macdQueue, fastPeriod, slowPeriod, signalPeriod);
    Engine macdEngine(macdQueue, macdPortfolio, macdExecutionHandler);

    BacktestResult macdResult = runBackTest(macdStrategy, macdPortfolio, macdEngine, bars, initialCash);

    return macdResult;    
}