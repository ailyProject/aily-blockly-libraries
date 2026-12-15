# FP01 Face & Palm Vein Sensor

DFRobot FP01 offline AI vision sensor (SEN0736) library: enroll, recognize and manage 3D liveness face and palm vein users over a 115200 baud UART; all matching runs inside the module.

## Library Info

- **Name**: @aily-project/lib-df-fp01-biometric
- **Version**: 0.1.1
- **Upstream driver**: `src/DFRobot_Biometric/DFRobot_Biometric.h` (DFRobot, MIT)

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `fp01_init` | Statement | NAME(field_input), SERIAL(dropdown), RX(dropdown), TX(dropdown) | `fp01_init("fp01", Serial2, "16", "17")` | `#include "DFRobot_Biometric.h"` ↵ `DFRobot_Biometric fp01(Serial2);` ↵ setup: `Serial2.begin(115200, SERIAL_8N1, 16, 17);` ↵ `delay(2000);` |
| `fp01_is_ready` | Value | NAME(field_variable) | `fp01_is_ready($fp01)` | `(fp01.checkState())` |
| `fp01_wait_ready` | Value | NAME(field_variable), TIMEOUT(input_value) | `fp01_wait_ready($fp01, math_number(10000))` | `(ailyFp01WaitReady(fp01, 10000))` |
| `fp01_enroll` | Value | NAME(field_variable), KIND(dropdown), USER_NAME(input_value), ROLE(dropdown) | `fp01_enroll($fp01, 1, text("face1"), 0)` | `(ailyFp01Enroll(fp01, 1, "face1", 0))` |
| `fp01_last_enroll_id` | Value | (none) | `fp01_last_enroll_id()` | `(ailyFp01LastId)` |
| `fp01_recognize` | Value | NAME(field_variable) | `fp01_recognize($fp01)` | `(ailyFp01Recognize(fp01))` |
| `fp01_recognized_id` | Value | (none) | `fp01_recognized_id()` | `(ailyFp01User.id)` |
| `fp01_recognized_name` | Value | (none) | `fp01_recognized_name()` | `String(ailyFp01User.userName)` |
| `fp01_recognized_is_admin` | Value | (none) | `fp01_recognized_is_admin()` | `(ailyFp01User.isAdmin == DFRobot_Biometric::eRoleAdmin)` |
| `fp01_recognized_is_face` | Value | (none) | `fp01_recognized_is_face()` | `(ailyFp01User.kind == DFRobot_Biometric::eFaceUser)` |
| `fp01_face_count` | Value | NAME(field_variable) | `fp01_face_count($fp01)` | `(fp01.getAllNumsFaceUserIDs())` |
| `fp01_palm_count` | Value | NAME(field_variable) | `fp01_palm_count($fp01)` | `(fp01.getAllNumsPalmUserIDs())` |
| `fp01_face_ids` | Value | NAME(field_variable) | `fp01_face_ids($fp01)` | `(ailyFp01FaceIds(fp01))` |
| `fp01_delete_user` | Value | NAME(field_variable), USER_ID(input_value) | `fp01_delete_user($fp01, math_number(3))` | `(fp01.deleteUser(3) == 1)` |
| `fp01_delete_all` | Value | NAME(field_variable) | `fp01_delete_all($fp01)` | `(fp01.deleteAllUser() == 1)` |
| `fp01_set_led` | Value | NAME(field_variable), COLOR(dropdown), STATE(dropdown) | `fp01_set_led($fp01, 0, 0)` | `(fp01.ledColor(0, 0) == 1)` |

## Parameter Options

| Parameter | Values | Description |
|-----------|--------|-------------|
| SERIAL | Serial, Serial1, Serial2 | fp01_init; from `${board.serialPort}` |
| RX, TX | board digital pin values | fp01_init; from `${board.digitalPins}`, ignored when SERIAL is the USB CDC `Serial` |
| KIND | 1, 2 | fp01_enroll; 1 face, 2 palm vein |
| ROLE | 0, 1 | fp01_enroll; 0 normal user, 1 administrator |
| COLOR | 0, 1, 2 | fp01_set_led; 0 green, 1 red, 2 white |
| STATE | 0, 1 | fp01_set_led; 0 on, 1 off |

## ABS Examples

### Enroll then recognize

```abs
arduino_global()
arduino_setup()
    serial_begin(Serial, "115200")
    fp01_init("fp01", Serial2, "16", "17")
    serial_println(Serial, fp01_wait_ready($fp01, math_number(10000)))
    serial_println(Serial, fp01_enroll($fp01, 1, text("face1"), 0))
    serial_println(Serial, fp01_last_enroll_id())
arduino_loop()
    serial_println(Serial, fp01_recognize($fp01))
    serial_println(Serial, fp01_recognized_id())
    serial_println(Serial, fp01_recognized_name())
    serial_println(Serial, fp01_recognized_is_face())
    time_delay(math_number(3000))
```

### User maintenance

```abs
arduino_global()
arduino_setup()
    serial_begin(Serial, "115200")
    fp01_init("fp01", Serial2, "16", "17")
    serial_println(Serial, fp01_set_led($fp01, 0, 0))
    serial_println(Serial, fp01_delete_user($fp01, math_number(3)))
    serial_println(Serial, fp01_delete_all($fp01))
arduino_loop()
    serial_println(Serial, fp01_face_count($fp01))
    serial_println(Serial, fp01_face_ids($fp01))
    time_delay(math_number(2000))
```

## Notes

1. **Created model**: `fp01_init` creates the `FP01` variable `$fp01`; operations that communicate with the module select it through a `field_variable` slot. Initialization is required and cannot be replaced by a reference.
2. **Blocking calls**: `fp01_enroll` waits up to about 11 s and `fp01_recognize` about 10 s for the module reply. `fp01_wait_ready`, `fp01_face_ids`, `fp01_delete_user`, `fp01_delete_all`, `fp01_face_count` and `fp01_palm_count` also block on the UART. Do not call them from a timing-critical loop.
3. **Shared state**: `ailyFp01LastId` and `ailyFp01User` are generated globals shared by all FP01 objects. `fp01_last_enroll_id` only updates when `fp01_enroll` returns 1; `fp01_recognized_*` blocks return the previous result until `fp01_recognize` runs again.
4. **Return codes**: enrollment accepts text literals and Arduino `String` values of 1–32 bytes. `fp01_enroll` returns 1 success, 2 already exists, 3 timeout, -1 no response, -2 invalid parameter. `fp01_recognize` returns 1 success, 2 timeout, 3 not found, -1 no response.
5. **Limits**: `fp01_face_ids` returns the first 50 comma-separated IDs or fewer if the list is shorter. The driver checks the entire response, including IDs beyond the first 50. An empty list or a failed request returns an empty string. `fp01_face_count` and `fp01_palm_count` return -1 when the module does not respond.
6. **UART**: the baud rate is fixed at 115200. Selecting `Serial` (USB CDC) skips the RX/TX pins; hardware UARTs get `begin(115200, SERIAL_8N1, RX, TX)` on ESP32 and plain `begin(115200)` elsewhere.
7. **Verified**: block structure and ABS documentation syntax pass the local validators, and a program using all 16 blocks compiles for Arduino Uno and ESP32-S3. Not verified: enrollment and recognition behavior on real hardware.
