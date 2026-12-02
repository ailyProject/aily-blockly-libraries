# RTC real time clock

Real-time clock library that supports multiple RTC chips of DS3231/DS1307/DS1302/PCF8563, providing time reading, setting, formatting and chip-specific functions

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-rtc |
| Version | 1.0.2 |
| Author | Michael C. Miller (Makuna) |
| Source | https://github.com/Makuna/Rtc |
| License | LGPL-3.0 |

## Supported Boards

Arduino AVR, Arduino SAMD, ESP32, RP2040 and STM32 GenF1. OJ STM32F103C8 Nano uses its default I²C1 pins, PB7 (SDA) and PB6 (SCL). Match the module and its pull-up voltage to the board.

## Description

Real-time clock library that supports multiple RTC chips of DS3231/DS1307/DS1302/PCF8563, providing time reading, setting, formatting and chip-specific functions

## Quick Start

1. Enable `@aily-project/lib-rtc` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## Reading DS3231 temperature

The temperature block reads the last completed conversion. For a fresh reading in Coder, wait for BSY (status register 0x0F, bit 2) and CONV (control register 0x0E, bit 5) to clear before calling `rtc.ForceTemperatureCompensationUpdate(false)`. Wait for CONV to clear again before calling `rtc.GetTemperature()`. Check I²C errors and bound both waits when the module can be disconnected. [DS3231 data sheet, control and status registers](https://www.analog.com/media/en/technical-documentation/data-sheets/DS3231.pdf)
