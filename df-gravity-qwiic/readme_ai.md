# Gravity to Qwiic Adapter

DFRobot Gravity to Qwiic adapter (DFR1271) library: Wire-based I2C address scanning, presence check and register read/write for verifying Gravity and Qwiic sensor wiring.

## Library Info

- **Name**: @aily-project/lib-df-gravity-qwiic
- **Version**: 0.1.1
- **Driver**: `src/GravityQwiic/GravityQwiic.h` (aily Project, MIT)

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `qwiic_i2c_begin` | Statement | BUS(dropdown), SPEED(dropdown) | `qwiic_i2c_begin(Wire, "100000L")` | `#include <Wire.h>` ↵ `#include "GravityQwiic.h"` ↵ setup: `Wire.begin();` ↵ `Wire.setClock(100000L);` |
| `qwiic_scan_list` | Value | BUS(dropdown) | `qwiic_scan_list(Wire)` | `(qwiicScan(Wire))` |
| `qwiic_scan_count` | Value | BUS(dropdown) | `qwiic_scan_count(Wire)` | `(qwiicScanCount(Wire))` |
| `qwiic_device_exists` | Value | BUS(dropdown), ADDRESS(input_value) | `qwiic_device_exists(Wire, math_number(60))` | `(qwiicExists(Wire, (uint8_t)(60)))` |
| `qwiic_read_byte` | Value | BUS(dropdown), ADDRESS(input_value), REGISTER(input_value) | `qwiic_read_byte(Wire, math_number(100), math_number(16))` | `(qwiicReadByte(Wire, (uint8_t)(100), (uint8_t)(16)))` |
| `qwiic_write_byte` | Value | BUS(dropdown), ADDRESS(input_value), REGISTER(input_value), VALUE(input_value) | `qwiic_write_byte(Wire, math_number(100), math_number(16), math_number(255))` | `(qwiicWriteByte(Wire, (uint8_t)(100), (uint8_t)(16), (uint8_t)(255)))` |

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| BUS | board I2C bus values | every block; from `${board.i2c}` |
| SPEED | 100000L, 400000L | qwiic_i2c_begin; from `${board.i2cSpeed}` |
| ADDRESS | 1-126 | 7-bit I2C address as a decimal number |
| REGISTER, VALUE | 0-255 | single byte register address and value |

## ABS Examples

### Scan and probe a sensor

```abs
arduino_global()
arduino_setup()
    serial_begin(Serial, "115200")
    qwiic_i2c_begin(Wire, "100000L")
    serial_println(Serial, qwiic_scan_list(Wire))
    serial_println(Serial, qwiic_scan_count(Wire))
    serial_println(Serial, qwiic_device_exists(Wire, math_number(60)))
arduino_loop()
    serial_println(Serial, qwiic_read_byte(Wire, math_number(100), math_number(16)))
    serial_println(Serial, qwiic_write_byte(Wire, math_number(100), math_number(16), math_number(255)))
    time_delay(math_number(2000))
```

## Notes

1. **No device model**: this library creates no object variable. Every block operates on the bus object taken from the board I2C binding, so there is nothing to initialize beyond `qwiic_i2c_begin`. ESP32 uses custom I2C pins first, then the selected bus pins from the board definition. For example, the generic ESP32-S3 uses `Wire1.begin(37, 38)`. Boards without a configured pair use `begin()`.
2. **Adapter behavior**: DFR1271 has no chip of its own. It only maps Gravity VCC/GND/SDA/SCL pins to Qwiic connectors, so the block set is intentionally bus-level diagnostics rather than a sensor driver.
3. **Blocking scans**: `qwiic_scan_list` and `qwiic_scan_count` walk addresses 1–126. `qwiic_device_exists` probes only the requested address. Do not call them from a high-rate loop.
4. **Return values**: `qwiicReadByte` returns -1 when the device does not answer or returns fewer bytes; `qwiicWriteByte` returns the result of `endTransmission() == 0`. Out-of-range addresses make `qwiicExists` return false immediately.
5. **Scan scope**: unlike the SDK `DFRobot_IICScan`, this library does not skip 0x6B or 0x7E, so internal ESP32 devices may appear in the list.
6. **Register semantics**: register addresses and payload meanings come from the attached sensor, not from this library.
7. **Verified**: block structure and ABS documentation syntax pass the local validators, and a program using all 6 blocks compiles for Arduino Uno and ESP32-S3. Not verified: actual replies from a real adapter and sensor.
