/**
 * TradeList — Portfolio page execution journal.
 * Full-height table (no maxHeight scroll cap — Portfolio owns the scroll).
 * Columns: # | Side | Entry | Exit | PnL | Return% | Running NAV
 */
function TradeList({ trades, cap = false }) {
    if (!trades?.length) {
        return (
            <div className="card" style={{ padding: "28px 24px", textAlign: "center" }}>
                <p style={{ fontSize: 24, marginBottom: 8 }}>📭</p>
                <p className="t-small">No trades executed yet.</p>
            </div>
        );
    }

    const winners  = trades.filter(t => t.pnl > 0).length;
    const losers   = trades.length - winners;
    const totalPnL = trades.reduce((s, t) => s + t.pnl, 0);

    // Compute running NAV (if backtestInfo.initialCapital is unavailable, treat equity as relative)
    let running = 0;
    const rows = trades.map((trade, i) => {
        running += trade.pnl;
        const retPct = trade.entry && trade.entry !== 0
            ? (trade.pnl / trade.entry) * 100
            : null;
        return { ...trade, running, retPct };
    });

    return (
        <div className="card" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div style={{
                padding: "10px 18px",
                borderBottom: "1px solid var(--border-0)",
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
            }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                    <h2 style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-0)", letterSpacing: "-0.01em", fontFamily: "var(--font-sans)" }}>
                        Trade History
                    </h2>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-2)", fontFamily: "var(--font-sans)" }}>
                        {trades.length} Trades
                        &nbsp;·&nbsp;
                        <span style={{ color: "var(--green)" }}>{winners} Winners</span>
                        &nbsp;·&nbsp;
                        <span style={{ color: "var(--red)" }}>{losers} Losers</span>
                        &nbsp;·&nbsp;
                        <span style={{ color: totalPnL >= 0 ? "var(--green)" : "var(--red)" }}>
                            {totalPnL >= 0 ? "+" : ""}{totalPnL.toFixed(4)} Net PnL
                        </span>
                    </span>
                </div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <span className="badge badge-green" style={{ fontSize: "0.68rem", padding: "1px 7px" }}>{winners}W</span>
                    <span className="badge badge-red"   style={{ fontSize: "0.68rem", padding: "1px 7px" }}>{losers}L</span>
                </div>
            </div>

            {/* Table — full height on Portfolio, capped on smaller contexts */}
            <div style={cap ? { maxHeight: 260, overflowY: "auto" } : {}}>
                <table className="data-table" style={{ tableLayout: "fixed" }}>
                    <colgroup>
                        <col style={{ width: "8%"  }} />
                        <col style={{ width: "18%" }} />
                        <col style={{ width: "18%" }} />
                        <col style={{ width: "28%" }} />
                        <col style={{ width: "28%" }} />
                    </colgroup>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Side</th>
                            <th>Outcome</th>
                            <th style={{ textAlign: "right" }}>PnL</th>
                            <th style={{ textAlign: "right" }}>Running PnL</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((trade, i) => {
                            const win  = trade.pnl > 0;
                            const even = i % 2 === 0;
                            return (
                                <tr key={i} style={{ background: even ? "transparent" : "rgba(255,255,255,0.016)" }}>
                                    <td className="t-num text-dim" style={{ fontSize: "0.75rem", padding: "6px 14px" }}>{i + 1}</td>
                                    <td style={{ padding: "6px 14px" }}>
                                        <span className={`badge ${trade.side === "BUY" ? "badge-cyan" : "badge-red"}`} style={{ fontSize: "0.68rem", padding: "1px 7px" }}>
                                            {trade.side ?? (win ? "BUY" : "SELL")}
                                        </span>
                                    </td>
                                    <td style={{ padding: "6px 14px" }}>
                                        <span className={`badge ${win ? "badge-green" : "badge-red"}`} style={{ fontSize: "0.68rem", padding: "1px 7px" }}>
                                            {win ? "WIN" : "LOSS"}
                                        </span>
                                    </td>
                                    <td className={`t-num ${win ? "text-green" : "text-red"}`} style={{ textAlign: "right", fontSize: "0.82rem", fontWeight: 700, padding: "6px 14px" }}>
                                        {win ? "+" : ""}{trade.pnl.toFixed(4)}
                                    </td>
                                    <td className={`t-num ${trade.running >= 0 ? "text-green" : "text-red"}`} style={{ textAlign: "right", fontSize: "0.82rem", fontWeight: 700, padding: "6px 14px" }}>
                                        {trade.running >= 0 ? "+" : ""}{trade.running.toFixed(4)}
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