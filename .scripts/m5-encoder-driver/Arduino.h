#pragma once
#include <cstdint>
constexpr int INPUT_PULLUP = 2;
constexpr int CHANGE = 3;
constexpr unsigned SOC_GPIO_PIN_COUNT = 49;
extern volatile uint32_t inputBanks[2];
void attachInterrupt(uint8_t pin, void (*handler)(), int mode);
inline void pinMode(uint8_t, int) {}
inline void noInterrupts() {}
inline void interrupts() {}
inline void delayMicroseconds(unsigned) {}
inline unsigned digitalPinToPort(unsigned pin) { return pin / 32; }
inline uint32_t digitalPinToBitMask(unsigned pin) { return uint32_t{1} << (pin % 32); }
inline volatile uint32_t* portInputRegister(unsigned bank) { return &inputBanks[bank]; }
