# CHSC6X touch screen

CHSC6X capacitive touch screen controller driver library supports single touch and rotation configuration (I2C interface currently supports touch screens within 255x255 pixels).

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-chsc6x |
| Version | 1.0.1 |
| Author | ailyProject |
| Source | https://github.com/ |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

CHSC6X capacitive touch screen controller driver library supports single touch and rotation configuration (I2C interface currently supports touch screens within 255x255 pixels).

## Quick Start

1. Enable `@aily-project/lib-chsc6x` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

Connect INT to the digital input selected in the setup block. The XIAO Round Display uses D7. Coordinates use zero-based indices. A failed or incomplete five-byte read preserves the last valid point. Connect writable numeric variables to the optional X and Y outputs.
