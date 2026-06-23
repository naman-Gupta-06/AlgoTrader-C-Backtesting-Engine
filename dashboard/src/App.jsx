import { useEffect, useState } from "react";
import { getResults } from "./services/api";

import MetricsBar from "./components/MetricsBar";
import EquityChart from "./components/EquityChart";

function App() {
    const [data, setData] = useState(null);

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

            <MetricsBar metrics={data.metrics} />
            <EquityChart equityCurve={data.equityCurve} />
        </div>
    );
}

export default App;