# SEN0754 Ultrasonic Liquid Level Sensor

Blockly blocks for the DFRobot SEN0754 ultrasonic liquid-level sensor (3 m, IP67).

## Library Info

| Field   | Value |
| ------- | ----- |
| Package | @aily-project/lib-sen0754 |
| Version | 0.1.2 |
| Author  | Vonweller |
| Source  | https://wiki.dfrobot.com.cn/SKU_SEN0754 |
| License | MIT |

## Supported Boards

ESP32 and STM32 Arduino cores with a free hardware UART. OJ Nano uses USART1 (PA10 RX, PA9 TX). XIAO ESP32-S3 can use UART1 (GPIO6 RX, GPIO5 TX).

## Description

Reads empty height and temperature over UART Modbus RTU, then converts liquid level as install height minus empty height. Modbus reads take about 15–40 ms for realtime distance and 100–230 ms for processed distance. A valid frame may carry −3 (no target) or −2 (interference).

## Quick Start

1. Connect red to the supply, black to GND, white sensor TX to board RX, and yellow sensor RX to board TX.
2. Place the init block and set UART pins.
3. Set install height in millimeters.
4. In loop, read realtime or processed values, then read liquid level.
