import { useEffect, useState } from "react";
import { runBacktest } from "./services/api";

import MetricCard      from "./components/metric/MetricCard";
import EquityChart     from "./components/charts/EquityChart";
import DrawdownChart   from "./components/charts/DrawdownChart";
import StrategyPanel   from "./components/strategy/StrategyPanel";
import BacktestSummary from "./components/pages/BacktestSummary";
import TradeList       from "./components/pages/TradeList";
import PortfolioStats  from "./components/metric/PortfolioStats";
import MarketsPanel    from "./components/pages/MarketsPanel";
import AnalyticsPanel  from "./components/pages/AnalyticsPanel";

import "./index.css";

const PAGES = ["Dashboard", "Portfolio", "Markets", "Analytics"];

/* ─── Strategy pill bar ─── */
const STRAT_OPTIONS = [
    { id: "SMA",  label: "SMA",  sub: "Crossover" },
    { id: "RSI",  label: "RSI",  sub: "Momentum"  },
    { id: "MACD", label: "MACD", sub: "Divergence" },
];

function StrategyBar({ strategy, setStrategy }) {
    return (
        <div style={{ display: "flex", gap: 8 }}>
            {STRAT_OPTIONS.map(o => {
                const active = strategy === o.id;
                return (
                    <button key={o.id} onClick={() => setStrategy(o.id)} style={{
                        display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                        padding: "8px 18px",
                        borderRadius: "var(--radius-sm)",
                        border: active ? "1px solid rgba(56,189,248,0.45)" : "1px solid var(--border-0)",
                        background: active ? "rgba(56,189,248,0.08)" : "var(--bg-1)",
                        color: active ? "var(--cyan)" : "var(--text-2)",
                        cursor: "pointer", transition: "all 0.15s",
                        fontFamily: "var(--font-sans)",
                    }}>
                        <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>{o.label}</span>
                        <span style={{ fontSize: "0.68rem", opacity: 0.75 }}>{o.sub}</span>
                    </button>
                );
            })}
        </div>
    );
}

