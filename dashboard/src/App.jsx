import { useEffect, useState } from "react";
import { getResults } from "./services/api";

import MetricsBar from "./components/MetricsBar";
import EquityChart from "./components/EquityChart";

import StrategySelector from "./components/StrategySelector";
import { runBacktest } from "./services/api";

import TradeList from "./components/TradeList";

import StrategyControls from "./components/StrategyControls";

function App() {
    const [data, setData] = useState(null);
    const [strategy, setStrategy] = useState("SMA");
    const [params, setParams] = useState({
        shortPeriod: 5,
        longPeriod: 20,

        period: 14,

        fastPeriod: 12,
        slowPeriod: 26,
        signalPeriod: 9
    });


    async function handleRun() {
        try {
            const result = await runBacktest(strategy, params);

            setData(result);

            console.log(result);
        } catch(err) {
            console.log(err);
        }

    }

    useEffect(() => {
        runBacktest("SMA",
        {
            shortPeriod: 5,
            longPeriod: 20,

            period: 14,

            fastPeriod: 12,
            slowPeriod: 26,
            signalPeriod: 9
        }
    )
    .then(setData)
    .catch(console.error);
        }, []);

    if (!data) {
        return <h1>Loading...</h1>;
    }

    return (
        <div>
        <h1>Backtesting Dashboard</h1>

        <StrategySelector
            strategy={strategy}
            setStrategy={setStrategy}
            onRun={handleRun}
        />

        <MetricsBar metrics={data.metrics} />

        <EquityChart equityCurve={data.equityCurve} />

        <TradeList tradePnLs={data.tradePnLs} />

        <StrategyControls
            strategy={strategy}
            params={params}
            setParams={setParams}
        />
    </div>
    );
}

export default App;