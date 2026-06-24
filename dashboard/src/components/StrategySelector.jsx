function StrategySelector({ strategy, setStrategy }) {
    const strategies = [
        { id: "SMA", label: "SMA", desc: "Simple Moving Average" },
        { id: "RSI", label: "RSI", desc: "Relative Strength Index" },
        { id: "MACD", label: "MACD", desc: "Moving Avg Convergence Divergence" },
    ];

    return (
        <div className="grid grid-cols-3 gap-2">
            {strategies.map(({ id, label, desc }) => (
                <button
                    key={id}
                    onClick={() => setStrategy(id)}
                    title={desc}
                    className={`py-2.5 px-3 rounded-xl text-xs font-mono font-semibold border transition-all duration-150 ${
                        strategy === id
                            ? "bg-[#38bdf8]/10 border-[#38bdf8]/40 text-[#38bdf8]"
                            : "bg-[#0d0f14] border-[#1e2433] text-[#4a5568] hover:border-[#2a3147] hover:text-[#718096]"
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}

export default StrategySelector;