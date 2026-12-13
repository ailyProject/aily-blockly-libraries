# Gravity to Qwiic Adapter

DFRobot Gravity to Qwiic adapter (DFR1271) library for Aily Blockly.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-df-gravity-qwiic |
| Version | 0.1.0 |
| Author | ailyProject |
| Source | https://wiki.dfrobot.com.cn/_SKU_DFR1271_Gravity_to_Qwiic转换器 |
| License | MIT |

## Supported Boards

Arduino-compatible boards with an I2C bus.

## Description

The DFR1271 is a passive adapter, so this library provides I2C diagnostics instead of a device driver: bus scanning, address presence checks, and single-byte register read/write.

## Quick Start

Initialize the I2C bus in `arduino_setup()`, then scan the bus in `arduino_loop()` and print the address list to verify the sensor wiring.
