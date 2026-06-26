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
            <div style={{ padding: "18px 22px", borderBottom: "1px solid var(--border-0)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h2 className="t-h2">Backtest Controls</h2>
                    <span className={`badge ${cls}`}>{badge}</span>
                </div>
                <p className="t-small" style={{ marginTop: 4 }}>Set parameters and run</p>
            </div>

            {/* Parameters */}
            <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <p style={{
                        fontSize: "0.65rem", fontWeight: 600, color: "var(--text-3)",
                        letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12,
                    }}>Parameters</p>
                    <StrategyControls strategy={strategy} params={params} setParams={setParams} />
                </div>

                <div className="divider" />

                {/* Run */}
                <div>
                    <button className="btn-primary" onClick={onRun} disabled={loading}>
                        {loading ? (
                            <>
                                <div className="spin" style={{
                                    width: 14, height: 14,
                                    border: "2px solid rgba(0,0,0,0.3)",
                                    borderTopColor: "rgba(0,0,0,0.7)",
                                    borderRadius: "50%",
                                }} />
                                Running…
                            </>
                        ) : (
                            <>
                                <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M5 3l14 9-14 9V3z" />
                                </svg>
                                Run Backtest
                            </>
                        )}
                    </button>
                    <p style={{
                        textAlign: "center", marginTop: 10,
                        fontSize: "0.65rem", color: "var(--text-3)",
                        letterSpacing: "0.04em",
                    }}>C++ event engine · port 8080</p>
                </div>
            </div>
        </div>
    );
}

export default StrategyPanel;