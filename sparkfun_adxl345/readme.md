# SparkFun ADXL345 accelerometer

Blockly wrapper for the SparkFun ADXL345 triple-axis accelerometer.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-sparkfun-adxl345 |
| Version | 0.0.3 |
| Author | SparkFun |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

Blockly wrapper for the SparkFun ADXL345 triple-axis accelerometer.

## Quick Start

1. Enable `@aily-project/lib-sparkfun-adxl345` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

## Bus settings

The I²C constructor uses address `0x53`. On SparkFun SEN-09836 v14, connect CS to 3.3 V and SDO to GND, and provide pull-ups for SDA and SCL. See the [board schematic](https://github.com/sparkfun/ADXL345_Breakout/blob/8e83a624bcaea0a3071885c58634b56fbefa346d/Hardware/ADXL345_Breakout.sch).

The SPI constructor takes a chip-select pin. The driver selects 4 MHz, MSB first and mode 3 for each transfer. It releases chip select before ending the transaction so other devices can use their own bus settings.


## Activity detection

After initialization, set the activity threshold in units of 62.5 mg and select the axes in the activity configuration block. DC measures acceleration including gravity. AC measures change from the starting acceleration. Read the interrupt source once and pass the saved byte to the triggered block. Reading the source clears the pending activity event.

## 中断输出

选择中断源和 INT1 或 INT2 即可设置路由。路由积木会保留该中断源的启用状态。更改正在使用的路由时，先完成当前事件的处理。有效电平积木同时控制两根引脚，适用于 I²C 和四线 SPI。

设置敲击阈值后，使用单击配置积木选择参与的轴和最大脉宽。时长每档 625 µs，阈值每档 62.5 mg。脉冲回落后读取并保存中断源，再检查 SINGLE_TAP。

双击与单击共用阈值、检测轴和最大脉宽。双击间隔和窗口每档 1.25 ms，任一为零时关闭双击检测。抑制选项可使间隔内的额外脉冲取消本次双击。若同时启用两类中断，读取一次中断源并用同一字节检查两位。

静止检测可选 AC、DC 或关闭。阈值每档 62.5 mg，持续时间以秒为单位。所有选中轴都要持续低于阈值。计时为零时，一个合格输出样本即可触发。读取一次中断源并保存，再检查 INACTIVITY。

自由落体检测同时比较三个轴的加速度绝对值。阈值每档 62.5 mg，时长每档 5 ms。默认配置 8、20 表示三轴持续低于 0.5 g 达到 100 ms。将 FREE_FALL 路由至所需引脚，保存一次中断源读数，再判断所需的事件位。
