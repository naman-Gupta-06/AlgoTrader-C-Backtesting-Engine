function TradeList({ tradePnLs }) {
    if (!tradePnLs || tradePnLs.length === 0) {
        return (
            <div className="bg-[#12151c] border border-[#1e2433] rounded-2xl p-6">
                <p className="text-[#4a5568] text-sm font-mono text-center">No trades executed</p>
            </div>
        );
    }

    const winners = tradePnLs.filter(p => p > 0).length;
    const losers = tradePnLs.filter(p => p < 0).length;
    const totalPnL = tradePnLs.reduce((a, b) => a + b, 0);
    const bestTrade = Math.max(...tradePnLs);
    const worstTrade = Math.min(...tradePnLs);

    return (
        <div className="bg-[#12151c] border border-[#1e2433] rounded-2xl p-6 shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h2 className="text-[#e2e8f0] font-semibold text-base">Trade Log</h2>
                    <p className="text-[#4a5568] text-xs font-mono mt-0.5">{tradePnLs.length} trades total</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[#10b981] text-xs font-mono">
                        <span className="w-2 h-2 rounded-full bg-[#10b981]" /> {winners}W
                    </span>
                    <span className="flex items-center gap-1 text-[#f43f5e] text-xs font-mono">
                        <span className="w-2 h-2 rounded-full bg-[#f43f5e]" /> {losers}L
                    </span>
                </div>
            </div>

            {/* Summary strip */}
            <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="bg-[#0d0f14] rounded-xl px-4 py-3 border border-[#1e2433]">
                    <p className="text-[#4a5568] text-[10px] font-mono uppercase tracking-widest mb-1">Net P&L</p>
                    <p className={`font-bold font-mono text-sm ${totalPnL >= 0 ? "text-[#10b981]" : "text-[#f43f5e]"}`}>
                        {totalPnL >= 0 ? "+" : ""}{totalPnL.toFixed(4)}
                    </p>
                </div>
                <div className="bg-[#0d0f14] rounded-xl px-4 py-3 border border-[#1e2433]">
                    <p className="text-[#4a5568] text-[10px] font-mono uppercase tracking-widest mb-1">Best Trade</p>
                    <p className="font-bold font-mono text-sm text-[#10b981]">+{bestTrade.toFixed(4)}</p>
                </div>
                <div className="bg-[#0d0f14] rounded-xl px-4 py-3 border border-[#1e2433]">
                    <p className="text-[#4a5568] text-[10px] font-mono uppercase tracking-widest mb-1">Worst Trade</p>
                    <p className="font-bold font-mono text-sm text-[#f43f5e]">{worstTrade.toFixed(4)}</p>
                </div>
            </div>

            {/* Trade rows */}
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                {tradePnLs.map((pnl, index) => {
                    const isWin = pnl > 0;
                    const barWidth = Math.min(Math.abs(pnl) / Math.max(Math.abs(bestTrade), Math.abs(worstTrade)) * 100, 100);

                    return (
                        <div
                            key={index}
                            className="group flex items-center gap-3 bg-[#0d0f14] hover:bg-[#181c26] border border-[#1e2433] hover:border-[#2a3147] rounded-xl px-4 py-2.5 transition-all duration-150"
                        >
                            <span className="text-[#2a3147] text-[10px] font-mono w-8 shrink-0">#{index + 1}</span>

                            {/* Mini bar chart */}
                            <div className="flex-1 h-1.5 bg-[#1e2433] rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-300 ${isWin ? "bg-[#10b981]" : "bg-[#f43f5e]"}`}
                                    style={{ width: `${barWidth}%` }}
                                />
                            </div>

                            <span className={`font-mono text-xs font-semibold w-20 text-right ${isWin ? "text-[#10b981]" : "text-[#f43f5e]"}`}>
                                {isWin ? "+" : ""}{pnl.toFixed(4)}
                            </span>

                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${isWin ? "bg-[#10b981]/10 text-[#10b981]" : "bg-[#f43f5e]/10 text-[#f43f5e]"}`}>
                                {isWin ? "WIN" : "LOSS"}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default TradeList;