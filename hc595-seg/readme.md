# 595 seven-segment display

## Library Info

`@aily-project/lib-hc595-seg` 0.0.1 by Leisure-zhou (UNLICENSED)

## Supported Boards

Arduino boards with three digital outputs. Compiled for Uno with AVR 1.8.8. Physical display output remains unverified.

## Description

Two chained 74HC595s select one of eight digits and drive its segments. The anode setting inverts both bytes. Check the polarity of your digit drivers.

## Quick Start

1. Connect SDI to DS of the segment register, its Q7' to DS of the digit register, and SCLK and LOAD to both chips. Use appropriate current limiting.
2. Initialize the display in setup with three distinct pins and the polarity of the module.
3. Set a digit using a character code or a byte with segments a–g in bits 0–6 and the decimal point in bit 7. Refresh digits in turn in the loop.
