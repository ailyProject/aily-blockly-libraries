# SparkFun VKey Voltage Keypad

Blockly wrapper for the SparkFun VKey voltage-based analog keypad.

## Library Info
- **Name**: @aily-project/lib-sparkfun-vkey
- **Version**: 0.0.2

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `vkey_init` | Statement | VAR(field_input), PIN(input_value) | `vkey_init("keypad", math_number(2))` | `VKey keypad(1);` |
| `vkey_read_key` | Value | VAR(field_variable) | `vkey_read_key($keypad)` | `keypad.getKey()` |

## ABS Examples

### Basic Usage
```
arduino_setup()
    vkey_init("keypad", math_number(2))
    serial_begin(Serial, 9600)

arduino_loop()
    serial_println(Serial, vkey_read_key($keypad))
    time_delay(math_number(1000))
```

## Notes

1. **Variable**: `vkey_init("varName", ...)` creates variable `$varName`; pass `$varName` directly to `field_variable` slots; use `variables_get($varName)` only for `input_value` slots.
2. **Parameter order**: ABS parameters follow `block.json` args order.
3. **Input values**: use `math_number(n)`, `text("s")`, `logic_boolean(TRUE/FALSE)`, variables, or nested value blocks.

The initialization block selects the keypad reference (3.3 V or 5 V). Match it to the supply used for the keypad. ESP32 reads calibrated millivolts. Other targets use the original driver and require a 10-bit ADC reading referenced to the selected supply. The read block returns 0 when idle and 1–12 for a pressed key.
