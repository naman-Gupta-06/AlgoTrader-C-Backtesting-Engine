import { useEffect, useState } from "react";
import { runBacktest } from "./services/api";

import MetricsBar    from "./components/MetricsBar";
import EquityChart   from "./components/EquityChart";
import StrategyPanel from "./components/StrategyPanel";
import TradeList     from "./components/TradeList";
import MarketStats   from "./components/MarketStats";
import DrawdownChart from "./components/DrawdownChart";

import "./index.css";

/* ─── Shared strategy pill selector ─── */
const STRAT_OPTIONS = [
    { id: "SMA",  label: "SMA",  sub: "Crossover"  },
    { id: "RSI",  label: "RSI",  sub: "Momentum"   },
    { id: "MACD", label: "MACD", sub: "Divergence"  },
];

const STRAT_DESC = {
    SMA:  "Buy/sell when a fast MA crosses a slow MA.",
    RSI:  "Trade overbought/oversold RSI levels.",
    MACD: "Trade MACD line crossovers of the signal line.",
};

function StrategyBar({ strategy, setStrategy }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            {/* Pill buttons */}
            <div style={{ display: "flex", gap: 8 }}>
                {STRAT_OPTIONS.map(o => {
                    const active = strategy === o.id;
                    return (
                        <button
                            key={o.id}
                            onClick={() => setStrategy(o.id)}
                            style={{
                                display: "flex", flexDirection: "column",
                                alignItems: "center", gap: 2,
                                padding: "9px 20px",
                                borderRadius: "var(--radius-sm)",
                                border: active
                                    ? "1px solid rgba(56,189,248,0.45)"
                                    : "1px solid var(--border-0)",
                                background: active
                                    ? "rgba(56,189,248,0.08)"
                                    : "var(--bg-1)",
                                color: active ? "var(--cyan)" : "var(--text-2)",
                                cursor: "pointer",
                                transition: "all 0.15s",
                                fontFamily: "var(--font-sans)",
                            }}
                        >
                            <span style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.02em" }}>
                                {o.label}
                            </span>
                            <span style={{ fontSize: "0.62rem", opacity: 0.55, fontWeight: 400 }}>
                                {o.sub}
                            </span>
                        </button>
                    );
                })}
            </div>
            {/* Active strategy description */}
            <p style={{
                fontSize: "0.8rem", color: "var(--text-2)",
                fontStyle: "italic", paddingLeft: 4,
            }}>
                {STRAT_DESC[strategy]}
            </p>
        </div>
    );
}

/* ─── Dashboard page ─── */
function DashboardPage({ data, strategy, setStrategy, params, setParams, loading, onRun }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "start" }}>
            {/* Left column */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24, minWidth: 0 }}>
                {/* Strategy row — left aligned horizontal */}
                <StrategyBar strategy={strategy} setStrategy={setStrategy} />

                {data && <MetricsBar metrics={data.metrics} />}

                {data ? (
                    <>
                        <EquityChart equityCurve={data.equityCurve} /> 
                        <DrawdownChart drawdownCurve={data.drawdownCurve} />
                    </>
                    ) : (
                        <div className="card" style={{ padding: 56, textAlign: "center" }}>
                            <p style={{ fontSize: 36, marginBottom: 16 }}>📈</p>
                            <p className="t-h2" style={{ marginBottom: 8 }}>No data yet</p>
                            <p className="t-small">Configure the parameters on the right and run a backtest.</p>
                        </div>
                    )
                }
            </div>

            {/* Right sidebar — parameters + stats */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20, position: "sticky", top: 80 }}>
                <StrategyPanel
                    strategy={strategy}
                    params={params}
                    setParams={setParams}
                    loading={loading}
                    onRun={onRun}
                />
                <MarketStats data={data} />
            </div>
        </div>
    );
}

