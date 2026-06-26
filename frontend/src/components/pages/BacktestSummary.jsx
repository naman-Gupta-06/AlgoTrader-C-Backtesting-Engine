/**
 * BacktestSummary — compact Dashboard sidebar card.
 * Shows ONLY: Strategy Name, Parameters, Initial Capital, Bars, Trade Count.
 * No performance metrics — those live on the Analytics page.
 */
function SRow({ label, value, last }) {
    return (
        <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "5px 0",
            borderBottom: last ? "none" : "1px solid rgba(28,36,56,0.7)",
        }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-2)", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
                {label}
            </span>
            <span className="t-num" style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-0)", letterSpacing: "-0.01em" }}>
                {value}
            </span>
        </div>
    );
}

function Section({ title, children }) {
    return (
        <div>
            <p style={{
                fontSize: "0.68rem", fontWeight: 700, color: "var(--text-2)",
                letterSpacing: "0.1em", textTransform: "uppercase",
                marginBottom: 6, fontFamily: "var(--font-sans)",
            }}>
                {title}
            </p>
            {children}
        </div>
    );
}

function BacktestSummary({ data, strategyInfo, backtestInfo }) {
    const trades = data?.trades?.length ?? 0;

    return (
        <div className="card fade-up" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--border-0)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                    <p style={{ fontSize: "0.68rem", fontWeight: 700, color: "var(--text-2)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2, fontFamily: "var(--font-sans)" }}>
                        Strategy Summary
                    </p>
                    <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text-0)", letterSpacing: "-0.01em", lineHeight: 1, fontFamily: "var(--font-sans)" }}>
                        {strategyInfo?.strategyName ?? "—"}
                    </p>
                </div>
                <span className="badge badge-cyan" style={{ fontSize: "0.58rem", padding: "2px 8px", flexShrink: 0 }}>
                    {strategyInfo?.strategyName?.split(" ")[0] ?? "SMA"}
                </span>
            </div>

            {/* Body */}
            <div style={{ padding: "10px 16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>

                {/* Parameters */}
                {strategyInfo?.parameters?.length > 0 && (
                    <Section title="Parameters">
                        {strategyInfo.parameters.map((p, i) => (
                            <SRow key={i} label={p.name} value={p.value} last={i === strategyInfo.parameters.length - 1} />
                        ))}
                    </Section>
                )}

                <div style={{ height: 1, background: "var(--border-0)" }} />

                {/* Backtest metadata */}
                <Section title="Backtest">
                    {backtestInfo && (
                        <>
                            <SRow label="Initial Capital" value={`$${backtestInfo.initialCapital.toLocaleString()}`} />
                            <SRow label="Bars Processed"  value={backtestInfo.totalBars} />
                        </>
                    )}
                    <SRow label="Trades Executed" value={String(trades)} last />
                </Section>

                {/* Explore prompt */}
                <div style={{
                    marginTop: 4, padding: "8px 10px",
                    background: "rgba(56,189,248,0.04)",
                    border: "1px solid rgba(56,189,248,0.12)",
                    borderRadius: "var(--radius-sm)",
                }}>
                    <p style={{ fontSize: "0.72rem", color: "var(--text-2)", fontFamily: "var(--font-sans)", lineHeight: 1.5 }}>
                        📊 Full performance statistics on <span style={{ color: "var(--cyan)", fontWeight: 600 }}>Analytics</span> ·
                        Trade log on <span style={{ color: "var(--cyan)", fontWeight: 600 }}>Portfolio</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default BacktestSummary;
