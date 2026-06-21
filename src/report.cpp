#include "../include/report.hpp"

#include <iostream>

void Report::printResult(const std::string& strategyName, const BacktestResult& result) {
    std::cout << strategyName << "\n";

    std::cout << "Final Value : " << result.finalValue << "\n";

    std::cout << "Trade Count : " << result.tradeCount << "\n";

    std::cout << "Return (%) : " << result.returnPct << "\n";

    std::cout << "PnL : " << result.pnl << "\n\n";
}

void Report::printComparison(const BacktestResult& smaResult, const BacktestResult& rsiResult) {
    std::cout << "\n";
    std::cout << "Strategy Comparison\n";
    std::cout << "-------------------\n";

    std::cout << "SMA : " << smaResult.tradeCount << " trades, " 
              << smaResult.returnPct << "% return, PnL = " << smaResult.pnl << "\n";

    std::cout << "RSI : " << rsiResult.tradeCount << " trades, " 
              << rsiResult.returnPct << "% return, PnL = " << rsiResult.pnl << "\n";
}