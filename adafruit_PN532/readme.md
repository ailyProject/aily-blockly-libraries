# PN532 NFC

PN532 NFC/RFID module library, supports SPI/I2C/UART interface, can read and write Mifare Classic, Mifare Ultralight, NTAG2xx and other cards

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-adafruit-PN532 |
| Version | 1.0.0 |
| Author | Unknown |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

PN532 NFC/RFID module library, supports SPI/I2C/UART interface, can read and write Mifare Classic, Mifare Ultralight, NTAG2xx and other cards

## Quick Start

1. Enable `@aily-project/lib-adafruit-PN532` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

Classic authentication in 1.0.1 uses a sector number and twelve hexadecimal digits. Sector 1 begins at block 4. Existing projects that entered a block number as a workaround should use its sector number. Write success requires a successful controller response. Writes use up to 16 bytes from the current input and zero-pad short strings.

Classic URI records in 1.0.2 support sectors 1–15 and a 1–38 byte URI suffix. The write block preserves the sector trailer and accepts text variables. The native WriteNDEFURI method also configures the NFC trailer. Authenticate sector 0 before calling FormatNDEF to write its MAD directory. Read a URI at its starting data block after authenticating its sector.

Version 1.0.3 preserves a saved URI writer sector of 0 when opening a project. It returns false before writing, leaving sector 1 intact. Choose sectors 1–15 to store a URI.

Version 1.0.4 checks the full PN532 response for Ultralight and NTAG2xx page reads and writes. The text write blocks truncate to four bytes and zero-pad shorter strings. The PN532 I²C simulator offers NTAG213 as card 3 and original MIFARE Ultralight as card 4.

Version 1.0.6 reads the Type 2 tag capacity and write access before updating an NDEF URI. The block evaluates the URL once. Existing Coder calls with an explicit capacity keep that value as an additional write limit. Lock descriptors and adjacent TLVs keep their locations.