/* ══════════════════════════════════════════
   DASHBOARD — executive summary only
══════════════════════════════════════════ */
function DashboardPage({ data, strategy, setStrategy, params, setParams, loading, onRun }) {
    const m = data?.metrics;
    const isZeroReturn = m ? Number(m.returnPct.toFixed(2)) === 0 : false;
    const sharpe = m ? (Math.abs(m.sharpeRatio) < 0.00005 ? 0 : m.sharpeRatio) : null;

    return (
        <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: 20, alignItems: "start" }}>

            {/* ── LEFT: selector + KPIs + charts ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                {/* Strategy selector row */}
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <StrategyBar strategy={strategy} setStrategy={setStrategy} />
                    {data && (
                        <p style={{ fontSize: "0.78rem", color: "var(--text-2)", fontStyle: "italic" }}>
                            Last run: <span style={{ color: "var(--text-2)" }}>{data.strategyInfo?.strategyName ?? strategy}</span>
                        </p>
                    )}
                </div>

                
                {/* 4 KPI cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                    <MetricCard title="Final Value"   value={m ? `$${m.finalValue.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}` : "—"} sub="Portfolio NAV"    accent="blue" />
                    <MetricCard title="Total Return"  value={m ? `${isZeroReturn ? "" : m.returnPct > 0 ? "+" : ""}${isZeroReturn ? "0.00" : m.returnPct.toFixed(2)}%` : "—"} sub={m ? (isZeroReturn ? "Breakeven" : m.returnPct > 0 ? "Profitable" : "Loss run") : "—"} accent={m ? (isZeroReturn ? "blue" : m.returnPct > 0 ? "green" : "red") : "blue"} />
                    <MetricCard title="Sharpe Ratio"  value={sharpe !== null ? sharpe.toFixed(2) : "—"} sub="Risk-adjusted" accent={sharpe === null ? "amber" : sharpe >= 1 ? "green" : sharpe >= 0 ? "amber" : "red"} />
                    <MetricCard title="Win Rate"      value={m ? `${m.winRate.toFixed(1)}%` : "—"} sub="Winning trades" accent={m?(m.winRate>=55?"green":m.winRate>=45?"amber":"red"):"red"} />
                </div>

                {/* Equity curve */}
                {data ? <EquityChart equityCurve={data.equityCurve} /> : (
                    <div className="card" style={{ padding: "52px 40px", textAlign: "center" }}>
                        <p style={{ fontSize: 36, marginBottom: 14 }}>📈</p>
                        <p className="t-h2" style={{ marginBottom: 6 }}>No data yet</p>
                        <p className="t-small">Configure parameters on the right and run a backtest.</p>
                    </div>
                )}

                {/* Drawdown */}
                {data ? <DrawdownChart drawdownCurve={data.drawdownCurve} /> : (
                    <div className="card" style={{ padding: 32, textAlign: "center" }}>
                        <p className="t-small">No drawdown data yet.</p>
                    </div>
                )}
            </div>

            {/* ── RIGHT sidebar ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <StrategyPanel strategy={strategy} params={params} setParams={setParams} loading={loading} onRun={onRun} />
                {data?.strategyInfo && data?.backtestInfo ? (
                    <BacktestSummary data={data} strategyInfo={data.strategyInfo} backtestInfo={data.backtestInfo} />
                ) : (
                    <div className="card" style={{ padding: 20, textAlign: "center" }}>
                        <p className="t-small" style={{ fontSize: "0.72rem" }}>Run a backtest to see the summary.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════
   PORTFOLIO — execution journal
══════════════════════════════════════════ */
function PortfolioPage({ data }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
                <h1 className="t-h1" style={{ marginBottom: 4 }}>Portfolio</h1>
                <p className="t-small">Complete execution journal — every trade, entry, exit, and outcome.</p>
            </div>

            {data ? (
                <>
                    <PortfolioStats data={data} />
                    <TradeList trades={data.trades} />
                </>
            ) : (
                <div className="card" style={{ padding: 64, textAlign: "center" }}>
                    <p style={{ fontSize: 36, marginBottom: 16 }}>📂</p>
                    <p className="t-h2" style={{ marginBottom: 8 }}>No trades yet</p>
                    <p className="t-small">Run a backtest from the Dashboard to populate the execution journal.</p>
                </div>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════
   MARKETS — asset context
══════════════════════════════════════════ */
function MarketsPage({ data }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
                <h1 className="t-h1" style={{ marginBottom: 4 }}>Markets</h1>
                <p className="t-medium" style={{whiteSpace:10}}>Asset context — price behaviour and dataset overview from the backtest run.</p>
            </div>
            <MarketsPanel data={data} />
        </div>
    );
}

/* ══════════════════════════════════════════
   ANALYTICS — deep quantitative analysis
══════════════════════════════════════════ */
function AnalyticsPage({ data, strategy, setStrategy, params, setParams, loading, onRun }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                <div>
                    <h1 className="t-h1" style={{ marginBottom: 4 }}>Analytics</h1>
                    <p className="t-small">Deep quantitative analysis — distributions, risk metrics, and performance attribution.</p>
                </div>
                <button onClick={onRun} disabled={loading} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "9px 18px", borderRadius: "var(--radius-md)", border: "none",
                    background: loading ? "var(--bg-3)" : "linear-gradient(135deg,var(--cyan),var(--indigo))",
                    color: loading ? "var(--text-3)" : "#040608",
                    fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 700,
                    cursor: loading ? "not-allowed" : "pointer", flexShrink: 0,
                }}>
                    {loading
                        ? <><div className="spin" style={{ width:13,height:13,border:"2px solid rgba(0,0,0,0.25)",borderTopColor:"rgba(0,0,0,0.6)",borderRadius:"50%" }} /> Running…</>
                        : <><svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg> Re-run Backtest</>
                    }
                </button>
            </div>
            <AnalyticsPanel data={data} />
        </div>
    );
}

/* ─── Loading / Error ─── */
function LoadingScreen() {
    return (
        <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"var(--bg-0)" }}>
            <div style={{ textAlign:"center" }}>
                <div style={{ width:52,height:52,borderRadius:14,margin:"0 auto 20px",background:"linear-gradient(135deg,var(--cyan),var(--indigo))",display:"flex",alignItems:"center",justifyContent:"center",color:"#040608",fontWeight:800,fontSize:14,boxShadow:"0 0 32px rgba(56,189,248,0.25)" }}>AT</div>
                <div style={{ width:32,height:32,borderRadius:"50%",margin:"0 auto 14px",border:"2px solid var(--border-0)",borderTopColor:"var(--cyan)",animation:"spin 0.9s linear infinite" }} />
                <p className="t-micro" style={{ opacity:0.5 }}>Running backtest…</p>
            </div>
        </div>
    );
}
function ErrorScreen({ error, onRetry }) {
    return (
        <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"var(--bg-0)" }}>
            <div className="card" style={{ maxWidth:420,width:"100%",padding:40,textAlign:"center",borderColor:"rgba(244,63,94,0.25)" }}>
                <p style={{ fontSize:40,marginBottom:16 }}>⚠️</p>
                <h2 className="t-h2" style={{ marginBottom:8 }}>Backend Unreachable</h2>
                <p className="t-small" style={{ marginBottom:28,lineHeight:1.7 }}>{error}</p>
                <button onClick={onRetry} style={{ padding:"10px 24px",borderRadius:"var(--radius-md)",border:"1px solid rgba(244,63,94,0.3)",background:"rgba(244,63,94,0.08)",color:"var(--red)",fontFamily:"var(--font-mono)",fontSize:"0.8rem",cursor:"pointer" }}>
                    Retry Connection
                </button>
            </div>
        </div>
    );
}

