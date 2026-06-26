function TradeList({ trades }) {
    if (!trades?.length) {
        return (
            <div className="card" style={{ padding: 48, textAlign: "center" }}>
                <p style={{ fontSize: 32, marginBottom: 12 }}>📭</p>
                <p className="t-body text-muted">No trades executed yet</p>
            </div>
        );
    }

    const winners    = trade.filter(t => t.pnl > 0).length;
    const losers     = trades.length - winners;
    const totalPnL   = trades.reduce((sum, t) => sum + t.pnl, 0);
    const best       = Math.max(...trades.map(t => t.pnl));
    const worst      = Math.min(...trades.map(t => t.pnl));
    const maxAbs     = Math.max(Math.abs(best), Math.abs(worst));
    const winRate    = (winners / trades.length) * 100;

    return (
        <div className="card" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div style={{ padding: "22px 24px 18px", borderBottom: "1px solid var(--border-0)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                <div>
                    <h2 className="t-h2" style={{ marginBottom: 4 }}>Trade Log</h2>
                    <p className="t-small">{trades.length} executions &nbsp;·&nbsp; {winRate.toFixed(1)}% win rate</p>
                    <p className="t-small">{trades.length} executions &nbsp;·&nbsp; {winRate.toFixed(1)}% win rate</p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                    <span className="badge badge-green">
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
                        {winners}W
                    </span>
                    <span className="badge badge-red">
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--red)", display: "inline-block" }} />
                        {losers}L
                    </span>
                </div>
            </div>

            {/* Summary row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderBottom: "1px solid var(--border-0)" }}>
                {[
                    { label: "Net P&L",     value: `${totalPnL >= 0 ? "+" : ""}${totalPnL.toFixed(4)}`, color: totalPnL >= 0 ? "var(--green)" : "var(--red)" },
                    { label: "Best Trade",  value: `+${best.toFixed(4)}`,  color: "var(--green)" },
                    { label: "Worst Trade", value: worst.toFixed(4),       color: "var(--red)" },
                ].map((s, i) => (
                    <div
                        key={s.label}
                        style={{
                            padding: "16px 24px",
                            borderRight: i < 2 ? "1px solid var(--border-0)" : "none",
                        }}
                    >
                        <p className="t-micro" style={{ marginBottom: 8 }}>{s.label}</p>
                        <p className="t-num" style={{ color: s.color, fontSize: "0.9rem", fontWeight: 700 }}>
                            {s.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Win rate bar */}
            <div style={{ padding: "12px 24px", borderBottom: "1px solid var(--border-0)", display: "flex", alignItems: "center", gap: 14 }}>
                <span className="t-micro" style={{ width: 60, flexShrink: 0 }}>Win Rate</span>
                <div style={{ flex: 1, height: 5, borderRadius: 99, background: "var(--bg-3)", overflow: "hidden" }}>
                    <div style={{
                        height: "100%", borderRadius: 99,
                        width: `${winRate}%`,
                        background: "linear-gradient(90deg, var(--green), var(--cyan))",
                        transition: "width 0.6s ease",
                    }} />
                </div>
                <span className="t-num text-green" style={{ fontSize: "0.75rem", fontWeight: 600, width: 40, textAlign: "right" }}>
                    {winRate.toFixed(1)}%
                </span>
            </div>

            {/* Table */}
            <div style={{ maxHeight: 280, overflowY: "auto" }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Magnitude</th>
                            <th style={{ textAlign: "right" }}>P&L</th>
                            <th style={{ textAlign: "center" }}>Outcome</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trades.map((trade, i) => {
                            const win  = trade.pnl > 0;
                            const barW = Math.min((Math.abs(trade.pnl) / maxAbs) * 100, 100);
                            return (
                                <tr key={i}>
                                    <td className="t-num text-dim" style={{ fontSize: "0.75rem" }}>{i + 1}</td>
                                    <td>
                                        <div style={{ width: 120, height: 5, borderRadius: 99, background: "var(--bg-3)", overflow: "hidden" }}>
                                            <div style={{
                                                height: "100%", borderRadius: 99,
                                                width: `${barW}%`,
                                                background: win ? "var(--green)" : "var(--red)",
                                            }} />
                                        </div>
                                    </td>
                                    <td className={`t-num ${win ? "text-green" : "text-red"}`} style={{ textAlign: "right", fontSize: "0.875rem", fontWeight: 600 }}>
                                        {win ? "+" : ""}{trade.pnl.toFixed(4)}
                                    </td>
                                    <td style={{ textAlign: "center" }}>
                                        <span className={`badge ${win ? "badge-green" : "badge-red"}`}>
                                            {win ? "WIN" : "LOSS"}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TradeList;