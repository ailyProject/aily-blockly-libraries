# Adafruit MCP23X17

Blocks for MCP23017 I2C and MCP23S17 SPI 16-bit GPIO expanders; this package exposes the portable I2C path.

中文简介：用于 MCP23017/MCP23S17 16 位 GPIO 扩展器，本库提供跨控制器 I2C 功能。

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-adafruit-mcp23x17 |
| Version | 0.1.1 |
| Author | Adafruit |
| Source | https://github.com/adafruit/Adafruit-MCP23017-Arduino-Library |
| License | BSD-3-Clause |

## Supported Boards

Arduino-compatible boards using I2C.

## Description

This package bundles the required driver source and generates initialization, reading, configuration, and control code for Aily Blockly.

## Quick Start

Place the initialization block in setup, then use read, operation, and configuration blocks in the program flow.

MCP23017 的 GPA7 和 GPB7 用作输出。写单个输出从 OLAT 保留其余位，读取端口返回实际引脚电平。写入积木先预置输出值再切换方向。设备失联时可用同一对象重新初始化 I²C。
