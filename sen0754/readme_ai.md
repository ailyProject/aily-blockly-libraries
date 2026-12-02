# SEN0754 Ultrasonic Liquid Level Sensor

Drive a DFRobot SEN0754 ultrasonic liquid-level sensor over UART Modbus RTU at a fixed 115200 baud. Read realtime or processed empty height, convert it to liquid level, and report temperature.

## Library Info

- **Name**: @aily-project/lib-sen0754
- **Version**: 0.1.2

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
| ---------- | ---------- | ----------------------------- | ---------- | -------------- |
| `sen0754_init` | Statement | VAR(field_variable), SERIAL(dropdown), RX(field_number), TX(field_number) | `sen0754_init($liquidLevelSensor, Serial1, 16, 17)` | `HardwareSerial liquidLevelSensorSerial(1); ↵ SEN0754 liquidLevelSensor(liquidLevelSensorSerial); ↵ liquidLevelSensorSerial.begin(115200, SERIAL_8N1, 16, 17);` |
| `sen0754_set_install_height` | Statement | VAR(field_variable), HEIGHT(input_value) | `sen0754_set_install_height($liquidLevelSensor, math_number(2000))` | `liquidLevelSensor.setInstallHeight(1);` |
| `sen0754_read_realtime` | Statement | VAR(field_variable) | `sen0754_read_realtime($liquidLevelSensor)` | `liquidLevelSensor.readRealtime();` |
| `sen0754_read_processed` | Statement | VAR(field_variable) | `sen0754_read_processed($liquidLevelSensor)` | `liquidLevelSensor.readProcessed();` |
| `sen0754_get_water_level` | Value (Number) | VAR(field_variable) | `sen0754_get_water_level($liquidLevelSensor)` | `liquidLevelSensor.getWaterLevel()` |
| `sen0754_get_distance` | Value (Number) | VAR(field_variable) | `sen0754_get_distance($liquidLevelSensor)` | `liquidLevelSensor.getDistance()` |
| `sen0754_get_temperature` | Value (Number) | VAR(field_variable) | `sen0754_get_temperature($liquidLevelSensor)` | `liquidLevelSensor.getTemperature()` |
| `sen0754_is_valid` | Value (Boolean) | VAR(field_variable) | `sen0754_is_valid($liquidLevelSensor)` | `liquidLevelSensor.isValid()` |

## Parameter Options

### sen0754_init.SERIAL

| Display | Actual Value |
| ------- | ------------ |
| Serial1 (UART1) | `Serial1` |
| Serial2 (UART2) | `Serial2` |

## ABS Examples

Read the realtime value and store liquid level in a variable:

```abs
arduino_global()
    variable_define("level", int, math_number(0))

arduino_setup()
    sen0754_init($liquidLevelSensor, Serial1, 16, 17)
    sen0754_set_install_height($liquidLevelSensor, math_number(2000))

arduino_loop()
    sen0754_read_realtime($liquidLevelSensor)
    controls_if(sen0754_is_valid($liquidLevelSensor))
        variables_set($level, sen0754_get_water_level($liquidLevelSensor))
```

Use the processed value when the liquid surface is moving (a Modbus read typically returns within 100–230 ms; the filtering itself can span multiple seconds):

```abs
arduino_loop()
    sen0754_read_processed($liquidLevelSensor)
    variables_set($level, sen0754_get_distance($liquidLevelSensor))
```

## Notes

1. **Variable**: `sen0754_init($liquidLevelSensor, ...)` creates `$liquidLevelSensor` (C++ type `SEN0754`). Pass `$liquidLevelSensor` to every field_variable slot in this library.
2. Select an available hardware UART. On STM32 the generator sets RX/TX before beginning at 115200 baud; on ESP32 it passes the pins to begin().
3. One UART can attach one sensor. At most two sensors are supported (Serial1 and Serial2).
4. Board RX connects to the white sensor TX wire. Board TX connects to the yellow sensor RX wire.
5. Modbus command latency is about 15–40 ms for realtime and 100–230 ms for processed data. One library call shares a single timeout budget, default 1000 ms.
6. Water level is the installation height minus the selected empty distance. A CRC-valid frame can report −3 (no target) or −2 (interference). isValid() reports CRC/frame validity.
7. Temperature is signed, in degrees Celsius, with a register scale of 0.1 °C and a sensor resolution of 0.5 °C.
8. Use a free UART with pins mapped to that peripheral on STM32 or valid UART matrix pins on ESP32.
9. Range, signal level, denoise level, and algorithm mode must be set with Modbus write commands from the DFRobot protocol PDF. This library only covers the public realtime and processed read commands.
