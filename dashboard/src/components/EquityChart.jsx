import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function EquityChart({ equityCurve }) {
    const chartData = equityCurve.map((value, index) => ({
        index,
        value
    }));

    const minValue = Math.min(...equityCurve);
    const maxValue = Math.max(...equityCurve);

    return (
        <div
            style={{
                marginTop: "30px",
                border: "1px solid #444",
                borderRadius: "8px",
                padding: "20px"
            }}
        >
            <h2>Equity Curve</h2>

            <ResponsiveContainer
                width="100%"
                height={400}
            >
                <LineChart data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="index" />

                    <YAxis
                        domain={[minValue - 0.05, maxValue + 0.05]}
                        tickFormatter={(value) => value.toFixed(2)}
                    />

                    <Tooltip
                        formatter={(value) => Number(value).toFixed(2)}
                    />

                    <Line
                        type="linear"
                        dataKey="value"
                        dot={true}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default EquityChart;