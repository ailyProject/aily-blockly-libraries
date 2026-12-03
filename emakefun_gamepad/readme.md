# Emakefun remote control handle

Emakefun remote controller library supports buttons, joysticks, gyroscopes and 2.4G/BLE wireless communication

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-emakefun-gamepad |
| Version | 1.0.3 |
| Author | Emakefun |
| Source | https://github.com/emakefun-arduino-library/emakefun_gamepad |
| License | MIT |

## Supported Boards

Arduino AVR, ESP32

## Description

Emakefun remote controller library supports buttons, joysticks, gyroscopes and 2.4G/BLE wireless communication

## Quick Start

1. Enable `@aily-project/lib-emakefun-gamepad` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

### Stream receiver on Arduino UNO and XIAO ESP32-S3

Use `<gamepad_model.h>` and `<gamepad_subscriber_ble.h>` in a receiver sketch. Initialize a hardware serial port at the external module's baud rate, pass it to `GamepadSubscriberBle::Initialize(Stream&)`, attach the model, and call `Tick()` in the loop. The receiver accepts framed button, joystick and acceleration messages. The BLE carrier supplies the stream. The RF24 transport and the controller body's fixed A6/A7 inputs are separate features.

In 1.0.2 the model observer dropdown accepts named Stream and RF24 publishers, as well as the generic publisher type used by existing projects. Select the same variable you created in the publisher block.

In 1.0.3, `GamepadPublisherRf24::Initialize` and `GamepadSubscriberRf24::Initialize` return `false` if the local radio fails its SPI initialization check. A successful return confirms local configuration. To check the peer, transmit a report and verify reception.
