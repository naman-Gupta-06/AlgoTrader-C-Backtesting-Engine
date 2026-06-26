/* Custom stepper input — no ugly white browser spinners */
function NumberInput({ value, onChange }) {
    const step = v => onChange({ target: { value: v } });
    return (
        <div style={{
            display: "flex",
            alignItems: "stretch",
            border: "1px solid var(--border-0)",
            borderRadius: "var(--radius-sm)",
            background: "var(--bg-0)",
            overflow: "hidden",
            transition: "border-color 0.15s, box-shadow 0.15s",
        }}
            onFocusCapture={e => e.currentTarget.style.borderColor = "rgba(56,189,248,0.5)"}
            onBlurCapture={e => e.currentTarget.style.borderColor = "var(--border-0)"}
        >
            {/* Number field — hide native spinners via inline style */}
            <input
                type="number"
                value={value}
                onChange={onChange}
                style={{
                    flex: 1,
                    padding: "7px 12px",
                    border: "none",
                    background: "transparent",
                    color: "var(--text-0)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    fontWeight: 500,
                    outline: "none",
                    /* Hide spinners */
                    MozAppearance: "textfield",
                    WebkitAppearance: "none",
                    appearance: "textfield",
                }}
            />
            {/* Custom stepper buttons */}
            <div style={{
                display: "flex",
                flexDirection: "column",
                borderLeft: "1px solid var(--border-0)",
                flexShrink: 0,
            }}>
                <button
                    type="button"
                    onClick={() => step(Number(value) + 1)}
                    style={{
                        flex: 1,
                        padding: "0 10px",
                        background: "none",
                        border: "none",
                        borderBottom: "1px solid var(--border-0)",
                        color: "var(--text-3)",
                        cursor: "pointer",
                        fontSize: 9,
                        lineHeight: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background 0.12s, color 0.12s",
                        minWidth: 32,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-2)"; e.currentTarget.style.color = "var(--text-0)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--text-3)"; }}
                >▲</button>
                <button
                    type="button"
                    onClick={() => step(Number(value) - 1)}
                    style={{
                        flex: 1,
                        padding: "0 10px",
                        background: "none",
                        border: "none",
                        color: "var(--text-3)",
                        cursor: "pointer",
                        fontSize: 9,
                        lineHeight: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background 0.12s, color 0.12s",
                        minWidth: 32,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-2)"; e.currentTarget.style.color = "var(--text-0)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--text-3)"; }}
                >▼</button>
            </div>
        </div>
    );
}

function LabelledInput({ label, hint, value, onChange }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label style={{
                    fontSize: "0.72rem", fontWeight: 600, color: "var(--text-2)",
                    letterSpacing: "0.07em", textTransform: "uppercase",
                }}>{label}</label>
                {hint && <span style={{
                    fontSize: "0.72rem", color: "var(--text-2)", opacity: 0.75, fontWeight: 500,
                }}>{hint}</span>}
            </div>
            <NumberInput value={value} onChange={onChange} />
        </div>
    );
}

function StrategyControls({ strategy, params, setParams }) {
    if (strategy === "SMA") return (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <LabelledInput label="Short Period" hint="Fast MA" value={params.shortPeriod}
                onChange={e => setParams({ ...params, shortPeriod: Number(e.target.value) })} />
            <LabelledInput label="Long Period" hint="Slow MA" value={params.longPeriod}
                onChange={e => setParams({ ...params, longPeriod: Number(e.target.value) })} />
        </div>
    );
    if (strategy === "RSI") return (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <LabelledInput label="Period" hint="Look-back" value={params.period}
                onChange={e => setParams({ ...params, period: Number(e.target.value) })} />
        </div>
    );
    if (strategy === "MACD") return (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <LabelledInput label="Fast Period" hint="Short EMA" value={params.fastPeriod}
                onChange={e => setParams({ ...params, fastPeriod: Number(e.target.value) })} />
            <LabelledInput label="Slow Period" hint="Long EMA" value={params.slowPeriod}
                onChange={e => setParams({ ...params, slowPeriod: Number(e.target.value) })} />
            <LabelledInput label="Signal Period" hint="Smoothing" value={params.signalPeriod}
                onChange={e => setParams({ ...params, signalPeriod: Number(e.target.value) })} />
        </div>
    );
    return null;
}

export default StrategyControls;