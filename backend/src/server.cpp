#include <crow.h>

#include "../api/api_service.hpp"
#include <crow/middlewares/cors.h>

crow::json::wvalue buildResponse(
    const BacktestResult& result)
{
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

    for (size_t i = 0; i < result.equityCurve.size(); ++i) {
        response["equityCurve"][i] = result.equityCurve[i];
    }

    for(size_t i=0;i<result.trades.size();i++) {

        response["trades"][i]["id"] = result.trades[i].id;

        response["trades"][i]["side"] = result.trades[i].side;

        response["trades"][i]["entryPrice"] = result.trades[i].entryPrice;

        response["trades"][i]["exitPrice"] = result.trades[i].exitPrice;

        response["trades"][i]["pnl"] = result.trades[i].pnl;
    }

    for (size_t i = 0; i < result.drawdownCurve.size(); ++i) {
        response["drawdownCurve"][i] = result.drawdownCurve[i];
    }

    response["strategyInfo"]["strategyName"] = result.strategyInfo.strategyName;
    for (size_t i = 0; i < result.strategyInfo.parameters.size(); ++i) {

        response["strategyInfo"]["parameters"][i]["name"] =
            result.strategyInfo.parameters[i].name;

        response["strategyInfo"]["parameters"][i]["value"] =
            result.strategyInfo.parameters[i].value;
    }

    response["backtestInfo"]["initialCapital"] = result.backtestInfo.initialCapital;

    response["backtestInfo"]["totalBars"] = result.backtestInfo.totalBars;

    return response;
}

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


    CROW_ROUTE(app, "/run")
    .methods("POST"_method)
    ([](const crow::request& req)
    {
        auto body = crow::json::load(req.body);

        if (!body)
        {
            return crow::response(400);
        }

        std::string strategy = body["strategy"].s();

        BacktestResult result;
    
        if(strategy == "SMA") {
            
            int shortPeriod = body.has("shortPeriod") ? body["shortPeriod"].i() : 5;

            int longPeriod = body.has("longPeriod") ? body["longPeriod"].i() : 20;

            result = getSMAResult(shortPeriod, longPeriod);

        } else if(strategy == "RSI") {

            int period = body.has("period") ? body["period"].i() : 14;

            result = getRSIResult(period);

        } else if(strategy == "MACD") {
            
            int fastPeriod = body.has("fastPeriod") ? body["fastPeriod"].i() : 12;
            
            int slowPeriod = body.has("slowPeriod") ? body["slowPeriod"].i() : 26;
            
            int signalPeriod = body.has("signalPeriod") ? body["signalPeriod"].i() : 9; 
            
            std::cout << "MACD: " << fastPeriod << " " << slowPeriod << " " << signalPeriod << std::endl;
            
            result = getMACDResult(fastPeriod, slowPeriod, signalPeriod);

        } else {
            return crow::response(400);

        }

        return crow::response(buildResponse(result));
    });

    app.port(8080).run();
}