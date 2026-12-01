# Seeed DHT

Blockly library for Seeed DHT.

## Library Info
- **Name**: @aily-project/lib-seeed-dht
- **Version**: 1.0.2

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `dht_init` | Statement | PIN(input_value), TYPE(dropdown) | `dht_init(math_number(2), DHT11)` | `dht_sensor.begin();` |
| `dht_read_temperature` | Value | UNIT(dropdown) | `dht_read_temperature(C)` | `dht_sensor.readTemperature(false)` |
| `dht_read_humidity` | Value | (none) | `dht_read_humidity()` | `dht_sensor.readHumidity()` |

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| TYPE | DHT11, DHT22, DHT10 | dht_init |
| UNIT | C, F | dht_read_temperature |

## ABS Examples

### Basic Usage
```
arduino_setup()
    dht_init(math_number(2), DHT11)
    serial_begin(Serial, 9600)

arduino_loop()
    serial_println(Serial, dht_read_temperature(C))
    time_delay(math_number(1000))
```

## Notes

1. **Parameter order**: ABS parameters follow `block.json` args order.
2. **Input values**: use `math_number(n)`, `text("s")`, `logic_boolean(TRUE/FALSE)`, variables, or nested value blocks.

## DHT10 over I²C

Select DHT10 in the initialization block. The generator starts the default Wire bus and constructs the sensor with `DHT dht_sensor(DHT10)`. The PIN input applies to DHT11 and DHT22. In Coder, call `Wire.begin()` before `dht_sensor.begin()`.

The DHT10 uses I²C address 0x38. On a bare four-pin sensor, connect VDD, SDA, GND and SCL in pin order, with external pull-ups on both bus lines. A conversion takes at least 75 ms. The driver checks the returned busy and calibration flags before using the six-byte data frame. An unavailable measurement returns NaN from the temperature and humidity getters. A later read retries initialization after reconnection.
