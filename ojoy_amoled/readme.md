# OJoy AMOLED

OJoy all-in-one display + touch: CH13613 480x480 AMOLED + CHSC6417 capacitive touch (ESP32-S3 + PSRAM). Drawing/text/CJK/bitmap/icons/widgets/charts/gauges/effects plus touch coordinates & gestures

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-ojoy_amoled |
| Version | 0.0.1 |
| Author | ailyProject |
| Source | https://gitee.com/blsncd/1.6-amoled-480x480-qspi-ch13613 |
| License | Original license |

## Supported Boards

ESP32

## Description

OJoy all-in-one display + touch: CH13613 480x480 AMOLED + CHSC6417 capacitive touch (ESP32-S3 + PSRAM). Drawing/text/CJK/bitmap/icons/widgets/charts/gauges/effects plus touch coordinates & gestures

## Quick Start

1. Enable `@aily-project/lib-ojoy_amoled` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

触摸判断使用本次采样的数据。松手后可在同一轮依次判断五种手势；下一次采样会清除该事件。传输失败会取消正在跟踪的手势。Coder 的 gesture() 仍可按原有方式消费手势。
