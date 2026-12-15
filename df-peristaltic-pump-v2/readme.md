# Gravity Peristaltic Pump V2

DFRobot Gravity Peristaltic Pump V2 (DFR1261) library for Aily Blockly.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-df-peristaltic-pump-v2 |
| Version | 0.1.1 |
| Author | Vonweller |
| Source | https://github.com/DFRobot/DFRobot_PeristalticPump_V2 |
| License | MIT |

## Supported Boards

Use a board with EEPROM support and one servo-capable output pin. Aily installs `@aily-project/lib-servo` for AVR and ESP32. The pump body needs a separate DC 12V supply.

## Description

Drives the pump with a servo PPM signal: timed constant-speed run, timed and volumetric pumping, EEPROM flow-rate calibration, and non-blocking task progress.

## Quick Start

Initialize the pump in `arduino_setup()`, call the update block in `arduino_loop()`, then start a run or pump task. Measure the volume dispensed in a 15-second full-speed run before calibration. The calibration block runs the pump for another 15 seconds and saves the rate in EEPROM.
