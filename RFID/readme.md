# MFRC522 RFID

MFRC522 RFID reader/writer library supports I2C communication protocol and can read and write RFID cards

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-mfrc522 |
| Version | 1.0.2 |
| Author | Unknown |
| Source | https://github.com/arozcan/MFRC522-I2C-Library |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

MFRC522 RFID reader/writer library supports I2C communication protocol and can read and write RFID cards

## Quick Start

1. Enable `@aily-project/lib-mfrc522` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

The default pinmap is the Emakefun PH2.0 four-pin I²C carrier. With the connector at the top and the labels facing you, the pins read SCL, SDA, V, G from left to right. The carrier uses a nominal 5 V supply and a 7-bit address of 0x28. Check the pull-up rail when connecting a physical 3.3 V controller. Saved addresses and the seven-pin SPI diagram keep their original identifiers. [Manufacturer wiring and example](https://emakefun-docs.readthedocs.io/zh-cn/latest/sensors/smart_modules/RFID-I2C/)

In 1.0.2 the authentication block takes a sector number and six comma-separated hexadecimal key bytes. The 1K card has sectors 0–15, each with four blocks. Sector 1 contains blocks 4–7. A saved project that used a block number to compensate for older code should use its sector number here. A write evaluates its text when the block runs, truncating or zero-padding to 16 bytes. A failed read clears the output buffer and sets its size to zero.
