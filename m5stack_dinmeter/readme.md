# M5DinMeter Encoder

Blockly bindings for the official M5DinMeter encoder API with fixed onboard pins.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-m5stack-dinmeter |
| Version | 0.1.1 |
| Author | M5Stack / ailyProject |
| Source | https://github.com/m5stack/M5DinMeter |
| License | Original license |

## Supported Boards

ESP32

## Description

Blockly bindings for the official M5DinMeter encoder API with fixed onboard pins.

## Quick Start

1. Enable `@aily-project/lib-m5stack-dinmeter` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

The onboard A and B phases use GPIO41 and GPIO40. Version 0.1.1 captures both CHANGE interrupts on ESP32-S3 so a full detent between two reads is counted. Each full quadrature cycle produces four signed counts.
