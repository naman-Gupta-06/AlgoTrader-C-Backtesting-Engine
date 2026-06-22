cmake_minimum_required(VERSION 3.16)

project(Backtester)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include_directories(include)

add_executable(
    backtester

    src/main.cpp

    src/csv_reader.cpp
    src/data_handler.cpp

    src/sma_strategy.cpp
    src/rsi_strategy.cpp
    src/macd_strategy.cpp

    src/portfolio.cpp
    src/execution_handler.cpp
    src/engine.cpp

    src/metrics.cpp
    src/report.cpp
    src/backtester.cpp
)