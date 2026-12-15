# GRBL STM32

## Library Info

@aily-project/lib-grbl-stm32 0.0.2 by @电路砖家 (GPL-3.0-or-later)

Experimental polled G-code interpreter for STM32F103C8. Only a subset of Grbl is supported.

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|---|---|---|---|---|
| `grbl_init` | Statement | VAR(field_variable), ENABLE_MODE(dropdown), STEP_X(input_value), DIR_X(input_value), STEP_Y(input_value), DIR_Y(input_value), STEP_Z(input_value), DIR_Z(input_value), ENABLE(input_value), LIM_X(input_value), LIM_Y(input_value), LIM_Z(input_value), LASER(input_value) | `grbl_init($grbl, USE, io_pin_digi(PA0), io_pin_digi(PA3), io_pin_digi(PA1), io_pin_digi(PA4), io_pin_digi(PA2), io_pin_digi(PA5), io_pin_digi(PA6), io_pin_digi(PB10), io_pin_digi(PB11), io_pin_digi(PB12), io_pin_pwm(PA8))` | `GrblSTM32 grbl(PA0,PA3,PA1,PA4,PA2,PA5,PA6,PB10,PB11,PB12,PA8);` |
| `grbl_begin` | Statement | VAR(field_variable), PORT(dropdown), BAUD(dropdown) | `grbl_begin($grbl, USART1, "115200")` | `grbl.attachUSART1(115200);` |
| `grbl_tick` | Statement | VAR(field_variable) | `grbl_tick($grbl)` | `grbl.tick();` |
| `grbl_is_idle` | Value | VAR(field_variable) | `grbl_is_idle($grbl)` | `grbl.isIdle()` |

## Parameter Options

- ENABLE_MODE — `USE`, `BYPASS`
- PORT — `Serial`, `USART1`
- BAUD — `115200`, `9600`

## ABS Examples

```abs
arduino_setup()
    grbl_init($grbl, USE, io_pin_digi(PA0), io_pin_digi(PA3), io_pin_digi(PA1), io_pin_digi(PA4), io_pin_digi(PA2), io_pin_digi(PA5), io_pin_digi(PA6), io_pin_digi(PB10), io_pin_digi(PB11), io_pin_digi(PB12), io_pin_pwm(PA8))
    grbl_begin($grbl, USART1, "115200")
arduino_loop()
    grbl_tick($grbl)
```

## Notes

Use a single GrblSTM32 variable throughout. USE controls the active-low enable pin. BYPASS leaves it unmanaged. The available serial choices are Serial and USART1 at 9600 or 115200 baud. Use named pins because generic and Blue Pill board variants have different numbering. On generic F103C8 the default Serial can use PA2 and PA3, which conflict with the example. Select USART1 for the default pin map. Coordinate units (G20/21), absolute or incremental distance (G90/91) and motion (G0–3) can share a line. Commands outside the supported subset can fail. Coordinates use the last queued endpoint. Acknowledgements indicate queuing, not completion. The polling loop is time sensitive. Settings are volatile. Physical motion, homing and PWM have not been validated.
