# keyboard matrix library

Passive 4×4 matrix keypad for Arduino GPIO. The eight inputs are four row pins followed by four column pins.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-keypad |
| Version | 0.0.2 |
| Author | Aily |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino AVR, Arduino SAMD, ESP32, RP2040, Arduino UNO R4, STM32 GenF1 (OJ Nano)

## Description

Passive 4×4 matrix keypad for Arduino GPIO. The eight inputs are four row pins followed by four column pins.

## Quick Start

1. Enable `@aily-project/lib-keypad` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

Version 0.0.2 uses SimpleKeypad 1.0.0 to scan the physical contacts. Choose eight distinct GPIO pins. The default row labels are `123A`, `456B`, `789C`, and `*0#D`. Read returns a one-character String while a single key is held and an empty String after release. Delete releases all eight pins to input mode. Initializing again releases the previous pins first. An incomplete or repeated pin assignment leaves the keypad idle.
