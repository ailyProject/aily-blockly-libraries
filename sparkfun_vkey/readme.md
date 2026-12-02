# SparkFun VKey Voltage Keypad

Blockly wrapper for the SparkFun VKey voltage-based analog keypad.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-vkey |
| Version | 0.0.2 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for the SparkFun VKey voltage-based analog keypad.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-vkey` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

The initialization block selects the keypad reference (3.3 V or 5 V). Match it to the supply used for the keypad. ESP32 reads calibrated millivolts. Other targets use the original driver and require a 10-bit ADC reading referenced to the selected supply. The read block returns 0 when idle and 1–12 for a pressed key.
