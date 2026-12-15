# Gravity Peristaltic Pump V2

DFRobot Gravity Peristaltic Pump V2 (DFR1261) library: servo PPM drive with timed constant-speed run, timed and volumetric pumping, EEPROM flow-rate calibration and non-blocking task progress.

## Library Info

- **Name**: @aily-project/lib-df-peristaltic-pump-v2
- **Version**: 0.1.1
- **Upstream driver**: `src/DFRobot_PeristalticPump_V2/DFRobot_PeristalticPump_V2.h` (DFRobot, MIT)
- **Dependency**: `@aily-project/lib-servo` 1.0.0 supplies `Servo.h` on AVR and ESP32

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `pump_init` | Statement | NAME(field_input), PIN(dropdown) | `pump_init("pump", "12")` | `#include "DFRobot_PeristalticPump_V2.h"` ↵ `volatile bool ailyPumpFinished_pump = true;` ↵ `volatile float ailyPumpVolume_pump = 0.0f;` ↵ `volatile float ailyPumpRunTime_pump = 0.0f;` ↵ `DFRobot_PeristalticPump_V2 pump(12);` ↵ setup: `pump.begin();` ↵ `pump.setPumpRunDoneCallback(ailyPumpRunDone_pump);` ↵ `pump.setTimerPumpCallback(ailyPumpProgress_pump, 50);` ↵ `pump.setVolumePumpCallback(ailyPumpProgress_pump, 50);` |
| `pump_update` | Statement | NAME(field_variable) | `pump_update($pump)` | `pump.updatePumpStatus();` |
| `pump_start_run` | Value | NAME(field_variable), SPEED(input_value), TIME(input_value) | `pump_start_run($pump, math_number(180), math_number(3000))` | `(ailyPumpStartRun(pump, (uint8_t)180, (unsigned long)3000, ailyPumpFinished_pump))` |
| `pump_start_timer` | Value | NAME(field_variable), TIME(input_value) | `pump_start_timer($pump, math_number(2000))` | `(ailyPumpStartTimer(pump, (unsigned long)2000, ailyPumpVolume_pump, ailyPumpFinished_pump))` |
| `pump_start_volume` | Value | NAME(field_variable), VOLUME(input_value) | `pump_start_volume($pump, math_number(50))` | `(ailyPumpStartVolume(pump, (float)50, ailyPumpRunTime_pump, ailyPumpFinished_pump))` |
| `pump_stop` | Statement | NAME(field_variable) | `pump_stop($pump)` | `pump.stopPump();` |
| `pump_is_finished` | Value | NAME(field_variable) | `pump_is_finished($pump)` | `(ailyPumpFinished_pump)` |
| `pump_volume` | Value | NAME(field_variable) | `pump_volume($pump)` | `(ailyPumpVolume_pump)` |
| `pump_planned_runtime` | Value | NAME(field_variable) | `pump_planned_runtime($pump)` | `(ailyPumpRunTime_pump)` |
| `pump_calibrate` | Value | NAME(field_variable), VOLUME(input_value) | `pump_calibrate($pump, math_number(120))` | `(ailyPumpCalibrate(pump, (float)120))` |

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| PIN | board digital pin values | pump_init; from `${board.digitalPins}`, outputs the servo PPM signal |
| SPEED | any 0-180 expression | pump_start_run; 0 full reverse, 90 stop, 180 full forward |
| TIME | any millisecond expression | pump_start_run and pump_start_timer |
| VOLUME | any millilitre expression | pump_start_volume target volume, pump_calibrate measured volume |

## ABS Examples

### Volumetric pumping with calibration

```abs
arduino_global()
arduino_setup()
    serial_begin(Serial, "115200")
    pump_init("pump", "12")
    serial_println(Serial, pump_calibrate($pump, math_number(120)))
arduino_loop()
    pump_update($pump)
    serial_println(Serial, pump_start_volume($pump, math_number(50)))
    time_delay(math_number(1000))
    serial_println(Serial, pump_volume($pump))
    serial_println(Serial, pump_is_finished($pump))
    serial_println(Serial, pump_planned_runtime($pump))
```

### Constant-speed run with manual stop

```abs
arduino_global()
arduino_setup()
    pump_init("pump", "12")
arduino_loop()
    pump_update($pump)
    serial_println(Serial, pump_start_run($pump, math_number(180), math_number(5000)))
    time_delay(math_number(2000))
    pump_stop($pump)
```

## Notes

1. **Created model**: `pump_init` creates the `PeristalticPump` variable `$pump`. In setup, `begin()` initializes EEPROM on ESP32, attaches the output at 50 Hz with a 500–2500 µs pulse range and loads calibration. The block then registers the run-done and 50 ms progress callbacks.
2. **Required loop call**: `pump_update` must run repeatedly in `arduino_loop()`. `pump_start_run`, `pump_start_timer` and `pump_start_volume` are non-blocking; task advance, automatic stop and progress callbacks all depend on `updatePumpStatus()`. Without it the pump keeps running.
3. **Task state**: `ailyPumpFinished_<name>` becomes false after a successful start and true after a normal finish or `pump_stop`. A failed start returns false and leaves the flag unchanged.
4. **Progress values**: `ailyPumpVolume_<name>` is refreshed by the 50 ms callback and only advances for timed and volumetric tasks; `pump_start_run` never updates it. `ailyPumpRunTime_<name>` holds the predicted seconds and is written only when a volumetric task starts successfully.
5. **Calibration**: `pump_calibrate` is blocking. It runs the pump at full speed for `CALIBRATION_TIME` (15 s), computes flow rate from the measured volume, writes it to `FLOW_RATE_ADDRESS` (0x24) and commits EEPROM. Prime the tubing and measure a separate 15-second run first. The calibration run dispenses additional liquid. All instances share EEPROM address 0x24. Until calibration succeeds, `pump_start_timer` and `pump_start_volume` return false because `loadCalData()` fails.
6. **Concurrency**: starting a task while another runs is rejected with false. Call `pump_stop` first to switch tasks.
7. **Hardware**: the pump body needs its own DC 12V supply; the signal pin only carries the PPM waveform. Choose an output pin that supports the servo signal.
8. **Verified**: block structure and ABS documentation syntax pass the local validators, and a program using all 10 blocks compiles for Arduino Uno and ESP32-S3 with the Aily Servo dependency. Not verified: real pump speed, flow accuracy, calibration accuracy and 12V behaviour.
