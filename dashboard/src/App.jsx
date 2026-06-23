import { useEffect, useState } from "react";
import { getResults } from "./services/api";

import MetricsBar from "./components/MetricsBar";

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
        </div>
    );
}

export default App;