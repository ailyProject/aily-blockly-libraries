# SparkFun I2C GPS Module

Blockly wrapper for SparkFun I2C GPS library, reads NMEA data over I2C.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-i2c-gps |
| Version | 0.0.1 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for SparkFun I2C GPS library, reads NMEA data over I2C.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-i2c-gps` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### XA1110 接线与轮询

Qwiic 接头使用 3.3 V、GND、SDA 和 SCL，7 位地址为 `0x10`。接收器空闲时提供换行填充字节。驱动 0.0.2 按每笔 Wire 事务实际返回量接收数据，保留 NMEA 的回车分隔，支持分次取空 255 字节缓冲区。短读和重新连接均可通过现有初始化、检查、可用字节数和读字节积木处理。
