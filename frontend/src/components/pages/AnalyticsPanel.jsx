/**
 * AnalyticsPanel — Analytics page content.
 * Sections: Risk Metrics | PnL Distribution | Win/Loss Analysis | Rolling Stats
 * All computed from existing backtest data — no new API calls.
 */
import {
    BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, ReferenceLine,
} from "recharts";

/* ── helpers ── */
const sign = v => v >= 0 ? "+" : "";

function StatRow({ label, value, color, last }) {
    return (
        <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "6px 0",
            borderBottom: last ? "none" : "1px solid var(--border-0)",
        }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-2)", fontFamily: "var(--font-sans)", fontWeight: 500 }}>{label}</span>
            <span className="t-num" style={{ fontSize: "0.82rem", fontWeight: 700, color: color || "var(--text-0)" }}>{value}</span>
        </div>
    );
}

function SectionCard({ title, subtitle, children }) {
    return (
        <div className="card" style={{ overflow: "hidden" }}>
            <div style={{ padding: "10px 18px", borderBottom: "1px solid var(--border-0)" }}>
                <p className="t-micro" style={{ marginBottom: 2, letterSpacing: "0.08em" }}>{title}</p>
                {subtitle && <p style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-0)", fontFamily: "var(--font-sans)" }}>{subtitle}</p>}
            </div>
            <div style={{ padding: "10px 18px 14px" }}>{children}</div>
        </div>
    );
}

