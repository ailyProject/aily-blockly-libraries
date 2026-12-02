# SparkFun Qwiic Twist RGB Rotary Encoder

Blockly wrapper for SparkFun Qwiic Twist RGB rotary encoder.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-qwiic-twist |
| Version | 0.0.1 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for SparkFun Qwiic Twist RGB rotary encoder.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-qwiic-twist` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### Count, pushbutton and RGB

DEV-15083 uses a 3.3 V Qwiic bus at factory address 0x3F. The counter is signed (−32768 to 32767). Each completed detent sets the movement flag. Pressing sets the live button state and releasing latches a click. Version 0.0.2 discards short count reads, reads button pressure without writing status, and reports a moved/clicked event once its clear succeeds. RGB channels accept 0–255 each.
