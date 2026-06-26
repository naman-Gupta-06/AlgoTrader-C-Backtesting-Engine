import StrategyControls from "./StrategyControls";

/**
 * StrategyPanel — Parameters + Run button only.
 * Strategy selection is handled at the page level as a horizontal row.
 */
function StrategyPanel({ strategy, params, setParams, loading, onRun }) {
    const badgeMap = {
        SMA:  { badge: "Trend",    cls: "badge-cyan"   },
        RSI:  { badge: "Mean Rev", cls: "badge-purple" },
        MACD: { badge: "Momentum", cls: "badge-amber"  },
    };
    const { badge, cls } = badgeMap[strategy] ?? badgeMap.SMA;

    return (
        <div className="card" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div style={{ padding: "13px 18px", borderBottom: "1px solid var(--border-0)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h2 className="t-h2" style={{ fontSize: "0.88rem" }}>Backtest Controls</h2>
                    <span className={`badge ${cls}`} style={{ fontSize: "0.6rem", padding: "2px 8px" }}>{badge}</span>
                </div>
                <p className="t-small" style={{ marginTop: 3, fontSize: "0.78rem" }}>Set parameters and run</p>
            </div>

            {/* Parameters */}
            <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <p style={{
                        fontSize: "0.7rem", fontWeight: 600, color: "var(--text-2)",
                        letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8,
                    }}>Parameters</p>
                    <StrategyControls strategy={strategy} params={params} setParams={setParams} />
                </div>

                <div className="divider" />

                {/* Run */}
                <div>
                    <button className="btn-primary" onClick={onRun} disabled={loading}
                        style={{ padding: "10px 16px", fontSize: "0.82rem" }}>
                        {loading ? (
                            <>
                                <div className="spin" style={{
                                    width: 12, height: 12,
                                    border: "2px solid rgba(0,0,0,0.3)",
                                    borderTopColor: "rgba(0,0,0,0.7)",
                                    borderRadius: "50%",
                                }} />
                                Running…
                            </>
                        ) : (
                            <>
                                <svg width="11" height="11" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M5 3l14 9-14 9V3z" />
                                </svg>
                                Run Backtest
                            </>
                        )}
                    </button>
                    <p style={{
                        textAlign: "center", marginTop: 7,
                        fontSize: "0.7rem", color: "var(--text-2)",
                        letterSpacing: "0.04em",
                    }}>C++ event engine · port 8080</p>
                </div>
            </div>
        </div>
    );
}

export default StrategyPanel;