/* ── PnL Histogram ── */
function PnLHistogram({ trades }) {
    if (!trades?.length) return <p className="t-small">No data.</p>;
    const pnls = trades.map(t => t.pnl);
    const mn   = Math.min(...pnls);
    const mx   = Math.max(...pnls);
    const bins = 12;
    const w    = (mx - mn) / bins || 1;
    const buckets = Array.from({ length: bins }, (_, i) => ({
        x: mn + i * w,
        count: 0,
    }));
    pnls.forEach(p => {
        const idx = Math.min(Math.floor((p - mn) / w), bins - 1);
        buckets[idx].count++;
    });
    const chartData = buckets.map(b => ({ label: b.x.toFixed(3), count: b.count, pos: b.x >= 0 }));

    return (
        <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#141b28" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                    contentStyle={{ background: "var(--bg-1)", border: "1px solid var(--border-0)", borderRadius: 8, fontSize: 12, fontFamily: "var(--font-mono)" }}
                    formatter={v => [v, "Trades"]}
                />
                <ReferenceLine x="0.000" stroke="var(--border-2)" strokeDasharray="4 4" />
                <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                    {chartData.map((d, i) => (
                        <Cell key={i} fill={d.pos ? "rgba(16,185,129,0.65)" : "rgba(244,63,94,0.65)"} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

/* ── Win/Loss Bar ── */
function WinLossBar({ winners, losers }) {
    const total = winners + losers || 1;
    const winPct = (winners / total) * 100;
    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: "0.75rem", color: "var(--green)", fontFamily: "var(--font-sans)", fontWeight: 600 }}>{winners} Winners ({winPct.toFixed(1)}%)</span>
                <span style={{ fontSize: "0.75rem", color: "var(--red)",   fontFamily: "var(--font-sans)", fontWeight: 600 }}>{losers} Losers ({(100-winPct).toFixed(1)}%)</span>
            </div>
            <div style={{ height: 10, borderRadius: 6, background: "var(--bg-3)", overflow: "hidden" }}>
                <div style={{ width: `${winPct}%`, height: "100%", background: "linear-gradient(90deg,var(--green),#059669)", borderRadius: 6, transition: "width 0.5s ease" }} />
            </div>
        </div>
    );
}

function AnalyticsPanel({ data }) {
    if (!data) {
        return (
            <div className="card" style={{ padding: 64, textAlign: "center" }}>
                <p style={{ fontSize: 36, marginBottom: 14 }}>🧮</p>
                <p className="t-h2" style={{ marginBottom: 8 }}>No analytics data</p>
                <p className="t-small">Run a backtest from the Dashboard to populate this section.</p>
            </div>
        );
    }

    const trades   = data.trades ?? [];
    const m        = data.metrics ?? {};
    const n        = trades.length;
    const winTrades = trades.filter(t => t.pnl > 0);
    const lossTrades = trades.filter(t => t.pnl < 0);
    const pnls     = trades.map(t => t.pnl);
    const avgWin   = winTrades.length  ? winTrades.reduce((a,b)  => a + b.pnl, 0) / winTrades.length  : 0;
    const avgLoss  = lossTrades.length ? lossTrades.reduce((a,b) => a + b.pnl, 0) / lossTrades.length : 0;
    const maxWin   = pnls.length ? Math.max(...pnls) : 0;
    const maxLoss  = pnls.length ? Math.min(...pnls) : 0;
    const profitFactor = lossTrades.length && avgLoss !== 0
        ? Math.abs(winTrades.reduce((a,b) => a + b.pnl, 0) / lossTrades.reduce((a,b) => a + b.pnl, 0))
        : null;

    // Rolling 5-trade win rate
    const rolling = trades.map((_, i) => {
        if (i < 4) return null;
        const slice = trades.slice(i - 4, i + 1);
        return { i, wr: (slice.filter(t => t.pnl > 0).length / 5) * 100 };
    }).filter(Boolean);

    // Cumulative equity for rolling drawdown
    const equity = data.equityCurve ?? [];
    const maxDD  = (() => {
        let peak = equity[0] ?? 0, dd = 0;
        for (const v of equity) { if (v > peak) peak = v; dd = Math.min(dd, v - peak); }
        return dd;
    })();

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Row 1: Risk metrics | Trade stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

                <SectionCard title="Risk Metrics" subtitle="Strategy Risk Profile">
                    <StatRow label="Sharpe Ratio"   value={m.sharpeRatio?.toFixed(3) ?? "—"} color={m.sharpeRatio>=1?"var(--green)":m.sharpeRatio>=0?"var(--amber)":"var(--red)"} />
                    <StatRow label="Total Return"   value={m.returnPct!=null ? `${sign(m.returnPct)}${m.returnPct.toFixed(2)}%` : "—"} color={m.returnPct>=0?"var(--green)":"var(--red)"} />
                    <StatRow label="Max Drawdown"   value={`${maxDD.toFixed(4)}`} color="var(--red)" />
                    <StatRow label="Profit Factor"  value={profitFactor != null ? profitFactor.toFixed(3) : "—"} color={profitFactor!=null&&profitFactor>=1?"var(--green)":"var(--amber)"} />
                    <StatRow label="Net PnL"        value={m.pnl!=null ? `${sign(m.pnl)}${m.pnl.toFixed(4)}` : "—"} color={m.pnl>=0?"var(--green)":"var(--red)"} last />
                </SectionCard>

                <SectionCard title="Trade Statistics" subtitle="Execution Quality">
                    <StatRow label="Total Trades"  value={String(n)} />
                    <StatRow label="Winners"       value={String(winTrades.length)}  color="var(--green)" />
                    <StatRow label="Losers"        value={String(lossTrades.length)} color="var(--red)" />
                    <StatRow label="Avg Win"       value={`${sign(avgWin)}${avgWin.toFixed(4)}`}   color="var(--green)" />
                    <StatRow label="Avg Loss"      value={avgLoss.toFixed(4)}                       color="var(--red)" />
                    <StatRow label="Best Trade"    value={`${sign(maxWin)}${maxWin.toFixed(4)}`}   color="var(--green)" />
                    <StatRow label="Worst Trade"   value={maxLoss.toFixed(4)}                       color="var(--red)" last />
                </SectionCard>
            </div>

            {/* Row 2: PnL histogram | Win/Loss analysis */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>

                <SectionCard title="PnL Distribution" subtitle="Trade PnL Histogram">
                    <PnLHistogram trades={trades} />
                    <p className="t-small" style={{ fontSize: "0.75rem", marginTop: 10 }}>
                        Green bars = profitable trades · Red bars = losing trades
                    </p>
                </SectionCard>

                <SectionCard title="Win / Loss Analysis" subtitle="Outcome Breakdown">
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        <WinLossBar winners={winTrades.length} losers={lossTrades.length} />
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                            {[
                                { label: "Win Rate",    value: `${m.winRate?.toFixed(1) ?? "—"}%`, color: "var(--green)"  },
                                { label: "Loss Rate",   value: `${(100-(m.winRate??0)).toFixed(1)}%`, color: "var(--red)" },
                                { label: "Avg W/L",     value: avgLoss ? Math.abs(avgWin/avgLoss).toFixed(2) : "—", color: "var(--cyan)" },
                                { label: "Profit Fctr", value: profitFactor?.toFixed(2) ?? "—", color: profitFactor>=1?"var(--green)":"var(--amber)" },
                            ].map(s => (
                                <div key={s.label} style={{ padding: "10px 12px", background: "var(--bg-2)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-0)" }}>
                                    <p style={{ fontSize: "0.7rem", color: "var(--text-2)", fontFamily: "var(--font-sans)", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 4 }}>{s.label}</p>
                                    <p className="t-num" style={{ fontSize: "1.1rem", fontWeight: 700, color: s.color }}>{s.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </SectionCard>
            </div>

            {/* Row 3: Rolling 5-trade win rate */}
            {rolling.length > 0 && (
                <SectionCard title="Rolling Performance" subtitle="5-Trade Rolling Win Rate">
                    <ResponsiveContainer width="100%" height={140}>
                        <BarChart data={rolling} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#141b28" vertical={false} />
                            <XAxis dataKey="i" tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} tickFormatter={v => `T${v+1}`} />
                            <YAxis domain={[0,100]} tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
                            <Tooltip contentStyle={{ background:"var(--bg-1)",border:"1px solid var(--border-0)",borderRadius:8,fontSize:11,fontFamily:"var(--font-mono)" }} formatter={v=>[`${v.toFixed(1)}%`,"Win rate"]} />
                            <ReferenceLine y={50} stroke="var(--border-2)" strokeDasharray="4 4" />
                            <Bar dataKey="wr" radius={[3,3,0,0]}>
                                {rolling.map((d,i) => <Cell key={i} fill={d.wr>=50?"rgba(16,185,129,0.65)":"rgba(244,63,94,0.65)"} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                    <p className="t-small" style={{ fontSize: "0.75rem", marginTop: 8 }}>
                        Green = ≥50% win rate over last 5 trades · Dashed line at 50%
                    </p>
                </SectionCard>
            )}
        </div>
    );
}

export default AnalyticsPanel;
