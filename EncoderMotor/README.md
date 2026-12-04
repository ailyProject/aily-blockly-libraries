# encoder motor

ESP32 coding motor driver library supports PWM control and speed loop PID control

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-encoder-motor |
| Version | 1.1.3 |
| Author | Emakefun |
| Source | https://github.com/emakefun-arduino-library/em_esp32_encoder_motor |
| License | Original license |

## Supported Boards

ESP32 Arduino. The seven-argument Blockly constructor has been tested on ESP32-S3 with Arduino-ESP32 3.x.

Wire the H-bridge forward and reverse PWM inputs to two MCU output pins and the encoder A/B outputs to two MCU input pins. Set pulses per motor revolution, gearbox ratio, and phase lead for the installed encoder.

## Description

ESP32 coding motor driver library supports PWM control and speed loop PID control

## Quick Start

1. Enable `@aily-project/lib-encoder-motor` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.
