# SparkFun ADXL345 accelerometer

Blockly wrapper for the SparkFun ADXL345 triple-axis accelerometer.

## Library Info
- **Name**: @aily-project/lib-sparkfun-adxl345
- **Version**: 0.0.3

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `adxl345_init` | Statement | VAR(field_input), BUS(dropdown), CS(field_number), RANGE(dropdown), RATE(dropdown) | `adxl345_init("adxl345", I2C, 10, "2", "25.0")` | `adxl345.powerOn(); ↵ adxl345.setRangeSetting(2); ↵ adxl345.setRate(25.0);` |
| `adxl345_read_axis` | Value | VAR(field_variable), AXIS(dropdown) | `adxl345_read_axis($adxl345, "0")` | `adxl345ReadAxis(adxl345, 0)` |
| `adxl345_read_g_axis` | Value | VAR(field_variable), AXIS(dropdown) | `adxl345_read_g_axis($adxl345, "0")` | `adxl345ReadGAxis(adxl345, 0)` |
| `adxl345_set_range` | Statement | VAR(field_variable), RANGE(dropdown) | `adxl345_set_range($adxl345, "2")` | `adxl345.setRangeSetting(2);` |
| `adxl345_set_rate` | Statement | VAR(field_variable), RATE(dropdown) | `adxl345_set_rate($adxl345, "25.0")` | `adxl345.setRate(25.0);` |
| `adxl345_set_activity_threshold` | Statement | VAR(field_variable), THRESHOLD(input_value) | `adxl345_set_activity_threshold($adxl345, math_number(0))` | `adxl345.setActivityThreshold(1);` |
| `adxl345_set_tap_threshold` | Statement | VAR(field_variable), THRESHOLD(input_value) | `adxl345_set_tap_threshold($adxl345, math_number(0))` | `adxl345.setTapThreshold(1);` |
| `adxl345_get_interrupt_source` | Value | VAR(field_variable) | `adxl345_get_interrupt_source($adxl345)` | `adxl345.getInterruptSource()` |
| `adxl345_interrupt_triggered` | Value | VAR(field_variable), INTERRUPTS(input_value), SOURCE(dropdown) | `adxl345_interrupt_triggered($adxl345, math_number(0), ADXL345_ACTIVITY)` | `adxl345.triggered(1, ADXL345_ACTIVITY)` |

Use `adxl345_configure_activity` after setting the threshold. Select `DC`, `AC`, or `OFF` and the participating X, Y, Z axes.

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| BUS | I2C, SPI | adxl345_init |
| RANGE | 2, 4, 8, 16 | adxl345_init, adxl345_set_range |
| RATE | 25.0, 50.0, 100.0, 200.0, 400.0 | adxl345_init |
| AXIS | 0, 1, 2 | adxl345_read_axis, adxl345_read_g_axis |
| RATE | 25.0, 50.0, 100.0, 200.0, 400.0, 800.0 | adxl345_set_rate |
| SOURCE | ADXL345_ACTIVITY, ADXL345_INACTIVITY, ADXL345_FREE_FALL, ADXL345_SINGLE_TAP, ADXL345_DOUBLE_TAP, ADXL345_DATA_READY | adxl345_interrupt_triggered |

## ABS Examples

### Basic Usage
```
arduino_setup()
    adxl345_init("adxl345", I2C, 10, "2", "25.0")
    serial_begin(Serial, 9600)

arduino_loop()
    serial_println(Serial, adxl345_read_axis($adxl345, "0"))
    time_delay(math_number(1000))
```

## Notes

1. **Variable**: `adxl345_init("varName", ...)` creates variable `$varName`; pass `$varName` directly to `field_variable` slots; use `variables_get($varName)` only for `input_value` slots.
2. **Parameter order**: ABS parameters follow `block.json` args order.
3. **Input values**: use `math_number(n)`, `text("s")`, `logic_boolean(TRUE/FALSE)`, variables, or nested value blocks.

## Interrupt output blocks

- `adxl345_route_interrupt` takes VAR, SOURCE and PIN (INT1/INT2). It preserves the enable bit for the selected source. Service any pending event before changing its route.
- `adxl345_set_interrupt_polarity` takes VAR and LEVEL (HIGH/LOW). Both pins use this polarity. Configure the MCU edge detector accordingly.

Use adxl345_set_tap_threshold with adxl345_configure_single_tap (VAR, ENABLE, X, Y, Z, DURATION). The duration input is in units of 625 µs. Read the interrupt source once and check ADXL345_SINGLE_TAP after the pulse falls.

Use adxl345_configure_double_tap with ENABLE, X/Y/Z, DURATION (625 µs), LATENCY and WINDOW (1.25 ms), and SUPPRESS. Both tap modes share threshold, axes and duration. Both timing intervals must be positive. Read INT_SOURCE once to inspect both tap bits.

Use adxl345_configure_inactivity (MODE = AC/DC/OFF, X/Y/Z, THRESHOLD in 62.5 mg units, SECONDS). All selected axes must qualify. Read the interrupt source once before testing ADXL345_INACTIVITY.

Use adxl345_configure_free_fall with ENABLE, THRESHOLD (62.5 mg per step) and DURATION (5 ms per step). All three axes must qualify. Route ADXL345_FREE_FALL and read the interrupt source once before checking the event bits.
