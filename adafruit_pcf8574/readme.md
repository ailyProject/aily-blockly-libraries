# Adafruit PCF8574

Blocks for the PCF8574 quasi-bidirectional 8-bit I2C GPIO expander.

中文简介：用于 PCF8574 准双向 8 位 I2C GPIO 扩展器。

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-adafruit-pcf8574 |
| Version | 0.1.1 |
| Author | Adafruit |
| Source | https://github.com/adafruit/Adafruit_PCF8574 |
| License | BSD-3-Clause |

## Supported Boards

Arduino-compatible boards using I2C.

## Description

This package bundles the required driver source and generates initialization, reading, configuration, and control code for Aily Blockly.

## Quick Start

Place the initialization block in setup, then use read, operation, and configuration blocks in the program flow.

PCF8574 上电时 P0–P7 全部释放并弱上拉。写高会释放该位，外部按键仍可将其拉低。首次读取一位时保持其余位的上电状态。写入失败后，下一次位操作从最近一次成功写入的锁存值计算。
