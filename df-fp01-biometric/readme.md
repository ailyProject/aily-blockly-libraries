# FP01 Face & Palm Vein Sensor

DFRobot FP01 offline AI vision sensor library for Aily Blockly.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-df-fp01-biometric |
| Version | 0.1.1 |
| Author | Vonweller |
| Source | https://github.com/DFRobot/DFRobot_Biometric |
| License | MIT |

## Supported Boards

Arduino-compatible boards with a free UART at a fixed 115200 baud.

## Description

Enrolls, recognizes, and manages 3D liveness face and palm vein users on a SEN0736 module. All matching runs inside the module, so the host only sends UART commands.

## Quick Start

Initialize the module in `arduino_setup()`, wait until it is ready, then call the enroll or recognize block and read the result with the recognition info blocks. Enrollment accepts text literals and Arduino `String` values of 1–32 bytes. The face ID list returns up to the first 50 entries.
