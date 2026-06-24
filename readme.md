# AlgoTrader - Event-Driven Backtesting Engine

A high-performance event-driven backtesting engine built in C++ with a React dashboard for strategy analysis and visualization.

## Overview

AlgoTrader simulates algorithmic trading strategies on historical market data using an event-driven architecture similar to professional quantitative trading systems.

The project consists of:

* **C++ Backtesting Engine** — core simulation and performance calculations
* **Crow REST API** — exposes backtesting results over HTTP
* **React Dashboard** — interactive UI for strategy configuration and visualization

Supported strategies:

* SMA (Simple Moving Average Crossover)
* RSI (Relative Strength Index)
* MACD (Moving Average Convergence Divergence)

---

## Features

### Backtesting Engine

* Event-driven architecture
* Market, Signal, Order, and Fill events
* Portfolio tracking
* Position management
* Equity curve generation
* Trade logging

### Performance Metrics

* Final Portfolio Value
* Total PnL
* Return Percentage
* Sharpe Ratio
* Maximum Drawdown
* Win Rate
* Average Trade PnL
* Trade Count

### REST API

#### GET /results

Returns default backtest results.

#### POST /run

Runs a backtest with user-supplied parameters.

Example:

```json
{
  "strategy": "SMA",
  "shortPeriod": 5,
  "longPeriod": 20
}
```

---

## Architecture

```text
                 Historical Data
                         |
                         v

                  +-------------+
                  | Strategy    |
                  +-------------+
                         |
                    SignalEvent
                         |
                         v

                  +-------------+
                  | Portfolio   |
                  +-------------+
                         |
                     OrderEvent
                         |
                         v

                  +-------------+
                  | Execution   |
                  +-------------+
                         |
                      FillEvent
                         |
                         v

                  +-------------+
                  | Portfolio   |
                  +-------------+
                         |
                         v

                  Equity Curve
                  Trade History
                  Metrics
```

---

## Project Structure

```text
Event_backend_engine/

├── include/
│   ├── event.hpp
│   ├── portfolio.hpp
│   ├── strategy.hpp
│   ├── backtest.hpp
│   └── ...
│
├── src/
│   ├── portfolio.cpp
│   ├── strategy.cpp
│   ├── backtest.cpp
│   ├── server.cpp
│   └── ...
│
├── dashboard/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   └── package.json
│
└── data/
```

---

## Technology Stack

### Backend

* C++17
* Crow
* CMake

### Frontend

* React
* Vite
* Chart.js

---

## Running the Backend

Build:

```bash
mkdir build
cd build

cmake ..
make
```

Run:

```bash
./server
```

Server starts on:

```text
http://localhost:8080
```

---

## Running the Frontend

From the dashboard directory:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## Example Results

### SMA (5,20)

* Final Value: 10000.25
* Sharpe Ratio: 0.25
* Win Rate: 37.5%

### MACD (12,26,9)

* Final Value: 10000.06
* Sharpe Ratio: -0.0037
* Win Rate: 33.3%

---

## Future Improvements

* Multi-asset support
* Buy-and-hold benchmark comparison
* Commission and slippage modeling
* Parameter optimization
* Strategy comparison dashboard
* Live market data integration

---

## Key Learnings

This project demonstrates:

* Event-driven system design
* Modern C++ development
* REST API development with Crow
* Frontend-backend integration
* Quantitative trading concepts
* Performance metric calculation
* React dashboard development

---

## License

MIT License
