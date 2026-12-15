# GRBL STM32

## Library Info

@aily-project/lib-grbl-stm32 0.0.2 by @电路砖家 (GPL-3.0-or-later)

## Supported Boards

STM32F103C8 with STM32duino 3.0.0. Compiled for Blue Pill. Hardware operation is unverified.

## Description

Experimental polled G-code interpreter for STM32F103C8. Only a subset of Grbl is supported.

## Quick Start

Declare one controller, bind USART1 or Serial in setup and call tick once per loop. Check the board pin map for UART conflicts. Start with the outputs disconnected.
