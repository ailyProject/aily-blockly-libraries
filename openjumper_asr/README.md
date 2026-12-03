# YiBi Offline Speech Recognition (ASR)

Adapted to the OpenJumper offline speech recognition module, it uses the serial port to receive speech recognition results, supports a variety of voice command recognition, and is suitable for voice control, smart hom...

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-asr |
| Version | 0.0.1 |
| Author | OpenJumper |
| Source | N/A |
| License | Original license |

## Supported Boards

Arduino AVR, ESP32

## Description

Adapted to the OpenJumper offline speech recognition module, it uses the serial port to receive speech recognition results, supports a variety of voice command recognition, and is suitable for voice control, smart hom...

## Quick Start

1. Enable `@aily-project/lib-asr` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### 0.0.2 · AVR 调试构建

UNO 软件串口按 115200 波特工作。接收采样循环沿用 AVR 驱动校准所用的大小优化，避免调试工程将命令误读为其他值。ESP32 等待串口数据期间每次让出一个系统 tick，GPIO 中断仍持续接收。积木接口和命令编号与 0.0.1 相同。

## ESP32 UART1 (0.0.3)

Select **ESP32 UART1 / AVR GPIO** on the initialization block to receive results at 115200 baud. Reserve UART1 and the selected pins on ESP32. Existing two-pin sketches and blocks saved without a port selection use software serial. On AVR both settings use the selected software serial pins. In Coder on ESP32, use `OJASRHardware asr(Serial1, rxPin, txPin);`, then `asr.begin(115200);` and `asr.asrRun();`.

## ESP32 UART1 (0.0.3)

Select **ESP32 UART1 / AVR GPIO** on the initialization block to receive results at 115200 baud. Reserve UART1 and the selected pins on ESP32. Existing two-pin sketches and blocks saved without a port selection use software serial. On AVR both settings use the selected software serial pins. In Coder on ESP32, use `OJASRHardware asr(Serial1, rxPin, txPin);`, then `asr.begin(115200);` and `asr.asrRun();`.
