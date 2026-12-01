# Seeed DHT

Blockly library for Seeed DHT.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-seeed-dht |
| Version | 1.0.2 |
| Author | SeeedStudio |
| Source | https://github.com/Seeed-Studio/Grove_Temperature_And_Humidity_Sensor |
| License | Original license |

## Supported Boards

Arduino AVR, Arduino SAMD, ESP32, RP2040, STM32

## Description

Blockly library for Seeed DHT.

## Quick Start

1. Enable `@aily-project/lib-seeed-dht` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## DHT10 over I²C

Select DHT10 in the initialization block. The generator starts the default Wire bus and constructs the sensor with `DHT dht_sensor(DHT10)`. The PIN input applies to DHT11 and DHT22. In Coder, call `Wire.begin()` before `dht_sensor.begin()`.

The DHT10 uses I²C address 0x38. On a bare four-pin sensor, connect VDD, SDA, GND and SCL in pin order, with external pull-ups on both bus lines. A conversion takes at least 75 ms. The driver checks the returned busy and calibration flags before using the six-byte data frame. An unavailable measurement returns NaN from the temperature and humidity getters. A later read retries initialization after reconnection.
