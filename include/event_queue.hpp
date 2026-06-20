#pragma once

#include <memory>
#include <queue>

#include "event.hpp"

using EventQueue = std::queue<std::shared_ptr<Event>>;