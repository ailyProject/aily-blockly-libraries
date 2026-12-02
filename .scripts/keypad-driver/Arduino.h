#pragma once
#include <stdint.h>
#include <string>

using byte = uint8_t;
struct String : std::string {
  String() = default;
  explicit String(char value) : std::string(1, value) {}
};

enum { LOW = 0, HIGH = 1, INPUT = 0, OUTPUT = 1, INPUT_PULLUP = 2 };
void pinMode(byte pin, byte mode);
void digitalWrite(byte pin, byte level);
int digitalRead(byte pin);
unsigned long millis();
