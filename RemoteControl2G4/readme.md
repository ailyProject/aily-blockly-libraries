# 2.4G wireless remote control

2.4G wireless remote control library, serial port communication, can read joystick and button data

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-remotecontrol-2g4 |
| Version | 1.0.1 |
| Author | K2L |
| Source | [OpenJumper receiver and protocol](https://oshwhub.com/openjumper/OJ-Serial-remote-controller) |
| License | Original license |

## Supported Boards

The default block uses Arduino Serial. The dedicated UART1 block was verified on OpenJumper Nano (STM32F103C8) and XIAO ESP32-S3. It requires a second hardware UART. AVR boards with a fixed UART1 pinout use those hardware pins.

## Description

2.4G wireless remote control library, serial port communication, can read joystick and button data

## Quick Start

1. Enable `@aily-project/lib-remotecontrol-2g4` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### Dedicated receiver input

Use either the default initialization block or the UART1 block once in setup. Use the maintenance block in each loop. In Coder, pass a configured 115200-baud stream to `OJPAD pad(receiverPort)`. This leaves the console available on a separate port. The Aily ArduinoJson library is an install dependency.

A complete LF- or CRLF-terminated report updates one group. Read `SerialState()` after polling to see whether a valid report was accepted. The four axes are ordered RX, RY, LX, LY and start at 127. Buttons read 0 when pressed and 1 when released. A partial report preserves the previous readings. The receiver TX is a 5 V output. Use suitable level conversion to a 3.3 V MCU input and a common ground. [OpenJumper hardware and frame definitions](https://oshwhub.com/openjumper/OJ-Serial-remote-controller)
