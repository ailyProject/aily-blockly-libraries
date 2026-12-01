# SparkFun MPU-9250 DMP IMU

Blockly wrapper for the SparkFun MPU-9250 9-DoF IMU with DMP support.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-mpu9250-dmp |
| Version | 0.0.1 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino SAMD

## Description

Blockly wrapper for the SparkFun MPU-9250 9-DoF IMU with DMP support.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-mpu9250-dmp` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## Aily Simulator

OJ Nano（STM32F103C8）与 XIAO ESP32-S3 已验证 I²C 原始九轴、温度、磁场溢出及掉线恢复。Blockly 和 Coder 共用 MPU-9250 与 AK8963 模型。温度字段为有符号 Q16 摄氏度。DMP 固件执行、四元数、计步和 FIFO 尚待仿真验证。

原始 FIFO 可从加速度计、陀螺仪或两者采样。单组每包 6 字节，六轴每包 12 字节。先检查可读字节数，再读取一包并检查返回状态；状态为 0 时，用现有轴积木读取数据。DMP 固件加载积木返回原库校验状态，加载本身不会启动融合计算。
