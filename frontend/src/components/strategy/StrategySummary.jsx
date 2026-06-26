/**
 * StrategySummary — compact right sidebar panel (Row 2, right column).
 * Sections: Strategy name | Parameters | Backtest info
 * Matches the user spec exactly with dividers between sections.
 */
function StrategySummary({ strategyInfo, backtestInfo }) {
    if (!strategyInfo || !backtestInfo) return null;

    return (
        <div className="card fade-up" style={{ overflow: "hidden" }}>
            {/* Header: Strategy name */}
            <div style={{ padding: "11px 16px", borderBottom: "1px solid var(--border-0)" }}>
                <p className="t-micro" style={{ marginBottom: 3, letterSpacing: "0.08em", fontSize: "0.58rem" }}>Strategy Summary</p>
                <p style={{
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "var(--text-0)",
                    letterSpacing: "-0.01em",
                }}>
                    {strategyInfo.strategyName}
                </p>
            </div>

            {/* Parameters section */}
            <div style={{ padding: "8px 16px" }}>
                <p className="t-micro" style={{ marginBottom: 6, color: "var(--text-3)", fontSize: "0.58rem" }}>Parameters</p>
                {strategyInfo.parameters.map((param, i) => (
                    <SummaryRow
                        key={i}
                        label={param.name}
                        value={param.value}
                        last={i === strategyInfo.parameters.length - 1}
                    />
                ))}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "var(--border-0)", margin: "0 16px" }} />

            {/* Backtest section */}
            <div style={{ padding: "8px 16px 12px" }}>
                <p className="t-micro" style={{ marginBottom: 6, color: "var(--text-3)", fontSize: "0.58rem" }}>Backtest</p>
                <SummaryRow
                    label="Initial Capital"
                    value={`$${backtestInfo.initialCapital.toLocaleString()}`}
                />
                <SummaryRow
                    label="Bars Processed"
                    value={backtestInfo.totalBars}
                    last
                />
            </div>
        </div>
    );
}

function SummaryRow({ label, value, last }) {
    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "5px 0",
            borderBottom: last ? "none" : "1px solid rgba(28,36,56,0.7)",
        }}>
            <span style={{
                fontSize: "0.7rem",
                color: "var(--text-2)",
                fontFamily: "var(--font-sans)",
            }}>
                {label}
            </span>
            <span className="t-num" style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--text-0)",
            }}>
                {value}
            </span>
        </div>
    );
}

export default StrategySummary;