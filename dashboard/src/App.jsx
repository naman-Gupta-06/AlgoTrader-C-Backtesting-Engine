import { useEffect, useState } from "react";
import { getResults } from "./services/api";

import MetricsBar from "./components/MetricsBar";
import EquityChart from "./components/EquityChart";

import StrategySelector from "./components/StrategySelector";
import { runBacktest } from "./services/api";

import TradeList from "./components/TradeList";

function App() {
    const [data, setData] = useState(null);
    const [strategy, setStrategy] = useState("SMA");


    async function handleRun() {
        try {
            const result = await runBacktest(strategy);

            setData(result);

            console.log(result);
        } catch(err) {
            console.log(err);
        }

    }

    useEffect(() => {
        getResults()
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
    </div>
    );
}

export default App;