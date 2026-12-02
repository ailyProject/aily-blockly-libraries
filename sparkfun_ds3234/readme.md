# SparkFun DS3234 Real-Time Clock

Blockly wrapper for the SparkFun DS3234 SPI real-time clock module.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-ds3234 |
| Version | 0.0.1 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for the SparkFun DS3234 SPI real-time clock module.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-ds3234` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### DS3234 clock and temperature

Use the public header `SparkFunDS3234RTC.h`. Connect the BOB-10160 using four-wire SPI; select the matching CS pin in the initialization block. Version 0.0.2 removes the century flag before decoding the cached month and correctly encodes 10–12 o’clock when setting the compile time in 12-hour mode. Temperature is signed, in increments of 0.25 °C.
