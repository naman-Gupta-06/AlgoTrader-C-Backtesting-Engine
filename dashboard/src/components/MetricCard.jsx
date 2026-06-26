/* MetricCard — top-row KPI cards */
function MetricCard({ title, value, sub, accent }) {
    const colors = {
        green:  { val: "var(--green)",  border: "rgba(16,185,129,0.3)"  },
        red:    { val: "var(--red)",    border: "rgba(244,63,94,0.3)"   },
        blue:   { val: "var(--cyan)",   border: "rgba(56,189,248,0.3)"  },
        amber:  { val: "var(--amber)",  border: "rgba(245,158,11,0.3)"  },
        purple: { val: "var(--purple)", border: "rgba(168,85,247,0.3)"  },
    };
    const c = colors[accent] ?? colors.blue;

    return (
        <div className="card fade-up" style={{
            padding: "22px 24px",
            position: "relative",
            overflow: "hidden",
        }}>
            {/* Left accent stripe */}
            <div style={{
                position: "absolute", top: 0, left: 0, bottom: 0,
                width: 3, background: c.border,
            }} />
            {/* Title — sans font, small caps style */}
            <p style={{
                fontSize: "0.68rem", fontWeight: 600, color: "var(--text-3)",
                letterSpacing: "0.08em", textTransform: "uppercase",
                marginBottom: 14,
            }}>{title}</p>
            {/* Value — mono for numbers */}
            <p className="t-num" style={{
                fontSize: "1.55rem", fontWeight: 700, letterSpacing: "-0.02em",
                lineHeight: 1, color: c.val,
            }}>{value}</p>
            {/* Sub — regular sans */}
            {sub && <p style={{
                fontSize: "0.78rem", color: "var(--text-2)",
                marginTop: 10, fontWeight: 500,
            }}>{sub}</p>}
        </div>
    );
}

export default MetricCard;