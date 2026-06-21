#include <iostream>

#include "../include/csv_reader.hpp"
#include "../include/data_handler.hpp"
#include "../include/sma_strategy.hpp"
#include "../include/rsi_strategy.hpp"
#include "../include/portfolio.hpp"
#include "../include/event_queue.hpp"
#include "../include/execution_handler.hpp"
#include "../include/engine.hpp"
#include "../include/metrics.hpp"
#include "../include/backtest_result.hpp"
#include "../include/report.hpp"
#include "../include/macd_strategy.hpp"

BacktestResult runBackTest(Strategy& strategy, Portfolio& portfolio, Engine& engine, 
    const std::vector<Bar>& bars, double initialCash) {
        strategy.calculateSignals();

        engine.run();

        double finalValue = portfolio.getPortfolioValue(bars.back().close);

        BacktestResult result;

        result.finalValue = finalValue;
        result.returnPct = Metrics::calculateReturn(initialCash, finalValue);
        result.pnl = Metrics::calculatePnL(initialCash, finalValue);
        result.tradeCount = portfolio.getTradeCount();

        return result;
}

int main() {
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
    BacktestResult smaResult;

    // RSI strategy 
    EventQueue rsiQueue;
    Portfolio rsiPortfolio(initialCash, rsiQueue);
    ExecutionHandler rsiExecutionHandler(rsiQueue);
    RSIStrategy rsiStrategy(dataHandler, rsiQueue, 14);
    Engine rsiEngine(rsiQueue, rsiPortfolio, rsiExecutionHandler);
    BacktestResult rsiResult;
    
    // MACD strategy 
    EventQueue macdQueue;
    Portfolio macdPortfolio(initialCash, macdQueue);
    ExecutionHandler macdExecutionHandler(macdQueue);
    MACDStrategy macdStrategy(dataHandler, macdQueue, 12, 26, 9);
    Engine macdEngine(macdQueue, macdPortfolio, macdExecutionHandler);
    BacktestResult macdResult;

    smaResult = runBackTest(smaStrategy, smaPortfolio, smaEngine, bars, initialCash); 
    rsiResult = runBackTest(rsiStrategy, rsiPortfolio, rsiEngine, bars, initialCash); 
    macdResult = runBackTest(macdStrategy, macdPortfolio, macdEngine, bars, initialCash); 

    std::vector<StrategyResult> results;
    results.push_back({"SMA", smaResult});
    results.push_back({"RSI", rsiResult});
    results.push_back({"MACD", macdResult});

    // Report::printResult("SMA", smaResult);
    // Report::printResult("RSI", rsiResult);
    // Report::printResult("MACD", macdResult);

    Report::printComparison(results);

    return 0;
}