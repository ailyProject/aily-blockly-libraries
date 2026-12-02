# SparkFun Qwiic Joystick

Blockly wrapper for SparkFun Qwiic Joystick (X/Y axis + button via I2C).

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-qwiic-joystick |
| Version | 0.0.1 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for SparkFun Qwiic Joystick (X/Y axis + button via I2C).

## Quick Start

1. Enable `@aily-project/lib-sparkfun-qwiic-joystick` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### I²C sampling

The COM-15168 uses a 3.3 V Qwiic bus and factory address 0x20. Each axis is a 10-bit count (0–1023). Version 0.0.2 reads both bytes of an axis in one request. The button block reports a latched press once a successful read and clear have completed. In C++, `getButton()` reads the current active-low level.
