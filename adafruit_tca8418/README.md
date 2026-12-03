# TCA8418 keyboard matrix

TCA8418 I2C keyboard matrix and GPIO expander driver library, supports keyboard matrix scanning and GPIO control

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-adafruit-tca8418 |
| Version | 1.0.1 |
| Author | Unknown |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

TCA8418 I2C keyboard matrix and GPIO expander driver library, supports keyboard matrix scanning and GPIO control

## Quick Start

1. Enable `@aily-project/lib-adafruit-tca8418` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

The default seven-bit I²C address is 0x34. Matrix events use IDs 1 through 80 with ten column positions per row. Bit 7 is set on press and clear on release. The row and column blocks return −1 for an empty FIFO or a GPIO event. Read an event once and use the saved value for its coordinates and direction. [TI event register](https://www.ti.com/lit/ds/symlink/tca8418.pdf#page=30)
