#pragma once
#include <cstdint>
#include <cstddef>
using gpio_num_t = int;
constexpr int OUTPUT = 1, HIGH = 1, LOW = 0;
void pinMode(int,int);
void digitalWrite(int,int);
void delay(unsigned);
struct TestSerial { void println(const char*) {} void printf(const char*,...) {} };
extern TestSerial Serial;
