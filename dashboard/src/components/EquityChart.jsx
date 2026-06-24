import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
    Area,
    AreaChart
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const val = payload[0].value;
        const isPositive = val >= 1;
        return (
            <div className="bg-[#12151c] border border-[#1e2433] rounded-xl px-4 py-3 shadow-2xl">
                <p className="text-[#4a5568] text-xs font-mono mb-1">Trade #{label + 1}</p>
                <p className={`text-base font-bold font-mono ${isPositive ? "text-[#10b981]" : "text-[#f43f5e]"}`}>
                    {val.toFixed(4)}
                </p>
            </div>
        );
    }
    return null;
};

function EquityChart({ equityCurve }) {
    const chartData = equityCurve.map((value, index) => ({ index, value }));

    const minValue = Math.min(...equityCurve);
    const maxValue = Math.max(...equityCurve);
    const padding = (maxValue - minValue) * 0.08 || 0.05;
    const isPositive = equityCurve[equityCurve.length - 1] >= equityCurve[0];
    const lineColor = isPositive ? "#10b981" : "#f43f5e";
    const gradientId = isPositive ? "equityGradientGreen" : "equityGradientRed";
    const gradientStart = isPositive ? "rgba(16,185,129,0.25)" : "rgba(244,63,94,0.25)";

    return (
        <div className="bg-[#12151c] border border-[#1e2433] rounded-2xl p-6 shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-[#e2e8f0] font-semibold text-base">Equity Curve</h2>
                    <p className="text-[#4a5568] text-xs font-mono mt-0.5">Portfolio value over time</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-[#4a5568] text-xs font-mono">Final</p>
                        <p className={`font-bold font-mono text-sm ${isPositive ? "text-[#10b981]" : "text-[#f43f5e]"}`}>
                            {maxValue > 0 ? equityCurve[equityCurve.length - 1].toFixed(4) : "—"}
                        </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-medium ${isPositive ? "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20" : "bg-[#f43f5e]/10 text-[#f43f5e] border border-[#f43f5e]/20"}`}>
                        {isPositive ? "▲" : "▼"} {Math.abs(((equityCurve[equityCurve.length - 1] - equityCurve[0]) / equityCurve[0]) * 100).toFixed(2)}%
                    </span>
                </div>
            </div>

            <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={lineColor} stopOpacity={0.25} />
                            <stop offset="95%" stopColor={lineColor} stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2433" vertical={false} />

                    <XAxis
                        dataKey="index"
                        stroke="#1e2433"
                        tick={{ fill: "#4a5568", fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}
                        tickLine={false}
                        axisLine={false}
                    />

                    <YAxis
                        domain={[minValue - padding, maxValue + padding]}
                        tickFormatter={(v) => v.toFixed(2)}
                        stroke="#1e2433"
                        tick={{ fill: "#4a5568", fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}
                        tickLine={false}
                        axisLine={false}
                        width={60}
                    />

                    <Tooltip content={<CustomTooltip />} />

                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={lineColor}
                        strokeWidth={2}
                        fill={`url(#${gradientId})`}
                        dot={false}
                        activeDot={{ r: 5, fill: lineColor, strokeWidth: 0 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export default EquityChart;