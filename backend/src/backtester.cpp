#include "../include/backtester.hpp"
#include "../include/metrics.hpp"

BacktestResult runBackTest(Strategy &strategy, Portfolio &portfolio, Engine &engine,
                           const std::vector<Bar> &bars, double initialCash)
{
    strategy.calculateSignals();

    engine.run();

    double finalValue = portfolio.getPortfolioValue(bars.back().close);

    BacktestResult result;

    result.finalValue = finalValue;
    result.returnPct = Metrics::calculateReturn(initialCash, finalValue);
    result.pnl = Metrics::calculatePnL(initialCash, finalValue);
    result.tradeCount = portfolio.getTradeCount();
    result.maxDrawdown = Metrics::calculateMaxDrawdown(portfolio.getEquityCurve());
    result.winRate = Metrics::calculateWinRate(portfolio.getTrades());
    result.averageTradePnL = Metrics::calculateAverageTradePnL(portfolio.getTrades());
    result.sharpeRatio = Metrics::calculateSharpeRatio(portfolio.getEquityCurve());
    result.equityCurve = portfolio.getEquityCurve();
    result.trades = portfolio.getTrades();
    result.drawdownCurve = portfolio.getDrawdownCurve();

    result.strategyInfo = strategy.getStrategyInfo();

    result.backtestInfo.initialCapital = initialCash;
    result.backtestInfo.totalBars = bars.size();

    return result;
}
