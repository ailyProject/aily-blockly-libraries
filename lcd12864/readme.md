# LCD12864 (ST7920)

## Library Info

@aily-project/lib-lcd12864 0.0.1 by 徐睿涵 (UNLICENSED)

## Supported Boards

STM32F103C8 with STM32duino 3.0.0. Compiled for Blue Pill. Hardware operation is unverified.

## Description

Serial ST7920 text display with GB2312 font ROM, UTF-8 conversion and four custom glyphs.

## Quick Start

Set PSB low for serial mode. Connect CS, SID and SCLK to separate outputs. Initialize once and print UTF-8 text. Choose u8g2 for general bitmap drawing. This driver uses the built-in Chinese font and exposes custom character RAM.
