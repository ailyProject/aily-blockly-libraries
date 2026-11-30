# M5Dial Encoder and RFID

Blockly bindings for the official M5Dial encoder and RFID APIs with fixed onboard wiring.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-m5stack-dial |
| Version | 0.1.1 |
| Author | M5Stack / ailyProject |
| Source | https://github.com/m5stack/M5Dial |
| License | Original license |

## Supported Boards

ESP32

## Description

Blockly bindings for the official M5Dial encoder and RFID APIs with fixed onboard wiring.

## Quick Start

1. Enable `@aily-project/lib-m5stack-dial` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

M5Dial uses GPIO41 for encoder A and GPIO40 for B. Version 0.1.1 registers both phases for GPIO change interrupts on ESP32-S3. Reads can then be separated by other work in the loop. A full detent produces four quarter-step counts, and `readAndReset()` returns the accumulated count before clearing it.
