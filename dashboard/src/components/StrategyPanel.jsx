import StrategySelector from "./StrategySelector";
import StrategyControls from "./StrategyControls";

const strategyDescriptions = {
    SMA: "Generates buy/sell signals when a fast moving average crosses a slow moving average.",
    RSI: "Uses overbought/oversold levels of the Relative Strength Index to trigger entries and exits.",
    MACD: "Trades based on the convergence and divergence between fast and slow exponential moving averages.",
};

function StrategyPanel({ strategy, setStrategy, params, setParams, loading, onRun }) {
    return (
        <div className="bg-[#12151c] border border-[#1e2433] rounded-2xl p-6 shadow-xl space-y-6 sticky top-[65px]">
            {/* Header */}
            <div>
                <h2 className="text-[#e2e8f0] font-semibold text-base">Strategy Controls</h2>
                <p className="text-[#4a5568] text-xs font-mono mt-0.5">Configure and run your backtest</p>
            </div>

            {/* Strategy selector */}
            <div className="space-y-2">
                <p className="text-[#4a5568] text-[10px] font-mono uppercase tracking-widest">Strategy</p>
                <StrategySelector strategy={strategy} setStrategy={setStrategy} />
                <p className="text-[#2a3147] text-[11px] font-mono leading-relaxed pt-1">
                    {strategyDescriptions[strategy]}
                </p>
            </div>

            {/* Divider */}
            <div className="border-t border-[#1e2433]" />

            {/* Parameters */}
            <div className="space-y-3">
                <p className="text-[#4a5568] text-[10px] font-mono uppercase tracking-widest">Parameters</p>
                <StrategyControls strategy={strategy} params={params} setParams={setParams} />
            </div>

            {/* Divider */}
            <div className="border-t border-[#1e2433]" />

            {/* Run button */}
            <button
                onClick={onRun}
                disabled={loading}
                className={`w-full py-3 rounded-xl font-mono font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                    loading
                        ? "bg-[#1e2433] text-[#4a5568] cursor-not-allowed"
                        : "bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-[#0d0f14] hover:opacity-90 hover:shadow-lg hover:shadow-[#38bdf8]/20 active:scale-[0.98]"
                }`}
            >
                {loading ? (
                    <>
                        <div className="w-4 h-4 border-2 border-[#4a5568] border-t-[#718096] rounded-full animate-spin" />
                        Running…
                    </>
                ) : (
                    <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l14 9-14 9V3z" />
                        </svg>
                        Run Backtest
                    </>
                )}
            </button>

            {/* Footer note */}
            <p className="text-[#2a3147] text-[10px] font-mono text-center">
                Powered by C++ event-driven engine · port 8080
            </p>
        </div>
    );
}

export default StrategyPanel;