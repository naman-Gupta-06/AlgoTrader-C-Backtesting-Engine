import {
    Area, AreaChart, CartesianGrid,
    ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    const val = payload[0].value;
    const pos = val >= 1;
    return (
        <div style={{
            background: "var(--bg-1)",
            border: "1px solid var(--border-0)",
            borderRadius: "var(--radius-md)",
            padding: "10px 14px",
            boxShadow: "var(--shadow-card)",
            minWidth: 130,
        }}>
            <p style={{ color: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Bar #{label + 1}
            </p>
            <p style={{
                color: pos ? "var(--green)" : "var(--red)",
                fontSize: 16, fontWeight: 700,
                fontFamily: "var(--font-mono)",
                letterSpacing: "-0.01em",
            }}>
                {pos ? "+" : ""}{val.toFixed(4)}
            </p>
            <p style={{ color: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)", marginTop: 3 }}>
                Cumulative equity
            </p>
        </div>
    );
}

function EquityChart({ equityCurve }) {
    const chartData  = equityCurve.map((value, index) => ({ index, value }));
    const min        = Math.min(...equityCurve);
    const max        = Math.max(...equityCurve);
    const pad        = (max - min) * 0.1 || 0.1;
    const startVal   = equityCurve[0];
    const endVal     = equityCurve[equityCurve.length - 1];
    const pos        = endVal >= startVal;
    const lineColor  = pos ? "var(--green)" : "var(--red)";
    const gradId     = pos ? "eq-green" : "eq-red";
    const pct        = startVal !== 0 ? ((endVal - startVal) / Math.abs(startVal)) * 100 : 0;

    return (
        <div className="card" style={{ padding: "16px 20px 18px" }}>
            {/* Compact single-row header */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
            }}>
                {/* Left */}
                <div>
                    <p className="t-micro" style={{ marginBottom: 3, letterSpacing: "0.08em" }}>
                        Equity Curve
                    </p>
                    <p className="t-h2" style={{ fontSize: "0.88rem", letterSpacing: "-0.01em" }}>
                        Portfolio Value Over Time
                    </p>
                </div>

                {/* Right: Final NAV + pct badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                    <div style={{ textAlign: "right" }}>
                        <p className="t-micro" style={{ marginBottom: 3 }}>Final NAV</p>
                        <p className="t-num" style={{
                            fontSize: "1.05rem", fontWeight: 700,
                            color: pos ? "var(--green)" : "var(--red)",
                        }}>
                            {endVal.toFixed(4)}
                        </p>
                    </div>
                    <span
                        className={`badge ${pos ? "badge-green" : "badge-red"}`}
                        style={{ padding: "4px 10px", fontSize: 11, flexShrink: 0 }}
                    >
                        {pos ? "▲" : "▼"} {Math.abs(pct).toFixed(2)}%
                    </span>
                </div>
            </div>

            {/* Chart — 200px keeps total card ~270px */}
            <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData} margin={{ top: 2, right: 4, left: -8, bottom: 0 }}>
                    <defs>
                        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor={pos ? "#10b981" : "#f43f5e"} stopOpacity={0.18} />
                            <stop offset="80%" stopColor={pos ? "#10b981" : "#f43f5e"} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#141b28" vertical={false} />
                    <XAxis
                        dataKey="index"
                        stroke="transparent"
                        tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={v => `Bar ${v}`}
                        interval="preserveStartEnd"
                    />
                    <YAxis
                        domain={[min - pad, max + pad]}
                        tickFormatter={v => v.toFixed(1)}
                        stroke="transparent"
                        tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                        tickLine={false}
                        axisLine={false}
                        width={52}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: "var(--border-1)", strokeWidth: 1, strokeDasharray: "4 4" }} />
                    <ReferenceLine y={startVal} stroke="var(--border-1)" strokeDasharray="4 4" strokeWidth={1} />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={lineColor}
                        strokeWidth={2.5}
                        fill={`url(#${gradId})`}
                        dot={false}
                        activeDot={{ r: 5, fill: lineColor, stroke: "var(--bg-1)", strokeWidth: 2 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export default EquityChart;