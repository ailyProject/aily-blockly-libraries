# RFID card reader (Chuanglebo)

Chuanglebo RFID radio frequency card module support library reads RFID tag ID through the soft serial port and supports Arduino UNO, MEGA and other development boards.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-loborobot-rfidreader |
| Version | 1.0.1 |
| Author | ailyProject |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino AVR, Arduino UNO R4

## Description

Chuanglebo RFID radio frequency card module support library reads RFID tag ID through the soft serial port and supports Arduino UNO, MEGA and other development boards.

## Quick Start

1. Enable `@aily-project/lib-loborobot-rfidreader` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

The serial reader uses 2400 baud, 8N1 and active-low enable. Tag frames contain LF, ten printable identifier characters and CR. A partial frame leaves the application loop responsive. The read-tag block retains the latest complete identifier and can be used without an event block.
