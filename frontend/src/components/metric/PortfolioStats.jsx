/**
 * PortfolioStats — 6-metric summary bar at the top of the Portfolio page.
 * Shows: Trades, Winners, Losers, Win Rate, Net PnL, Avg PnL/trade.
 */
import MetricCard from "./MetricCard";

function PortfolioStats({ data }) {
    const trades   = data?.trades ?? [];
    const n        = trades.length;
    const winners  = trades.filter(t => t.pnl > 0).length;
    const losers   = n - winners;
    const winRate  = n ? (winners / n) * 100 : 0;
    const totalPnL = trades.reduce((s, t) => s + t.pnl, 0);
    const avgPnL   = n ? totalPnL / n : 0;
    const sign     = v => v >= 0 ? "+" : "";

    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12 }}>
            <MetricCard title="Total Trades" value={String(n)}         sub="Executed"         accent="blue" />
            <MetricCard title="Winners"      value={String(winners)}   sub="Profitable"       accent="green" />
            <MetricCard title="Losers"       value={String(losers)}    sub="Losing"           accent="red" />
            <MetricCard title="Win Rate"     value={`${winRate.toFixed(1)}%`} sub="Hit ratio" accent={winRate>=55?"green":winRate>=45?"amber":"red"} />
            <MetricCard title="Net PnL"      value={`${sign(totalPnL)}${totalPnL.toFixed(4)}`} sub="Total profit/loss" accent={totalPnL>=0?"green":"red"} />
            <MetricCard title="Avg PnL"      value={`${sign(avgPnL)}${avgPnL.toFixed(4)}`}  sub="Per trade"        accent={avgPnL>=0?"green":"red"} />
        </div>
    );
}

export default PortfolioStats;
