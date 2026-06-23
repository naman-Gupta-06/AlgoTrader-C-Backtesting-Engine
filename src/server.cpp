#include <crow.h>

#include "api/api_service.hpp"
#include <crow/middlewares/cors.h>

int main() {
    crow::App<crow::CORSHandler> app;

    auto& cors = app.get_middleware<crow::CORSHandler>();

    cors.global()
        .origin("*")
        .headers("Content-Type")
        .methods(
            crow::HTTPMethod::GET,
            crow::HTTPMethod::POST
        );

    CROW_ROUTE(app, "/") ([]() {
        return "Backtester API";
    });

    CROW_ROUTE(app, "/results") ([]() {
        auto result = getSMAResult();

        crow::json::wvalue response;

        response["metrics"]["finalValue"] =
        result.finalValue;

        response["metrics"]["returnPct"] =
            result.returnPct;

        response["metrics"]["pnl"] =
            result.pnl;

        response["metrics"]["maxDrawdown"] =
            result.maxDrawdown;

        response["metrics"]["winRate"] =
            result.winRate;

        response["metrics"]["averageTradePnL"] =
            result.averageTradePnL;

        response["metrics"]["sharpeRatio"] =
            result.sharpeRatio;

        response["metrics"]["tradeCount"] =
            result.tradeCount;

        for(size_t i = 0; i < result.equityCurve.size(); i++) {
            response["equityCurve"][i] = result.equityCurve[i];
        }

        for(size_t i = 0; i < result.tradePnLs.size(); i++) {
            response["tradePnLs"][i] = result.tradePnLs[i];
        }

        return response;
    });

    CROW_ROUTE(app, "/run")
    .methods("POST"_method)
    ([](const crow::request& req)
    {
        auto body = crow::json::load(req.body);

        if (!body)
        {
            return crow::response(400);
        }

        std::string strategy =
            body["strategy"].s();

        BacktestResult result;
    
        if(strategy == "SMA") {
            result = getSMAResult();

        } else if(strategy == "RSI") {
            result = getRSIResult();

        } else if(strategy == "MACD") {
            result = getMACDResult();

        } else {
            return crow::response(400);

        }

        crow::json::wvalue response;
        response["metrics"]["finalValue"] = result.finalValue;
        for (size_t i = 0; i < result.equityCurve.size(); ++i) {
            response["equityCurve"][i] = result.equityCurve[i];
        }

        return crow::response(response);
    });

    app.port(8080).run();
}