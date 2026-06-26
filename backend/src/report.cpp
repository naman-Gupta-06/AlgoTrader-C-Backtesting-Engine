#include "../include/report.hpp"

#include <iostream>

void Report::printResult(const std::string& strategyName, const BacktestResult& result) {
    std::cout << strategyName << "\n";

    std::cout << "Final Value : " << result.finalValue << "\n";

    std::cout << "Trade Count : " << result.tradeCount << "\n";

    std::cout << "Return (%) : " << result.returnPct << "\n";

    std::cout << "PnL : " << result.pnl << "\n";

    std::cout << "Max Drawdown (%) : " << result.maxDrawdown << "\n";

    std::cout << "Win Rate (%) : " << result.winRate << "\n";

    std::cout << "Average Trade PnL : " << result.averageTradePnL << "\n";

    std::cout << "Sharpe Ratio : " << result.sharpeRatio << "\n\n";
}

void Report::printComparison(const std::vector<StrategyResult>& results) {
    std::cout << "\n";
    std::cout << "Strategy Comparison\n";
    std::cout << "-------------------\n";

    for(auto& strategy : results) {
        std::cout << strategy.strategyName << " : " << strategy.result.tradeCount << " trades, " 
                << strategy.result.returnPct << "% return, PnL = " << strategy.result.pnl << "\n";
    }
}