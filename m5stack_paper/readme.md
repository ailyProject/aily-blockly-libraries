# Paper Onboard Sensors

Fixed onboard access for Paper's SHT30 temperature/humidity sensor and 256-byte FM24C02B EEPROM.

The SHT30 wrapper comes from M5Stack's official M5Unit-ENV library. All devices use the documented internal I2C bus on GPIO21/22; SHT30 is 0x44 and EEPROM is 0x50.

The byte and text write blocks wait for the EEPROM to acknowledge its address after each write. A failed write or a device that remains busy returns false.
