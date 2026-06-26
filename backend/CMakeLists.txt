cmake_minimum_required(VERSION 3.16)

project(Backtester)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include(FetchContent)

FetchContent_Declare(
    crow
    GIT_REPOSITORY https://github.com/CrowCpp/Crow.git
    GIT_TAG v1.2.1
)

FetchContent_MakeAvailable(crow)

include_directories(include)

# ------------------------------------------------------------------
# Shared backtesting engine library
# ------------------------------------------------------------------

add_library(
    backtester_core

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

# ------------------------------------------------------------------
# Console application
# ------------------------------------------------------------------

add_executable(
    backtester
    main.cpp
)

target_link_libraries(
    backtester
    PRIVATE
    backtester_core
)

# ------------------------------------------------------------------
# REST API Server
# ------------------------------------------------------------------

add_executable(
    server

    src/server.cpp
    src/api/api_service.cpp
)

target_link_libraries(
    server
    PRIVATE
    backtester_core
    Crow::Crow
)