function MarketsPage({ data }) {
    const stats = [
        { label: "Total Trades",   value: data ? String(data.trades?.length ?? 0) : "—",                              color: null },
        { label: "Net P&L",        value: data ? `${data.trades?.reduce((a,b)=>a+b,0)>=0?"+":""}${(data.trades?.reduce((a,b)=>a+b,0)??0).toFixed(4)}` : "—", color: data && (data.trades?.reduce((a,b)=>a+b,0)??0)>=0?"var(--green)":"var(--red)" },
        { label: "Final NAV",      value: data ? `$${(data.metrics?.finalValue??0).toLocaleString("en-US",{minimumFractionDigits:2})}` : "—", color: null },
        { label: "Sharpe Ratio",   value: data ? (data.metrics?.sharpeRatio??0).toFixed(2) : "—",                        color: data ? (data.metrics?.sharpeRatio>=1?"var(--green)":data.metrics?.sharpeRatio>=0?"var(--amber)":"var(--red)") : null },
        { label: "Win Rate",       value: data ? `${(data.metrics?.winRate??0).toFixed(1)}%` : "—",                      color: data ? (data.metrics?.winRate>=55?"var(--green)":data.metrics?.winRate>=45?"var(--amber)":"var(--red)") : null },
        { label: "Total Return",   value: data ? `${(data.metrics?.returnPct??0)>=0?"+":""}${(data.metrics?.returnPct??0).toFixed(2)}%` : "—", color: data && (data.metrics?.returnPct??0)>=0?"var(--green)":"var(--red)" },
    ];

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
                <h1 className="t-h1" style={{ marginBottom: 6 }}>Markets</h1>
                <p className="t-small">Live backtest market overview &amp; key metrics</p>
            </div>

            {/* 6 stats forced onto one row with equal columns */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14 }}>
                {stats.map(s => (
                    <div key={s.label} className="card" style={{ padding: "20px 18px" }}>
                        <p
                            className="t-num"
                            style={{
                                fontSize: "1.45rem", fontWeight: 700, letterSpacing: "-0.02em",
                                lineHeight: 1, color: s.color || "var(--text-0)",
                                marginBottom: 10,
                            }}
                        >{s.value}</p>
                        <p className="t-small" style={{ fontSize: "0.72rem" }}>{s.label}</p>
                    </div>
                ))}
            </div>

            {data && <EquityChart equityCurve={data.equityCurve} />}

            {!data && (
                <div className="card" style={{ padding: 48, textAlign: "center" }}>
                    <p style={{ fontSize: 32, marginBottom: 12 }}>🔍</p>
                    <p className="t-small">No market data — run a backtest on the Dashboard first.</p>
                </div>
            )}
        </div>
    );
}

function PortfolioPage({ data }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
                <h1 className="t-h1" style={{ marginBottom: 6 }}>Portfolio</h1>
                <p className="t-small">Trade-by-trade execution log from the backtest engine</p>
            </div>

            {data ? (
                <>
                    <MetricsBar metrics={data.metrics} />
                    <TradeList trades={data.trades} />
                </>
            ) : (
                <div className="card" style={{ padding: 56, textAlign: "center" }}>
                    <p style={{ fontSize: 36, marginBottom: 16 }}>📂</p>
                    <p className="t-h2" style={{ marginBottom: 8 }}>Empty Portfolio</p>
                    <p className="t-small">Run a backtest from the Dashboard to see your trade log here.</p>
                </div>
            )}
        </div>
    );
}

