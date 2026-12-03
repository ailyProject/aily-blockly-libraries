# RFID card reader (Chuanglebo)

Chuanglebo RFID radio frequency card module support library reads RFID tag ID through the soft serial port and supports Arduino UNO, MEGA and other development boards.

## Library Info
- **Name**: @aily-project/lib-loborobot-rfidreader
- **Version**: 1.0.1

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `rfid_setup` | Statement | VAR(field_input), RX_PIN(dropdown), TX_PIN(dropdown), ENABLE_PIN(dropdown) | `rfid_setup("rfidReader", RX_PIN, TX_PIN, ENABLE_PIN)` | Initializes SoftwareSerial (2400 baud) and enables the reader. |
| `rfid_on_tag_read` | Hat | VAR(field_variable), TAG_VAR(field_variable), HANDLER(input_statement) | `rfid_on_tag_read($rfidReader, $tagID)` | Runs HANDLER for each different complete tag. |
| `rfid_available` | Value | VAR(field_variable) | `rfid_available($rfidReader)` | Reports a newly received frame or unread serial bytes. |
| `rfid_read_tag` | Value | VAR(field_variable) | `rfid_read_tag($rfidReader)` | `rfidReader_currentTag` |
| `rfid_enable` | Statement | VAR(field_variable), STATE(dropdown) | `rfid_enable($rfidReader, LOW)` | `digitalWrite(rfidReader_enablePin, LOW);` |

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| STATE | LOW, HIGH | rfid_enable |

## ABS Examples

### Basic Usage
```
arduino_setup()
    rfid_setup("rfidReader", RX_PIN, TX_PIN, ENABLE_PIN)
    serial_begin(Serial, 9600)

arduino_loop()
    serial_println(Serial, rfid_available($rfidReader))
    time_delay(math_number(1000))
```

## Notes

1. **Variable**: `rfid_setup("varName", ...)` creates variable `$varName`; pass `$varName` directly to `field_variable` slots; use `variables_get($varName)` only for `input_value` slots.
2. **Parameter order**: ABS parameters follow `block.json` args order.
3. **Input values**: use `math_number(n)`, `text("s")`, `logic_boolean(TRUE/FALSE)`, variables, or nested value blocks.

The serial reader uses 2400 baud, 8N1 and active-low enable. Tag frames contain LF, ten printable identifier characters and CR. A partial frame leaves the application loop responsive. The read-tag block retains the latest complete identifier and can be used without an event block.
