# AlgoTrader
### Event-Driven Algorithmic Trading Backtesting Platform

A modern algorithmic trading backtesting platform built with **C++** and **React**, designed to simulate quantitative trading strategies, evaluate performance, and visualize portfolio analytics through an interactive dashboard.

  The project follows an **event-driven architecture**, separating market data, strategy logic, order execution, portfolio management, and performance analytics into independent modules.
  
  ---
## Features

### Trading Strategies

Currently implemented strategies:

* Simple Moving Average (SMA) Crossover

* Relative Strength Index (RSI)

* Moving Average Convergence Divergence (MACD)

Each strategy can be configured directly from the dashboard without recompiling the backend.  

---

## Performance Metrics

The engine automatically computes:

* Final Portfolio Value

* Total Return (%)

* Net Profit & Loss

* Win Rate

* Sharpe Ratio

* Maximum Drawdown

* Average Trade PnL

* Trade Count

---

## Interactive Dashboard

The React frontend communicates with the C++ backend through REST APIs and provides:

* Strategy selection

* Parameter configuration

* Portfolio equity curve

* Drawdown visualization

* Performance KPI cards

* Trade history

* Portfolio statistics

* Analytics dashboard

---

## Project Architecture

<h2 align="center">Project Architecture</h2>
<p align="center">
  <img
    src="frontend/src/assets/Architecture_diagram.png"
    alt="Event-Driven Algorithmic Trading Backtesting Pipeline"
    width="850"
  />
</p>

---

## Tech Stack

### Backend

* C++17

* Crow HTTP Framework

* Event-driven architecture

* Object-Oriented Design

* STL

* CSV market data processing

### Frontend

* React

* Vite

* Recharts

* JavaScript

* HTML

* CSS

---

  
## Project Structure
```
## Project Structure

```text
AlgoTrader/
│
├── backend/
│   ├── api/                     # Crow REST API
│   ├── data/                    # Historical market data (CSV)
│   ├── include/                 # Header files
│   ├── src/                     # Backtesting engine implementation
│   ├── CMakeLists.txt
│   └── main.cpp
│
├── frontend/
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── assets/              # README images & screenshots
│   │   ├── components/
│   │   │   ├── charts/          # Equity & Drawdown charts
│   │   │   ├── metrics/         # KPI cards & statistics
│   │   │   ├── pages/           # Dashboard panels
│   │   │   └── strategy/        # Strategy controls & summaries
│   │   ├── services/
│   │   │   └── api.js           # Backend API communication
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── Architecture_Diagram.png
│   ├── Dashboard.png
│   ├── Portfolio.png
│   ├── Markets.png
│   └── Analytics.png
│
├── README.md
└── LICENSE
``````
---

## Backend Design

The backend follows an event-driven workflow.


1. Historical market data is loaded.

2. A selected strategy generates BUY/SELL signals.

3. Signals are pushed into an event queue.

4. Portfolio executes trades.

5. Equity curve is updated.

6. Performance metrics are calculated.

7. Results are returned as JSON through the REST API.

  
This modular design makes it straightforward to introduce additional strategies or execution models.

---


## Implemented Strategies
  
### SMA Crossover

Generates BUY and SELL signals whenever the short moving average crosses the long moving average.

Parameters:

* Short Window

* Long Window

---  
### RSI

Momentum strategy using the Relative Strength Index.

Parameters:

* RSI Period  
---

### MACD

Momentum strategy using exponential moving averages.

Parameters:

* Fast EMA

* Slow EMA

* Signal Period  

---
## Dashboard Pages

### Dashboard  

* Strategy selection

* Backtest controls

* Key performance indicators

* Equity curve

* Drawdown chart

* Strategy summary

### Portfolio

* Trade history

* Winning/Losing trades

* Running PnL

* Portfolio statistics

### Markets

* Dataset summary

* Equity visualization

* Drawdown visualization

  
### Analytics

* Risk metrics

* Execution statistics

* Trade distribution

* Win/Loss analysis

---

## API

### Run Backtest

```
POST /run
```

Example request:

```json
{
"strategy": "SMA",

"shortPeriod": 5,

"longPeriod": 20

}
```

Example response:

```json

{
"metrics": { ... },

"equityCurve": [ ... ],

"drawdownCurve": [ ... ],

"trades": [ ... ],

"strategyInfo": { ... },

"backtestInfo": { ... }
}
```

---

## Building

### Backend

```bash
mkdir build

cd build

cmake ..

make

./server

```

---

### Frontend

```bash

cd frontend

npm install

npm run dev

```
  
---

## Screenshots

### Dashboard  

<p align="center">
  <img src="frontend/src/assets/Dashboard.png" width="900">
</p>

### Portfolio

<p align="center">
  <img src="frontend/src/assets/Portfolio.png" width="900">
</p>

### Markets

<p align="center">
  <img src="frontend/src/assets/Markets.png" width="900">
</p>

### Analytics

<p align="center">
  <img src="frontend/src/assets/Analytics.png" width="900">
</p>

---
## License

This project is licensed under the MIT License.
