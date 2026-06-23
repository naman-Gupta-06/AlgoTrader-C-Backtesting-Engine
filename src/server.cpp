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

        return response;
    });
    
    app.port(8080).run();
}