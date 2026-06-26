/**
 * MarketsPanel — Markets page content.
 * Shows: dataset overview card, equity curve (price proxy), drawdown chart.
 * This page answers: "What happened in the underlying asset?"
 */
import DrawdownChart from "../charts/DrawdownChart";
import EquityChart from "../charts/EquityChart";

function InfoRow({ label, value, last }) {
    return (
        <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "6px 0",
            borderBottom: last ? "none" : "1px solid var(--border-0)",
        }}>
            <span style={{ fontSize: "0.67rem", color: "var(--text-3)", fontFamily: "var(--font-sans)", fontWeight: 500 }}>{label}</span>
            <span className="t-num" style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-0)" }}>{value}</span>
        </div>
    );
}

function MarketsPanel({ data }) {
    if (!data) {
        return (
            <div className="card" style={{ padding: 64, textAlign: "center" }}>
                <p style={{ fontSize: 36, marginBottom: 14 }}>🔍</p>
                <p className="t-h2" style={{ marginBottom: 8 }}>No market data</p>
                <p className="t-small">Run a backtest from the Dashboard first.</p>
            </div>
        );
    }

    const equity = data.equityCurve ?? [];
    const n      = equity.length;
    const start  = equity[0] ?? 0;
    const end    = equity[n - 1] ?? 0;
    const hi     = n ? Math.max(...equity) : 0;
    const lo     = n ? Math.min(...equity) : 0;
    const bi     = data.backtestInfo;

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Dataset overview */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: 20, alignItems: "start" }}>

                {/* Left: dataset metadata card */}
                <div className="card" style={{ overflow: "hidden" }}>
                    <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--border-0)" }}>
                        <p className="t-micro" style={{ marginBottom: 2, letterSpacing: "0.08em" }}>Dataset</p>
                        <p style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-0)", fontFamily: "var(--font-sans)" }}>
                            {data.strategyInfo?.strategyName ?? "Backtest Run"}
                        </p>
                    </div>
                    <div style={{ padding: "8px 16px 12px" }}>
                        <InfoRow label="Bars"            value={bi?.totalBars ?? n} />
                        <InfoRow label="Initial Capital" value={bi ? `$${bi.initialCapital.toLocaleString()}` : "—"} />
                        <InfoRow label="Start Value"     value={start.toFixed(4)} />
                        <InfoRow label="End Value"       value={end.toFixed(4)} />
                        <InfoRow label="Peak Value"      value={hi.toFixed(4)} />
                        <InfoRow label="Trough Value"    value={lo.toFixed(4)} last />
                    </div>

                    {/* Color-coded range bar */}
                    <div style={{ height: 3, background: "var(--border-0)", margin: "0 16px 12px" }}>
                        <div style={{
                            height: "100%",
                            width: `${Math.min(100, Math.max(0, ((end - lo) / (hi - lo || 1)) * 100))}%`,
                            background: end >= start ? "var(--green)" : "var(--red)",
                            borderRadius: 2, transition: "width 0.4s ease",
                        }} />
                    </div>
                </div>

                {/* Right: Equity curve (main asset view) */}
                <EquityChart equityCurve={data.equityCurve} />
            </div>

            {/* Drawdown — risk context */}
            <DrawdownChart drawdownCurve={data.drawdownCurve} />

            {/* Strategy overlays hint */}
        </div>
    );
}

export default MarketsPanel;
