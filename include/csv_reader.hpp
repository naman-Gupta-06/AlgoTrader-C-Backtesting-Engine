#pragma once

#include <vector>
#include <string>

#include "bar.hpp"

class CSVReader {
public:
    std::vector<Bar> load(const std::string& filename);
};