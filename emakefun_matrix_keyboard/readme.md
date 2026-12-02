# matrix keyboard

Emakefun matrix keyboard module library supports 4x4 matrix keyboard key detection

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-emakefun-matrix-keyboard |
| Version | 1.0.0 |
| Author | Unknown |
| Source | https://github.com/emakefun-arduino-library/emakefun_matrix_keyboard_v3 |
| License | Original license |

## Supported Boards

Arduino AVR, ESP32

## Description

Emakefun matrix keyboard module library supports 4x4 matrix keyboard key detection

## Quick Start

1. Enable `@aily-project/lib-emakefun-matrix-keyboard` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### V3 capacitive touch keyboard

The V3 board exposes the VK36N16I at I²C address 0x65. Tick() reads two bytes and the driver debounces valid samples for 20 ms. Version 1.0.1 keeps the last stable key state when a transaction is incomplete. Reads resume on the next valid sample, without a false release while a key is held. The initialization block automatically adds one Tick() at the beginning of every loop.
