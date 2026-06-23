import MetricCard from "./MetricCard";

function MetricsBar({ metrics }) {
    return (
        <div
            style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap"
            }}
        >
            <MetricCard
                title="Final Value"
                value={metrics.finalValue}
            />

            <MetricCard
                title="Return %"
                value={metrics.returnPct}
            />

            <MetricCard
                title="Sharpe Ratio"
                value={metrics.sharpeRatio}
            />

            <MetricCard
                title="Win Rate"
                value={metrics.winRate}
            />
        </div>
    );
}

export default MetricsBar;