/* ─── Analytics page ─── */
function AnalyticsPage({ data, strategy, setStrategy, params, setParams, loading, onRun }) {
    const trades   = data?.trades ?? [];
    const winners  = trades.filter(p => p > 0);
    const losers   = trades.filter(p => p < 0);
    const avgWin   = winners.length ? winners.reduce((a,b)=>a+b,0)/winners.length : 0;
    const avgLoss  = losers.length  ? losers.reduce((a,b)=>a+b,0)/losers.length   : 0;
    const maxDD    = (() => {
        if (!data?.equityCurve?.length) return 0;
        let peak = data.equityCurve[0], dd = 0;
        for (const v of data.equityCurve) {
            if (v > peak) peak = v;
            dd = Math.min(dd, v - peak);
        }
        return dd;
    })();

    const analyticsStats = [
        { label: "Avg Win",      value: data ? `+${avgWin.toFixed(4)}`   : "—", color: "var(--green)" },
        { label: "Avg Loss",     value: data ? avgLoss.toFixed(4)         : "—", color: "var(--red)"   },
        { label: "Max Drawdown", value: data ? maxDD.toFixed(4)           : "—", color: "var(--red)"   },
        { label: "Win Count",    value: data ? String(winners.length)     : "—", color: "var(--green)" },
        { label: "Loss Count",   value: data ? String(losers.length)      : "—", color: "var(--red)"   },
        { label: "Total Trades", value: data ? String(trades.length)      : "—", color: null           },
    ];

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Page header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                <div>
                    <h1 className="t-h1" style={{ marginBottom: 6 }}>Analytics</h1>
                    <p className="t-small">Deep-dive into strategy performance metrics</p>
                </div>
                {/* Run button — top right, compact */}
                <button
                    onClick={onRun}
                    disabled={loading}
                    style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "10px 20px",
                        borderRadius: "var(--radius-md)",
                        border: "none",
                        background: loading
                            ? "var(--bg-3)"
                            : "linear-gradient(135deg, var(--cyan), var(--indigo))",
                        color: loading ? "var(--text-3)" : "#040608",
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.875rem", fontWeight: 700,
                        cursor: loading ? "not-allowed" : "pointer",
                        flexShrink: 0,
                        transition: "opacity 0.15s",
                    }}
                >
                    {loading ? (
                        <><div className="spin" style={{ width:14, height:14, border:"2px solid rgba(0,0,0,0.25)", borderTopColor:"rgba(0,0,0,0.6)", borderRadius:"50%" }} /> Running…</>
                    ) : (
                        <><svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z" /></svg> Re-run Backtest</>
                    )}
                </button>
            </div>

            {/* Strategy bar — left aligned */}
            <StrategyBar strategy={strategy} setStrategy={setStrategy} />

            {/* Analytics stat cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 16 }}>
                {analyticsStats.map(s => (
                    <div key={s.label} className="card" style={{ padding: "22px 24px", position: "relative", overflow: "hidden" }}>
                        <div style={{
                            position: "absolute", top: 0, left: 0, bottom: 0,
                            width: 3, background: s.color ? s.color.replace(")", ", 0.35)").replace("var(", "rgba(") : "rgba(56,189,248,0.35)",
                        }} />
                        <p style={{
                            fontSize: "0.65rem", fontWeight: 600, color: "var(--text-3)",
                            letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12,
                        }}>{s.label}</p>
                        <p className="t-num" style={{
                            fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.02em",
                            color: s.color || "var(--text-0)",
                        }}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Trade log */}
            {data && <TradeList trades={data.trades} />}

            {!data && (
                <div className="card" style={{ padding: 48, textAlign: "center" }}>
                    <p style={{ fontSize: 32, marginBottom: 12 }}>🧮</p>
                    <p className="t-small">Run a backtest from the Dashboard to populate analytics.</p>
                </div>
            )}
        </div>
    );
}

/* ─── Loading / Error ─── */
function LoadingScreen() {
    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-0)" }}>
            <div style={{ textAlign: "center" }}>
                <div style={{
                    width: 56, height: 56, borderRadius: 16, margin: "0 auto 20px",
                    background: "linear-gradient(135deg, var(--cyan), var(--indigo))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#040608", fontWeight: 700, fontSize: 16,
                    boxShadow: "0 0 32px rgba(56,189,248,0.25)",
                }}>AT</div>
                <div style={{
                    width: 36, height: 36, borderRadius: "50%", margin: "0 auto 16px",
                    border: "2px solid var(--border-0)",
                    borderTopColor: "var(--cyan)",
                    animation: "spin 0.9s linear infinite",
                }} />
                <p className="t-micro" style={{ opacity: 0.5 }}>Running backtest…</p>
            </div>
        </div>
    );
}

function ErrorScreen({ error, onRetry }) {
    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-0)" }}>
            <div className="card" style={{
                maxWidth: 420, width: "100%", padding: 40, textAlign: "center",
                borderColor: "rgba(244,63,94,0.25)",
                boxShadow: "0 0 48px rgba(244,63,94,0.08)",
            }}>
                <p style={{ fontSize: 40, marginBottom: 16 }}>⚠️</p>
                <h2 className="t-h2" style={{ marginBottom: 8 }}>Backend Unreachable</h2>
                <p className="t-small" style={{ marginBottom: 28, lineHeight: 1.7 }}>{error}</p>
                <button
                    onClick={onRetry}
                    style={{
                        padding: "11px 28px", borderRadius: "var(--radius-md)",
                        border: "1px solid rgba(244,63,94,0.3)",
                        background: "rgba(244,63,94,0.08)",
                        color: "var(--red)", fontFamily: "var(--font-mono)",
                        fontSize: "0.8125rem", cursor: "pointer",
                        transition: "background 0.15s",
                    }}
                    onMouseEnter={e => e.target.style.background = "rgba(244,63,94,0.15)"}
                    onMouseLeave={e => e.target.style.background = "rgba(244,63,94,0.08)"}
                >
                    Retry Connection
                </button>
            </div>
        </div>
    );
}