/* ─── Main App ─── */
export default function App() {
    const [data,       setData]       = useState(null);
    const [strategy,   setStrategy]   = useState("SMA");
    const [loading,    setLoading]    = useState(false);
    const [error,      setError]      = useState(null);
    const [activePage, setActivePage] = useState("Dashboard");
    const [params,     setParams]     = useState({
        shortPeriod: 5, longPeriod: 20,
        period: 14,
        fastPeriod: 12, slowPeriod: 26, signalPeriod: 9,
    });

    async function handleRun() {
        setLoading(true); setError(null);
        try { setData(await runBacktest(strategy, params)); }
        catch (e) { setError(e.message); }
        finally { setLoading(false); }
    }

    useEffect(() => {
        setLoading(true);
        runBacktest("SMA", { shortPeriod:5, longPeriod:20, period:14, fastPeriod:12, slowPeriod:26, signalPeriod:9 })
            .then(r => { setData(r); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, []);

    if (!data && loading) return <LoadingScreen />;
    if (error && !data)   return <ErrorScreen error={error} onRetry={handleRun} />;

    const pageProps = { data, strategy, setStrategy, params, setParams, loading, onRun: handleRun };

    return (
        <div style={{ minHeight:"100vh", background:"var(--bg-0)" }}>
            {/* Navbar */}
            <header style={{ position:"sticky",top:0,zIndex:50,background:"rgba(9,11,15,0.92)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",borderBottom:"1px solid var(--border-0)" }}>
                <div style={{ maxWidth:1760,margin:"0 auto",padding:"0 24px",height:52,display:"flex",alignItems:"center" }}>
                    <div style={{ display:"flex",alignItems:"center",gap:10,flexShrink:0,marginRight:40 }}>
                        <div style={{ width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,var(--cyan),var(--indigo))",display:"flex",alignItems:"center",justifyContent:"center",color:"#040608",fontWeight:800,fontSize:13 }}>◎</div>
                        <span style={{ color:"var(--text-0)",fontWeight:800,fontSize:"0.875rem",letterSpacing:"0.08em",fontFamily:"var(--font-sans)" }}>ALGOTRADER</span>
                    </div>
                    <nav style={{ display:"flex",gap:28,flex:1 }}>
                        {PAGES.map(p => (
                            <button key={p} onClick={() => setActivePage(p)} className={`nav-item ${activePage===p?"active":""}`}>{p}</button>
                        ))}
                    </nav>
                    <div style={{ display:"flex",alignItems:"center",gap:10,flexShrink:0,marginLeft:24 }}>
                        <span className="badge badge-green">
                            <span className="pulse" style={{ width:6,height:6,borderRadius:"50%",background:"var(--green)",display:"inline-block" }} />
                            Live
                        </span>
                    </div>
                </div>
            </header>

            {error && data && (
                <div style={{ background:"rgba(244,63,94,0.07)",borderBottom:"1px solid rgba(244,63,94,0.18)",padding:"8px 28px",textAlign:"center",color:"var(--red)",fontSize:"0.8rem",fontFamily:"var(--font-sans)",fontWeight:500 }}>
                    ⚠&nbsp; {error} — showing last results
                </div>
            )}

            <main className="page-content">
                {activePage === "Dashboard" && <DashboardPage  {...pageProps} />}
                {activePage === "Portfolio" && <PortfolioPage  {...pageProps} />}
                {activePage === "Markets"   && <MarketsPage    {...pageProps} />}
                {activePage === "Analytics" && <AnalyticsPage  {...pageProps} />}
            </main>
        </div>
    );
}