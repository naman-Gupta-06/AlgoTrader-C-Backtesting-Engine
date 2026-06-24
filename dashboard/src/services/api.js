// const API_URL = "http://localhost:8080";

export async function getResults() {
    const response = await fetch("/api/results");

    if (!response.ok) {
        throw new Error("Failed to fetch results");
    }

    return response.json();
}

export async function runBacktest(strategy, params) {
    const response =
        await fetch("/api/run", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({ strategy, ...params })
        });

        if (!response.ok) {
            throw new Error("Failed to run backtest");
        }

    const text = await response.text();

    console.log(text);

    return JSON.parse(text);
}