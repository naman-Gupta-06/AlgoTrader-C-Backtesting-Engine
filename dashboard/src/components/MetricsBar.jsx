import MetricCard from "./MetricCard";

function MetricsBar({ metrics }) {
    const returnIsPositive = metrics.returnPct >= 0;

    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MetricCard
                title="Final Value"
                value={`$${metrics.finalValue.toFixed(2)}`}
                sub="Portfolio NAV"
                accent="blue"
            />
            <MetricCard
                title="Total Return"
                value={`${returnIsPositive ? "+" : ""}${metrics.returnPct.toFixed(2)}%`}
                sub={returnIsPositive ? "Profitable run" : "Loss run"}
                accent={returnIsPositive ? "green" : "red"}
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