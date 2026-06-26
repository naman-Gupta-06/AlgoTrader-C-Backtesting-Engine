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
            padding: "12px 16px",
            boxShadow: "var(--shadow-deep)",
            minWidth: 140,
        }}>
            <p style={{ color: "var(--text-3)", fontSize: 10, fontFamily: "var(--font-mono)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Bar #{label + 1}
            </p>
            <p style={{
                color: pos? "var(--green)" : "var(--red)",
                fontSize: 18, fontWeight: 700,
                fontFamily: "var(--font-mono)",
                letterSpacing: "-0.01em",
            }}>
                {pos ? "+" : ""}{val.toFixed(4)}
            </p>
            <p style={{ color: "var(--text-3)", fontSize: 10, fontFamily: "var(--font-mono)", marginTop: 4 }}>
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
        <div className="card" style={{ padding: 28 }}>
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 28,
                    gap: 20,
                }}
            >
                {/* Left */}
                <div style={{ flex: 1 }}>
                    <p
                        className="t-micro"
                        style={{
                            wordSpacing:"2px",
                            marginBottom: 6,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                        }}
                    >
                        Equity Curve
                    </p>

                    <h2
                        className="t-h2"
                        style={{
                            wordSpacing:"2px",
                            margin: 8,
                            lineHeight: 1.2,
                        }}
                    >Portfolio Value Over Time
                    </h2>
                    <p
                        className="t-small"
                        style={{
                            margin: 0,
                            color: "var(--text-4)",
                            maxWidth: 420,
                            fontSize: "0.85rem",
                            opacity: 0.75,
                            wordSpacing:"2px",
                        }}
                    >
                        Portfolio value after each trade execution.
                    </p>
                </div>

                {/* Right */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        flexShrink: 0,
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            gap: 6,
                        }}
                    >
                        <p className="t-micro" style={{bottom:6}}>
                            Final NAV
                        </p>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                            }}
                        >
                            <p
                                className="t-num text-green"
                                style={{
                                    margin: 0,
                                    fontSize: "1.1rem",
                                    fontWeight: 700,
                                }}
                            >
                                {endVal.toFixed(4)}
                            </p>

                            <span
                                className="badge badge-green"
                                style={{
                                    padding: "5px 12px",
                                    fontSize: 12,
                                }}
                            >
                                {"▲"} {Math.abs(pct).toFixed(2)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={chartData} margin={{ top: 0, right: 4, left: -8, bottom: 0 }}>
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
                        tick={{ fill: "var(--text-3)", fontSize: 10, fontFamily: "var(--font-mono)" }}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={v => `Bar ${v}`}
                        interval="preserveStartEnd"
                    />
                    <YAxis
                        domain={[min - pad, max + pad]}
                        tickFormatter={v => v.toFixed(1)}
                        stroke="transparent"
                        tick={{ fill: "var(--text-3)", fontSize: 10, fontFamily: "var(--font-mono)" }}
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