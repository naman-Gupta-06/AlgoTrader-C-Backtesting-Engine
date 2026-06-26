function StrategySelector({ strategy, setStrategy }) {
    const opts = [
        { id: "SMA",  label: "SMA",  sub: "Crossover" },
        { id: "RSI",  label: "RSI",  sub: "Momentum"  },
        { id: "MACD", label: "MACD", sub: "Divergence" },
    ];
    return (
        <div style={{ display: "flex", gap: 8 }}>
            {opts.map(o => (
                <button
                    key={o.id}
                    onClick={() => setStrategy(o.id)}
                    className={`chip ${strategy === o.id ? "active" : ""}`}
                >
                    <span>{o.label}</span>
                    <span className="chip-sub">{o.sub}</span>
                </button>
            ))}
        </div>
    );
}

export default StrategySelector;