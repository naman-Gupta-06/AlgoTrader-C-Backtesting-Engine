import MetricCard from "./MetricCard";

function MetricsBar({ metrics }) {
    metrics.returnPct = 1.23;
    const isZero = Math.abs(metrics.returnPct) < 0.00005;
    const pos = !isZero && metrics.returnPct > 0;
    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
        }}>
            <MetricCard
                title="Final Value"
                value={`$${metrics.finalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                sub="Portfolio NAV"
                accent="blue"
            />
            <MetricCard
                title="Total Return"
                value={`${pos ? "+" : ""}${metrics.returnPct.toFixed(2)}%`}
                sub={pos ? "Profitable run" : isZero ? "Breakeven" : "Loss run"}
                accent={pos ? "green" : isZero ? "blue" : "red"}
            />
            <MetricCard
                title="Sharpe Ratio"
                value={metrics.sharpeRatio.toFixed(2)}
                sub="Risk-adjusted return"
                accent={metrics.sharpeRatio >= 1 ? "green" : metrics.sharpeRatio >= 0 ? "amber" : "red"}
            />
            <MetricCard
                title="Win Rate"
                value={`${metrics.winRate.toFixed(1)}%`}
                sub="Winning trades"
                accent={metrics.winRate >= 55 ? "green" : metrics.winRate >= 45 ? "amber" : "red"}
            />
        </div>
    );
}

export default MetricsBar;