/**
 * MarketStats — compact panel for the right column of Row 3.
 * Shows: Trades, Net PnL, Sharpe, Win Rate, Return.
 * Horizontal label + value rows, no large numbers, no huge gaps.
 */
function MarketStats({ data }) {
    const trades   = data?.trades?.length ?? 0;
    const totalPnL = data?.metrics?.pnl ?? 0;
    const sharpe   = data?.metrics?.sharpeRatio ?? 0;
    const winRate  = data?.metrics?.winRate ?? 0;
    const retPct   = data?.metrics?.returnPct ?? 0;

    const sign = n => (n >= 0 ? "+" : "");

    const rows = [
        {
            label: "Trades",
            value: data ? String(trades) : "—",
            color: "var(--text-0)",
        },
        {
            label: "Net PnL",
            value: data ? `${sign(totalPnL)}${totalPnL.toFixed(4)}` : "—",
            color: totalPnL >= 0 ? "var(--green)" : "var(--red)",
        },
        {
            label: "Sharpe",
            value: data ? sharpe.toFixed(2) : "—",
            color: sharpe >= 1 ? "var(--green)" : sharpe >= 0 ? "var(--amber)" : "var(--red)",
        },
        {
            label: "Win Rate",
            value: data ? `${winRate.toFixed(1)}%` : "—",
            color: winRate >= 55 ? "var(--green)" : winRate >= 45 ? "var(--amber)" : "var(--red)",
        },
        {
            label: "Return",
            value: data ? `${sign(retPct)}${retPct.toFixed(2)}%` : "—",
            color: retPct >= 0 ? "var(--green)" : "var(--red)",
        },
    ];

    return (
        <div className="card fade-up" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--border-0)" }}>
                <h2 className="t-h2" style={{ fontSize: "0.82rem" }}>Market Statistics</h2>
                <p className="t-small" style={{ marginTop: 2, fontSize: "0.78rem" }}>Backtest run summary</p>
            </div>

            {/* Compact rows */}
            <div style={{ padding: "2px 16px 6px" }}>
                {rows.map((row, i) => (
                    <div
                        key={row.label}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "6px 0",
                            borderBottom: i < rows.length - 1 ? "1px solid var(--border-0)" : "none",
                        }}
                    >
                        <span className="t-micro" style={{ color: "var(--text-2)", letterSpacing: "0.04em", fontSize: "0.72rem" }}>
                            {row.label}
                        </span>
                        <span
                            className="t-num"
                            style={{
                                fontSize: "0.82rem",
                                fontWeight: 700,
                                color: row.color,
                            }}
                        >
                            {row.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MarketStats;
