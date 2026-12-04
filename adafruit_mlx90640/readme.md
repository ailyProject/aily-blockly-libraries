# Adafruit MLX90640

Blocks for the MLX90640 32x24 infrared thermal imaging array.

中文简介：用于 MLX90640 32×24 红外热成像阵列。

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-adafruit-mlx90640 |
| Version | 0.1.1 |
| Author | Adafruit |
| Source | https://github.com/adafruit/Adafruit_MLX90640 |
| License | BSD-3-Clause |

## Supported Boards

Arduino-compatible boards using I2C.

## Description

This package bundles the required driver source and generates initialization, reading, configuration, and control code for Aily Blockly.

## Quick Start

Place the initialization block in setup, then use read, operation, and configuration blocks in the program flow.

For multiple pixels, use **capture frame successfully?** as an if condition, then read **saved pixel** for each index (0–767). The original pixel option captures a fresh frame on every call. A missing or failed capture returns NaN for saved pixels. Changing mode, resolution or rate invalidates the saved frame.

读取多个像素时，用“采集整帧成功？”作为条件，在成功分支中读取“已采集帧的像素温度”。同一帧可重复读取，不占用 I²C。
