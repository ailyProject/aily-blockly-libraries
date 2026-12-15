# YANS31Vision

UART vision module blocks using YANS31Vision 1.2.5.

## Library Info
- Package: @aily-project/lib-yans31vision
- Version: 1.0.0
- Author: OpenJumper (blocks); YANS31 (Arduino library)
- Source: supplied YANS31Vision 1.2.5
- License: upstream unspecified

## Supported Boards
Arduino controllers with a Stream-compatible serial port. Module GPIO is 3.3 V.

## Description
Faces, gestures, COCO objects, colors, QR, line telemetry and Xiaozhi text.

## Quick Start
Power the module separately over USB. Module TX45 goes to controller RX; controller TX goes to module RX5; share GND. Level-shift a 5 V TX.
Initialize a UART at 115200 and select the same port in all vision blocks. Tested on ESP32-S3 with SerialCustom (RX17, TX18) and module firmware 1.2.6. Select a mode and request results before reading them. Indices start at 0. Install module firmware separately.
