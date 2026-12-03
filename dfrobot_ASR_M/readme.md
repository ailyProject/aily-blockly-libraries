# DFRobot speech recognition module

DFRobot_ASR_M speech recognition module control library, suitable for Arduino, ESP32 and other development boards. It uses the I2C interface for communication and supports three recognition modes: loop mode, command m...

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-dfrobot-asr-m |
| Version | 0.0.2 |
| Author | Vonweller |
| Source | https://github.com/DFRobot/DFRobot_ASR |
| License | Original license |

## Supported Boards

Arduino AVR, ESP32

## Description

DFRobot_ASR_M speech recognition module control library, suitable for Arduino, ESP32 and other development boards. It uses the I2C interface for communication and supports three recognition modes: loop mode, command m...

## Quick Start

1. Enable `@aily-project/lib-dfrobot-asr-m` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

The DFR0715 uses address 0x4F by default. The library accepts up to 72 bytes of pinyin per entry and uploads at most 28 data bytes per I²C transfer. Check the return value of `begin()` and `addCommand()` before starting recognition. Address changes take effect after the module is power-cycled.
