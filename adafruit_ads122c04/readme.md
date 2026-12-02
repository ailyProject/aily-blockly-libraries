# Adafruit ADS122C04

Blocks for the ADS122C04 24-bit delta-sigma I2C ADC.

中文简介：用于 ADS122C04 24 位 Δ-Σ I2C 模数转换器。

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-adafruit-ads122c04 |
| Version | 0.1.0 |
| Author | Adafruit |
| Source | https://github.com/adafruit/Adafruit_ADS122C04 |
| License | BSD-3-Clause |

## Supported Boards

Arduino-compatible boards using I2C.

## Description

This package bundles the required driver source and generates initialization, reading, configuration, and control code for Aily Blockly.

## Quick Start

Place the initialization block in setup, then use read, operation, and configuration blocks in the program flow.

For a die-temperature reading, enable die temperature mode, start a conversion, wait for data ready, then read the temperature. Disable temperature mode and start a new conversion to return to the analog inputs.
