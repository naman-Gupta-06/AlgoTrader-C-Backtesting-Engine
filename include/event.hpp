#pragma once

#include <string>

enum class EventType {
    Market, Signal, Order, Fill 
};

// Base Event
class Event {
public:
    EventType type;

    explicit Event(EventType t)
        : type(t)
    {
    }

    virtual ~Event() = default;
};

// Market Event
class MarketEvent : public Event {
public:
    MarketEvent()
        : Event(EventType::Market)
    {
    }
};

// Signal Event
class SignalEvent : public Event {
public:
    std::string symbol;
    std::string direction;
    long timestamp;
    double strength;

    SignalEvent(
        const std::string& symbol,
        const std::string& direction,
        long timestamp,
        double strength
    )
        : Event(EventType::Signal),
          symbol(symbol),
          direction(direction),
          timestamp(timestamp),
          strength(strength)
    {
    }
};
// Order Event
class OrderEvent : public Event {
public:
    std::string symbol;
    int quantity;
    std::string direction;

    OrderEvent(
        const std::string& symbol,
        int quantity,
        const std::string& direction
    )
        : Event(EventType::Order),
          symbol(symbol),
          quantity(quantity),
          direction(direction)
    {
    }
};

// Fill Event
class FillEvent : public Event {
public:
    std::string symbol;
    std::string direction;
    int quantity;
    double fillPrice;

    FillEvent(
        const std::string& symbol,
        const std::string& direction,
        int quantity,
        double fillPrice
    )
        : Event(EventType::Fill),
          symbol(symbol),
          direction(direction),
          quantity(quantity),
          fillPrice(fillPrice)
    {
    }
};