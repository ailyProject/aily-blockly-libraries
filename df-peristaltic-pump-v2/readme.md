# Gravity Peristaltic Pump V2

DFRobot Gravity Peristaltic Pump V2 (DFR1261) library for Aily Blockly.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-df-peristaltic-pump-v2 |
| Version | 0.1.0 |
| Author | ailyProject |
| Source | https://github.com/DFRobot/DFRobot_PeristalticPump_V2 |
| License | MIT |

## Supported Boards

Arduino-compatible boards with one digital pin for the servo PPM signal. The pump body needs a separate DC 12V supply.

## Description

Drives the pump with a servo PPM signal: timed constant-speed run, timed and volumetric pumping, EEPROM flow-rate calibration, and non-blocking task progress.

## Quick Start

Initialize the pump in `arduino_setup()`, call the update block in `arduino_loop()`, then start a run or pump task. Calibrate the flow rate before volumetric pumping.
