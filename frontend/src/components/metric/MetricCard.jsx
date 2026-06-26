/* MetricCard — top-row KPI cards with stronger typographic hierarchy */
function MetricCard({ title, value, sub, accent }) {
    const colors = {
        green:  { val: "var(--green)",  border: "rgba(16,185,129,0.35)"  },
        red:    { val: "var(--red)",    border: "rgba(244,63,94,0.35)"   },
        blue:   { val: "var(--cyan)",   border: "rgba(56,189,248,0.35)"  },
        amber:  { val: "var(--amber)",  border: "rgba(245,158,11,0.35)"  },
        purple: { val: "var(--purple)", border: "rgba(168,85,247,0.35)"  },
    };
    const c = colors[accent] ?? colors.blue;

    return (
        <div className="card fade-up" style={{
            padding: "16px 18px 16px 22px",
            position: "relative",
            overflow: "hidden",
        }}>
            {/* Left accent stripe */}
            <div style={{
                position: "absolute", top: 0, left: 0, bottom: 0,
                width: 3, background: c.border,
            }} />

            {/* Title — uppercase micro label, deliberately dim */}
            <p style={{
                fontSize: "0.72rem", fontWeight: 600, color: "var(--text-2)",
                letterSpacing: "0.09em", textTransform: "uppercase",
                marginBottom: 10,
                fontFamily: "var(--font-sans)",
            }}>{title}</p>

            {/* Value — the hero number, larger and bold */}
            <p className="t-num" style={{
                fontSize: "1.65rem", fontWeight: 700, letterSpacing: "-0.03em",
                lineHeight: 1, color: c.val,
            }}>{value}</p>

            {/* Sub — muted supporting context */}
            {sub && <p style={{
                fontSize: "0.75rem", color: "var(--text-2)",
                marginTop: 7, fontWeight: 500,
                fontFamily: "var(--font-sans)",
            }}>{sub}</p>}
        </div>
    );
}

export default MetricCard;