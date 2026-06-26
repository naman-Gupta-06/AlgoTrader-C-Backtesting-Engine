/**
 * MarketStats — right sidebar "Market Statistics" panel
 * Shows backtest result summary in the same style as the screenshot reference.
 */
function StatRow({ label, value, valueColor, large }) {
    return (
        <div style={{ padding: "16px 0", borderBottom: "1px solid var(--border-0)" }}>
            <p
                className="t-num"
                style={{
                    fontSize: large ? "1.85rem" : "1.5rem",
                    fontWeight: 700,
                    letterSpacing: "-0.025em",
                    lineHeight: 1,
                    color: valueColor || "var(--text-0)",
                }}
            >
                {value}
            </p>
            <p className="t-small" style={{ marginTop: 6 }}>{label}</p>
        </div>
    );
}

function MarketStats({ data }) {
    const trades    = data?.trades?.length ?? 0;
    const totalPnL = data?.metrics?.pnl ?? 0;
    const finalVal  = data?.metrics?.finalValue ?? 0;
    const sharpe    = data?.metrics?.sharpeRatio ?? 0;
    const winRate   = data?.metrics?.winRate ?? 0;
    const retPct    = data?.metrics?.returnPct ?? 0;

    const fmt  = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    const sign = n => (n >= 0 ? "+" : "");

    return (
        <div className="card fade-up" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-0)" }}>
                <h2 className="t-h2" style={{ marginBottom: 4 }}>Market Statistics</h2>
                <p className="t-small">Backtest run summary</p>
            </div>

            {/* Stats */}
            <div style={{ padding: "0 24px" }}>
                <StatRow label="Total Trades"  value={data ? fmt(trades)                          : "—"} large />
                <StatRow label="Net P&L"       value={data ? `${sign(totalPnL)}${fmt(totalPnL,4)}` : "—"}
                    valueColor={totalPnL >= 0 ? "var(--green)" : "var(--red)"} />
                <StatRow label="Final NAV"     value={data ? `$${fmt(finalVal, 2)}`                : "—"} />
                <StatRow label="Sharpe Ratio"  value={data ? sharpe.toFixed(2)                    : "—"}
                    valueColor={sharpe >= 1 ? "var(--green)" : sharpe >= 0 ? "var(--amber)" : "var(--red)"} />
                <StatRow label="Win Rate"      value={data ? `${winRate.toFixed(1)}%`              : "—"}
                    valueColor={winRate >= 55 ? "var(--green)" : winRate >= 45 ? "var(--amber)" : "var(--red)"} />
                <div style={{ padding: "16px 0" }}>
                    <p
                        className="t-num"
                        style={{
                            fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.025em",
                            lineHeight: 1, color: retPct >= 0 ? "var(--green)" : "var(--red)",
                        }}
                    >
                        {data ? `${sign(retPct)}${retPct.toFixed(2)}%` : "—"}
                    </p>
                    <p className="t-small" style={{ marginTop: 6 }}>Total Return</p>
                </div>
            </div>

            {/* Footer */}
            <div style={{ padding: "12px 24px", borderTop: "1px solid var(--border-0)", background: "var(--bg-0)" }}>
                <p className="t-micro" style={{ textAlign: "center", opacity: 0.5 }}>
                    {data ? `Updated · ${new Date().toLocaleTimeString()}` : "Run a backtest to populate"}
                </p>
            </div>
        </div>
    );
}

export default MarketStats;
