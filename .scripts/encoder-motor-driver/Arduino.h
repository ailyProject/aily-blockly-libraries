#pragma once
#include <algorithm>
#include <cmath>
#include <cstdint>
using std::ceil;
using std::round;
#define constrain(value, low, high) std::clamp((value), decltype(value)(low), decltype(value)(high))
constexpr int INPUT_PULLUP = 2;
constexpr int HIGH = 1;
constexpr int LOW = 0;
constexpr int FALLING = 3;
void pinMode(int pin, int mode);
void attachInterruptArg(int pin, void (*handler)(void*), void* context, int mode);
inline bool ledcAttach(int, int, int) { return true; }
inline bool ledcAttachChannel(int, int, int, int) { return true; }
inline bool ledcWrite(int, int) { return true; }
