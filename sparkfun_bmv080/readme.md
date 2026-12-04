# SparkFun BMV080 Particulate Matter Sensor

Blockly wrapper for the SparkFun BMV080 PM1/PM2.5/PM10 particulate matter sensor.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-bmv080 |
| Version | 0.0.2 |
| Author | SparkFun |
| Source | [SparkFun BMV080 Arduino Library](https://github.com/sparkfun/SparkFun_BMV080_Arduino_Library) |
| License | Original license |

## Supported Boards

ESP32

## Description

Blockly wrapper for the SparkFun BMV080 PM1/PM2.5/PM10 particulate matter sensor.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-bmv080` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## XIAO ESP32-S3 setup

The wrapper uses SparkFun Toolkit and the Bosch BMV080 SDK. Installing this Aily package installs Toolkit 1.2.1. Choose one SDK source for the project.

- With a Bosch SDK, install its paired headers in the SparkFun wrapper's `sfTk/` directory and its two ESP32-S3 archives in `esp32s3/`. Keep headers and archives from the same SDK build. [SparkFun SDK installation](https://github.com/sparkfun/SparkFun_BMV080_Arduino_Library#install-the-bosch-sdk)
- With Aily's existing S3 packages, add `@aily-project/lib-dfrobot-bmv080@0.1.0` to the project as the SDK provider. It supplies both Bosch headers and both Xtensa S3 archives. Use the SparkFun blocks for sensor operations. For Coder, include `<bmv080.h>` before `<SparkFun_BMV080_Arduino_Library.h>` so Builder can discover the installed SDK.

On XIAO ESP32-S3 the default Wire pins are D4/GPIO5 (SDA) and D5/GPIO6 (SCL). The SparkFun default 7-bit address is `0x57`. A bus acknowledgement and sensor initialization have distinct results. Check the ready block before collecting samples.
