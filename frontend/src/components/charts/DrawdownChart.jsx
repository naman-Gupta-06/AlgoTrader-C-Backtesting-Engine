import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    ReferenceLine,
    ReferenceDot,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    const val = payload[0].value;
    return (
        <div style={{
            background: "var(--bg-1)",
            border: "1px solid var(--border-0)",
            borderRadius: "var(--radius-md)",
            padding: "10px 14px",
            boxShadow: "var(--shadow-card)",
            minWidth: 140,
        }}>
            <p style={{
                color: "var(--text-2)", fontSize: 11,
                fontFamily: "var(--font-mono)", marginBottom: 5,
                textTransform: "uppercase", letterSpacing: "0.06em",
            }}>
                Bar #{label + 1}
            </p>
            <p style={{
                color: "var(--red)", fontSize: 16, fontWeight: 700,
                fontFamily: "var(--font-mono)",
            }}>
                {val.toFixed(6)}%
            </p>
            <p style={{
                color: "var(--text-2)", fontSize: 11,
                fontFamily: "var(--font-mono)", marginTop: 3,
            }}>
                Drawdown
            </p>
        </div>
    );
}

function DrawdownChart({ drawdownCurve }) {
    if (!drawdownCurve?.length) return null;

    const chartData = drawdownCurve.map((value, index) => ({
        index,
        value: value * 100,
    }));

    const min = Math.min(...drawdownCurve);
    const max = Math.max(...drawdownCurve);
    const pad = (max - min) * 0.15 || 0.0001;

    const rawWorst   = Math.min(...drawdownCurve);
    const worst      = rawWorst * 100;
    const worstIndex = drawdownCurve.indexOf(rawWorst);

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
                        Drawdown
                    </p>
                    <p className="t-h2" style={{ fontSize: "0.88rem", letterSpacing: "-0.01em" }}>
                        Drawdown From Peak
                    </p>
                </div>

                {/* Right: max DD + badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                    <div style={{ textAlign: "right" }}>
                        <p className="t-micro" style={{ marginBottom: 3 }}>Max Drawdown</p>
                        <p className="t-num text-red" style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                            {worst.toFixed(4)}%
                        </p>
                    </div>
                    <span className="badge badge-red" style={{ padding: "4px 10px", fontSize: 11, flexShrink: 0 }}>
                        ▼ Peak Loss
                    </span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData} margin={{ top: 2, right: 4, left: -8, bottom: 0 }}>
                    <defs>
                        <linearGradient id="drawdown-red" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.22} />
                            <stop offset="90%" stopColor="#f43f5e" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" stroke="#141b28" vertical={false} />

                    <XAxis
                        dataKey="index"
                        stroke="transparent"
                        tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                        tickFormatter={v => `Bar ${v}`}
                        tickLine={false}
                        axisLine={false}
                        interval="preserveStartEnd"
                    />

                    <YAxis
                        domain={[Math.min(...chartData.map(d => d.value)) - 0.005, 0]}
                        tickFormatter={v => `${v.toFixed(4)}%`}
                        stroke="transparent"
                        tick={{ fill: "var(--text-2)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                        tickLine={false}
                        axisLine={false}
                        width={70}
                    />

                    <Tooltip
                        content={<CustomTooltip />}
                        cursor={{ stroke: "var(--border-1)", strokeDasharray: "4 4" }}
                    />

                    <ReferenceLine y={0}     stroke="var(--border-1)"  strokeDasharray="4 4" />
                    <ReferenceLine y={worst} stroke="#ef4444"          strokeDasharray="5 5" strokeWidth={2} />

                    <ReferenceDot
                        x={worstIndex} y={worst}
                        r={5} fill="#f43f5e" stroke="#111827" strokeWidth={2}
                    />

                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#f43f5e"
                        strokeWidth={2.5}
                        fill="url(#drawdown-red)"
                        dot={false}
                        activeDot={{ r: 5, fill: "#f43f5e", stroke: "var(--bg-1)", strokeWidth: 2 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export default DrawdownChart;