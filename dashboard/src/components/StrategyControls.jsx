function StrategyControls({
    strategy,
    params,
    setParams
}) {
    if (strategy === "SMA") {
        return (
            <>
                <input
                    type="number"
                    value={params.shortPeriod}
                    onChange={(e) =>
                        setParams({
                            ...params,
                            shortPeriod: Number(e.target.value)
                        })
                    }
                />

                <input
                    type="number"
                    value={params.longPeriod}
                    onChange={(e) =>
                        setParams({
                            ...params,
                            longPeriod: Number(e.target.value)
                        })
                    }
                />
            </>
        );
    }

    if (strategy === "RSI") {
        return (
            <input
                type="number"
                value={params.period}
                onChange={(e) =>
                    setParams({
                        ...params,
                        period: Number(e.target.value)
                    })
                }
            />
        );
    }

    if (strategy === "MACD") {
        return (
            <>
                <input
                    type="number"
                    value={params.fastPeriod}
                    onChange={(e) =>
                        setParams({
                            ...params,
                            fastPeriod: Number(e.target.value)
                        })
                    }
                />

                <input
                    type="number"
                    value={params.slowPeriod}
                    onChange={(e) =>
                        setParams({
                            ...params,
                            slowPeriod: Number(e.target.value)
                        })
                    }
                />

                <input
                    type="number"
                    value={params.signalPeriod}
                    onChange={(e) =>
                        setParams({
                            ...params,
                            signalPeriod: Number(e.target.value)
                        })
                    }
                />
            </>
        );
    }

    return null;
}

export default StrategyControls;