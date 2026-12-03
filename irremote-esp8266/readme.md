# IRremoteESP8266

Send and decode infrared signals on ESP8266 and ESP32.

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-irremote-esp8266 |
| Version | 0.1.1 |
| Author | David Conran and contributors |
| Source | https://github.com/crankyoldgit/IRremoteESP8266 |
| License | LGPL-2.1 |

## Supported Boards

ESP32, ESP8266

## Description

Send and decode infrared signals on ESP8266 and ESP32.

## Quick Start

1. Enable `@aily-project/lib-irremote-esp8266` in Aily Blockly.
2. Add the library blocks, initialize hardware in `arduino_setup()`, then use read/write blocks in `arduino_loop()`.

For NEC remotes with a 108 ms held-key repeat period, set the receiver timeout
to 15 ms. The timeout is the idle gap that finishes a captured frame. A
50 ms gap can join the first frame to its repeat. The default remains 50 ms
for protocols with longer gaps. Version 0.1.1 applies the configured gap on
Arduino-ESP32 3.x after each input edge.
