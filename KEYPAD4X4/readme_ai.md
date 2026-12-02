# keyboard matrix library

Passive 4×4 matrix keypad for Arduino GPIO. The eight inputs are four row pins followed by four column pins.

## Library Info
- **Name**: @aily-project/lib-keypad
- **Version**: 0.0.2

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `keypad_initialize` | Statement | ROW1(input_value), ROW2(input_value), ROW3(input_value), ROW4(input_value), COL1(input_value), COL2(input_value), COL3(input_value), COL4(input_value) | `keypad_initialize(math_number(1), math_number(2), math_number(3), math_number(4), math_number(5), math_number(6), math_number(7), math_number(8))` | `keypad_initalize(keypadPins);` |
| `keypad_getkey` | Value | (none) | `keypad_getkey()` | `keypad_getkey()` |
| `keypad_delete` | Statement | (none) | `keypad_delete()` | `keypad_delete();` |

## ABS Examples

### Basic Usage
```
arduino_setup()
    keypad_initialize(math_number(1), math_number(2), math_number(3), math_number(4), math_number(5), math_number(6), math_number(7), math_number(8))
    serial_begin(Serial, 9600)

arduino_loop()
    serial_println(Serial, keypad_getkey())
    time_delay(math_number(1000))
```

## Notes

1. **Parameter order**: ABS parameters follow `block.json` args order.
2. **Input values**: use `math_number(n)`, `text("s")`, `logic_boolean(TRUE/FALSE)`, variables, or nested value blocks.

Version 0.0.2 uses SimpleKeypad 1.0.0 to scan the physical contacts. Choose eight distinct GPIO pins. The default row labels are `123A`, `456B`, `789C`, and `*0#D`. Read returns a one-character String while a single key is held and an empty String after release. Delete releases all eight pins to input mode. Initializing again releases the previous pins first. An incomplete or repeated pin assignment leaves the keypad idle.
