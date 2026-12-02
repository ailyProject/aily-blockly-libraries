# Stepper motor drive

The Blockly package of the AccelStepper library supports stepper motors with acceleration control and multi-motor synchronous control.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-accelstepper |
| Version | 1.0.3 |
| Author | aily-project |
| Source | https://github.com/ailyProject/aily-blockly-libraries.git |
| License | MIT |

## Supported Boards

Arduino-compatible boards supported by this package.

## Description

The Blockly package of the AccelStepper library supports stepper motors with acceleration control and multi-motor synchronous control.

## Quick Start

1. Enable `@aily-project/lib-accelstepper` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

For a 28BYJ-48 with a ULN2003, wire IN1 through IN4 to four distinct GPIOs. Pass those pins to AccelStepper in the order IN1, IN3, IN2, IN4. Each motor needs its own four outputs. Choose HALF4WIRE for half steps or FULL4WIRE for full steps.

For STEP/DIR drivers, add the minimum STEP high pulse width block after the driver setup block. Enter the width in whole microseconds. For example, 3 µs satisfies the DRV8834 minimum high pulse duration of 1.9 µs.
