function ParamInput({ label, hint, value, onChange }) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
                <label className="text-[#4a5568] text-[10px] font-mono uppercase tracking-widest">{label}</label>
                {hint && <span className="text-[#2a3147] text-[10px] font-mono">{hint}</span>}
            </div>
            <input
                type="number"
                value={value}
                onChange={onChange}
                className="w-full bg-[#0d0f14] border border-[#1e2433] hover:border-[#2a3147] focus:border-[#38bdf8]/40 focus:outline-none rounded-xl px-3 py-2.5 text-[#e2e8f0] text-sm font-mono transition-colors duration-150"
            />
        </div>
    );
}

function StrategyControls({ strategy, params, setParams }) {
    if (strategy === "SMA") {
        return (
            <div className="space-y-3">
                <ParamInput
                    label="Short Period"
                    hint="Fast MA window"
                    value={params.shortPeriod}
                    onChange={(e) => setParams({ ...params, shortPeriod: Number(e.target.value) })}
                />
                <ParamInput
                    label="Long Period"
                    hint="Slow MA window"
                    value={params.longPeriod}
                    onChange={(e) => setParams({ ...params, longPeriod: Number(e.target.value) })}
                />
            </div>
        );
    }

    if (strategy === "RSI") {
        return (
            <div className="space-y-3">
                <ParamInput
                    label="Period"
                    hint="Look-back window"
                    value={params.period}
                    onChange={(e) => setParams({ ...params, period: Number(e.target.value) })}
                />
            </div>
        );
    }

    if (strategy === "MACD") {
        return (
            <div className="space-y-3">
                <ParamInput
                    label="Fast Period"
                    hint="Short EMA"
                    value={params.fastPeriod}
                    onChange={(e) => setParams({ ...params, fastPeriod: Number(e.target.value) })}
                />
                <ParamInput
                    label="Slow Period"
                    hint="Long EMA"
                    value={params.slowPeriod}
                    onChange={(e) => setParams({ ...params, slowPeriod: Number(e.target.value) })}
                />
                <ParamInput
                    label="Signal Period"
                    hint="Smoothing"
                    value={params.signalPeriod}
                    onChange={(e) => setParams({ ...params, signalPeriod: Number(e.target.value) })}
                />
            </div>
        );
    }

    return null;
}

export default StrategyControls;