/* ─── Main App ─── */
const PAGES = ["Dashboard", "Markets", "Portfolio", "Analytics"];

export default function App() {
    const [data,      setData]      = useState(null);
    const [strategy,  setStrategy]  = useState("SMA");
    const [loading,   setLoading]   = useState(false);
    const [error,     setError]     = useState(null);
    const [activePage,setActivePage]= useState("Dashboard");
    const [params,    setParams]    = useState({
        shortPeriod: 5, longPeriod: 20,
        period: 14,
        fastPeriod: 12, slowPeriod: 26, signalPeriod: 9,
    });

    async function handleRun() {
        setLoading(true);
        setError(null);
        try {
            const result = await runBacktest(strategy, params);
            console.log(result.trades);
            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        setLoading(true);
        runBacktest("SMA", { shortPeriod: 5, longPeriod: 20, period: 14, fastPeriod: 12, slowPeriod: 26, signalPeriod: 9 })
            .then(r => { setData(r); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (!data && loading) return <LoadingScreen />;
    if (error && !data)   return <ErrorScreen error={error} onRetry={handleRun} />;

    const pageProps = { data, strategy, setStrategy, params, setParams, loading, onRun: handleRun };

    return (
        <div style={{ minHeight: "100vh", background: "var(--bg-0)" }}>
            {/* ── Navbar ── */}
            <header style={{
                position: "sticky", top: 0, zIndex: 50,
                background: "rgba(9,11,15,0.9)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderBottom: "1px solid var(--border-0)",
            }}>
                <div style={{
                    maxWidth: 1400, margin: "0 auto",
                    padding: "0 28px",
                    height: 64,
                    display: "flex", alignItems: "center",
                    gap: 0,
                    overflow: "hidden",
                }}>
                    {/* Logo — fixed width so nav always has room */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0, marginRight: 40 }}>
                        <div style={{
                            width: 30, height: 30, borderRadius: 8,
                            background: "linear-gradient(135deg, var(--cyan), var(--indigo))",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: "#040608", fontWeight: 800, fontSize: 13, flexShrink: 0,
                        }}>◎</div>
                        <span style={{
                            color: "var(--text-0)", fontWeight: 800,
                            fontSize: "0.875rem", letterSpacing: "0.08em",
                            fontFamily: "var(--font-sans)",
                            flexShrink: 0,
                        }}>ALGOTRADER</span>
                    </div>

                    {/* Nav — all 4 on one line, no wrapping */}
                    <nav style={{
                        display: "flex", gap: 28, flex: 1,
                        overflow: "hidden",
                    }}>
                        {PAGES.map(p => (
                            <button
                                key={p}
                                onClick={() => setActivePage(p)}
                                className={`nav-item ${activePage === p ? "active" : ""}`}
                            >
                                {p}
                            </button>
                        ))}
                    </nav>

                    {/* Right controls */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0, marginLeft: 24 }}>
                        <span className="badge badge-green" style={{ flexShrink: 0 }}>
                            <span className="pulse" style={{
                                width: 6, height: 6, borderRadius: "50%",
                                background: "var(--green)", display: "inline-block",
                            }} />
                            Live
                        </span>
                        <button style={{
                            width: 34, height: 34, borderRadius: "var(--radius-sm)",
                            border: "1px solid var(--border-0)", background: "var(--bg-2)",
                            color: "var(--text-2)", cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            flexShrink: 0,
                        }}>
                            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Error banner (non-fatal) ── */}
            {error && data && (
                <div style={{
                    background: "rgba(244,63,94,0.07)", borderBottom: "1px solid rgba(244,63,94,0.18)",
                    padding: "9px 28px", textAlign: "center",
                    color: "var(--red)", fontSize: "0.8rem",
                    fontFamily: "var(--font-sans)", fontWeight: 500,
                }}>
                    ⚠&nbsp; {error} — showing last results
                </div>
            )}

            {/* ── Page content ── */}
            <main className="page-content">
                {activePage === "Dashboard"  && <DashboardPage  {...pageProps} />}
                {activePage === "Markets"    && <MarketsPage    {...pageProps} />}
                {activePage === "Portfolio"  && <PortfolioPage  {...pageProps} />}
                {activePage === "Analytics"  && <AnalyticsPage  {...pageProps} />}
            </main>
        </div>
    );
}