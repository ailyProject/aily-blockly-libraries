# SparkFun Simultaneous UHF RFID Reader

Blockly wrapper for the SparkFun Simultaneous UHF RFID Tag Reader.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-rfid-reader |
| Version | 0.0.2 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for the SparkFun Simultaneous UHF RFID Tag Reader.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-rfid-reader` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## Inventory over hardware UART

Connect the controller RX to the reader TX and the controller TX to the reader RX. The reader library uses 115200 baud, 8N1. The optional RX and TX sockets on the initialization block select routed pins on ESP32 and STM32. Leaving the sockets empty uses the selected port’s default pins. Fixed-pin Arduino cores use the selected hardware UART.

Call Start Scanning once and poll Tag Detected in the main loop. It returns true for a complete inventory record with a valid transport checksum and EPC field. Keepalive and status frames return false. Stop Scanning sends the asynchronous module stop command. A Coder sketch can access EPC and signal strength through the native driver after a positive tag detection.
