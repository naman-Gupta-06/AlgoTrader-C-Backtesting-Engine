import { useEffect, useState } from "react";
import { runBacktest } from "./services/api";

import MetricsBar from "./components/MetricsBar";
import EquityChart from "./components/EquityChart";
import StrategyPanel from "./components/StrategyPanel";
import TradeList from "./components/TradeList";

import "./index.css";

function App() {
    const [data, setData] = useState(null);
    const [strategy, setStrategy] = useState("SMA");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [params, setParams] = useState({
        shortPeriod: 5,
        longPeriod: 20,
        period: 14,
        fastPeriod: 12,
        slowPeriod: 26,
        signalPeriod: 9
    });

    async function handleRun() {
        setLoading(true);
        setError(null);
        try {
            const result = await runBacktest(strategy, params);
            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        setLoading(true);
        runBacktest("SMA", {
            shortPeriod: 5,
            longPeriod: 20,
            period: 14,
            fastPeriod: 12,
            slowPeriod: 26,
            signalPeriod: 9
        })
        .then(result => { setData(result); setLoading(false); })
        .catch(err => { setError(err.message); setLoading(false); });
    }, []);

    if (!data && loading) {
        return (
            <div className="min-h-screen bg-[#0d0f14] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="relative w-12 h-12">
                        <div className="absolute inset-0 rounded-full border-2 border-[#1e2433]" />
                        <div className="absolute inset-0 rounded-full border-2 border-t-[#38bdf8] animate-spin" />
                    </div>
                    <p className="text-[#4a5568] text-sm font-mono tracking-widest uppercase">
                        Running backtest…
                    </p>
                </div>
            </div>
        );
    }

    if (error && !data) {
        return (
            <div className="min-h-screen bg-[#0d0f14] flex items-center justify-center">
                <div className="bg-[#12151c] border border-[#f43f5e]/30 rounded-2xl p-8 max-w-md text-center">
                    <div className="text-[#f43f5e] text-4xl mb-4">⚠</div>
                    <h2 className="text-[#e2e8f0] font-semibold text-lg mb-2">Backend Unreachable</h2>
                    <p className="text-[#4a5568] text-sm font-mono">{error}</p>
                    <button
                        onClick={handleRun}
                        className="mt-6 px-6 py-2 bg-[#38bdf8]/10 border border-[#38bdf8]/30 text-[#38bdf8] rounded-lg text-sm font-medium hover:bg-[#38bdf8]/20 transition-all"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0d0f14] font-[Inter,system-ui,sans-serif]">
            {/* Top Navbar */}
            <header className="sticky top-0 z-50 border-b border-[#1e2433] bg-[#0d0f14]/80 backdrop-blur-md">
                <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#38bdf8] to-[#818cf8] flex items-center justify-center text-white font-bold text-sm">
                            AT
                        </div>
                        <div>
                            <span className="text-[#e2e8f0] font-semibold text-sm">AlgoTrader</span>
                            <span className="ml-2 text-[#2a3147] text-xs">|</span>
                            <span className="ml-2 text-[#4a5568] text-xs font-mono">Backtesting Engine</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-xs font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                            C++ Engine Live
                        </span>
                    </div>
                </div>
            </header>

            <main className="max-w-screen-xl mx-auto px-6 py-6 space-y-6">
                {/* Page heading */}
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-[#f7fafc] tracking-tight">
                            Strategy Backtester
                        </h1>
                        <p className="text-[#4a5568] text-sm mt-0.5 font-mono">
                            Event-driven simulation · {strategy} strategy active
                        </p>
                    </div>
                    {data && (
                        <span className="text-[#4a5568] text-xs font-mono">
                            {data.tradePnLs?.length ?? 0} trades executed
                        </span>
                    )}
                </div>

                {/* Metrics row */}
                {data && <MetricsBar metrics={data.metrics} />}

                {/* Main content grid */}
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
                    {/* Left column: chart + trades */}
                    <div className="space-y-6">
                        {data && <EquityChart equityCurve={data.equityCurve} />}
                        {data && <TradeList tradePnLs={data.tradePnLs} />}
                    </div>

                    {/* Right column: strategy controls */}
                    <div>
                        <StrategyPanel
                            strategy={strategy}
                            setStrategy={setStrategy}
                            params={params}
                            setParams={setParams}
                            loading={loading}
                            onRun={handleRun}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;