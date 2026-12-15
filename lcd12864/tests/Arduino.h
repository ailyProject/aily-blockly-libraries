#pragma once
#include <stdint.h>
#include <string>
using String = std::string;
enum { LOW, HIGH, OUTPUT };
inline void pinMode(int, int) {}
inline void delay(int) {}
inline void delayMicroseconds(int) {}
void digitalWrite(int pin, int value);
