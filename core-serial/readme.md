# Serial communication

Serial communication library, supports serial port sending and receiving

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-core-serial |
| Version | 0.0.2 |
| Author | ailyProject |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Serial communication library, supports serial port sending and receiving

## Quick Start

1. Enable `@aily-project/lib-core-serial` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

Version 0.0.3 selects hardware UARTs from the board MCU and preserves saved ESP32-S3 UART2 selections. LP UARTs may require specific RX/TX pins. Check the pinout for the selected board.
