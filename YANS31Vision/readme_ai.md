# YANS31Vision

UART vision module control.

## Library Info
- **Name**: @aily-project/lib-yans31vision
- **Version**: 1.0.0

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|---|---|---|---|---|
| `yans31_init` | Statement | VAR(field_input), SERIAL(dropdown) | `yans31_init("vision", Serial1)` | `vision.begin(SERIAL);` |
| `yans31_mode` | Statement | VAR(field_variable), MODE(dropdown) | `yans31_mode($vision, YV_MODE_FACE)` | `vision.setMode(YV_MODE_FACE);` |
| `yans31_request` | Value (Boolean) | VAR(field_variable) | `yans31_request($vision)` | `vision.request()` |
| `yans31_available` | Value (Boolean) | VAR(field_variable) | `yans31_available($vision)` | `vision.available()` |
| `yans31_poll` | Statement | VAR(field_variable) | `yans31_poll($vision)` | `vision.poll();` |
| `yans31_count` | Value (Number) | VAR(field_variable) | `yans31_count($vision)` | `vision.count()` |
| `yans31_ping` | Value (Boolean) | VAR(field_variable) | `yans31_ping($vision)` | `vision.ping()` |
| `yans31_status` | Value (Number) | VAR(field_variable) | `yans31_status($vision)` | `vision.lastStatus()` |
| `yans31_result_mode` | Value (Number) | VAR(field_variable) | `yans31_result_mode($vision)` | `vision.resultMode()` |
| `yans31_seq` | Value (Number) | VAR(field_variable) | `yans31_seq($vision)` | `vision.resultSeq()` |
| `yans31_line_request` | Value (Boolean) | VAR(field_variable) | `yans31_line_request($vision)` | `vision.requestLine()` |
| `yans31_line_available` | Value (Boolean) | VAR(field_variable) | `yans31_line_available($vision)` | `vision.lineAvailable()` |
| `yans31_xz_available` | Value (Boolean) | VAR(field_variable) | `yans31_xz_available($vision)` | `vision.xiaozhiAvailable()` |
| `yans31_xz_count` | Value (Number) | VAR(field_variable) | `yans31_xz_count($vision)` | `vision.xiaozhiCount()` |
| `yans31_xz_line` | Value (String) | VAR(field_variable) | `yans31_xz_line($vision)` | `vision.xiaozhiLine()` |
| `yans31_rebooted` | Value (Boolean) | VAR(field_variable) | `yans31_rebooted($vision)` | `vision.rebooted()` |
| `yans31_result` | Value (Number) | VAR(field_variable), INDEX(input_value), PROPERTY(dropdown) | `yans31_result($vision, math_number(0), x)` | `vision.result(0).x` |
| `yans31_name` | Value (String) | VAR(field_variable), INDEX(input_value) | `yans31_name($vision, math_number(0))` | `String(vision.result(0).name)` |
| `yans31_target` | Statement | VAR(field_variable), TARGET(dropdown) | `yans31_target($vision, YV_COCO_ALL)` | `vision.setTarget(YV_COCO_ALL);` |
| `yans31_score` | Statement | VAR(field_variable), SCORE(input_value) | `yans31_score($vision, math_number(50))` | `vision.setMinScore(0);` |
| `yans31_push` | Statement | VAR(field_variable), ON(dropdown) | `yans31_push($vision, true)` | `vision.setPush(true);` |
| `yans31_line_push` | Statement | VAR(field_variable), ON(dropdown) | `yans31_line_push($vision, true)` | `vision.setLinePush(true);` |
| `yans31_fast` | Statement | VAR(field_variable), ON(dropdown) | `yans31_fast($vision, true)` | `vision.setFastFps(true);` |
| `yans31_exposure` | Statement | VAR(field_variable), EV(input_value) | `yans31_exposure($vision, math_number(0))` | `vision.setExposure(0);` |
| `yans31_timeout` | Statement | VAR(field_variable), MS(input_value) | `yans31_timeout($vision, math_number(500))` | `vision.setTimeout(1000);` |
| `yans31_enroll` | Value (Number) | VAR(field_variable), NAME(input_value) | `yans31_enroll($vision, text("Alice"))` | `vision.enrollFace(String("value").c_str())` |
| `yans31_delete` | Statement | VAR(field_variable), ID(input_value) | `yans31_delete($vision, math_number(0))` | `vision.deleteFace(0);` |
| `yans31_clear_faces` | Statement | VAR(field_variable) | `yans31_clear_faces($vision)` | `vision.clearFaces();` |
| `yans31_enroll_id` | Value (Number) | VAR(field_variable) | `yans31_enroll_id($vision)` | `vision.lastEnrollId()` |
| `yans31_qr` | Value (String) | VAR(field_variable) | `yans31_qr($vision)` | `yans31QR(vision)` |
| `yans31_face_name` | Value (String) | VAR(field_variable), ID(input_value) | `yans31_face_name($vision, math_number(1))` | `yans31FaceName(vision, 0)` |
| `yans31_line_set` | Statement | VAR(field_variable), COLOR(dropdown), THRESHOLD(input_value) | `yans31_line_set($vision, YV_LINE_DARK, math_number(0))` | `vision.setLine(YV_LINE_DARK, 0);` |
| `yans31_line_fresh` | Value (Boolean) | VAR(field_variable), AGE(input_value) | `yans31_line_fresh($vision, math_number(150))` | `vision.lineFresh(0)` |
| `yans31_line_value` | Value (Number) | VAR(field_variable), PROPERTY(dropdown) | `yans31_line_value($vision, offset)` | `vision.line().offset` |
| `yans31_xz_object` | Value (String) | VAR(field_variable), INDEX(input_value) | `yans31_xz_object($vision, math_number(0))` | `String(vision.xiaozhiObject(0))` |
| `yans31_xz_has` | Value (Boolean) | VAR(field_variable), WORD(input_value) | `yans31_xz_has($vision, text("cup"))` | `vision.xiaozhiHas(String("value").c_str())` |
| `yans31_gesture_id` | Value (Number) | ID(dropdown) | `yans31_gesture_id(YV_GESTURE_ONE)` | `YV_GESTURE_ONE` |
| `yans31_color_id` | Value (Number) | ID(dropdown) | `yans31_color_id(YV_COLOR_RED)` | `YV_COLOR_RED` |

| `yans31_attach_result` | Value (Boolean) | VAR(field_variable), SERIAL(dropdown) | `yans31_attach_result($vision, Serial1)` | `vision.begin(SERIAL)` |
| `yans31_version` | Value (Number) | VAR(field_variable), PART(dropdown) | `yans31_version($vision, protocolVersion)` | `vision.protocolVersion()` |
| `yans31_status_read` | Value (Boolean) | VAR(field_variable) | `yans31_status_read($vision)` | `vision.getStatus(yans31_status_vision)` |
| `yans31_status_value` | Value (Number) | VAR(field_variable), PROPERTY(dropdown) | `yans31_status_value($vision, mode)` | `yans31_status_vision.mode` |
| `yans31_mode_wait` | Value (Boolean) | VAR(field_variable), MODE(dropdown), WAIT(input_value) | `yans31_mode_wait($vision, YV_MODE_FACE, math_number(8000))` | `vision.setMode(YV_MODE_FACE, 0)` |
| `yans31_target_result` | Value (Boolean) | VAR(field_variable), ID(input_value) | `yans31_target_result($vision, math_number(255))` | `vision.setTarget(0)` |
| `yans31_score_result` | Value (Boolean) | VAR(field_variable), SCORE(input_value) | `yans31_score_result($vision, math_number(50))` | `vision.setMinScore(0)` |
| `yans31_exposure_result` | Value (Boolean) | VAR(field_variable), EV(input_value) | `yans31_exposure_result($vision, math_number(0))` | `vision.setExposure(0)` |
| `yans31_push_result` | Value (Boolean) | VAR(field_variable), ON(dropdown) | `yans31_push_result($vision, true)` | `vision.setPush(true)` |
| `yans31_fast_result` | Value (Boolean) | VAR(field_variable), ON(dropdown) | `yans31_fast_result($vision, true)` | `vision.setFastFps(true)` |
| `yans31_line_push_result` | Value (Boolean) | VAR(field_variable), ON(dropdown) | `yans31_line_push_result($vision, true)` | `vision.setLinePush(true)` |
| `yans31_line_set_result` | Value (Boolean) | VAR(field_variable), COLOR(input_value), THRESHOLD(input_value) | `yans31_line_set_result($vision, math_number(0), math_number(0))` | `vision.setLine(0, 0)` |
| `yans31_enroll_wait` | Value (Number) | VAR(field_variable), NAME(input_value), WAIT(input_value) | `yans31_enroll_wait($vision, text("Alice"), math_number(5000))` | `vision.enrollFace(String("value").c_str(), 0)` |
| `yans31_delete_wait` | Value (Boolean) | VAR(field_variable), ID(input_value), WAIT(input_value) | `yans31_delete_wait($vision, math_number(0), math_number(5000))` | `vision.deleteFace(0, 0)` |
| `yans31_clear_wait` | Value (Boolean) | VAR(field_variable), WAIT(input_value) | `yans31_clear_wait($vision, math_number(5000))` | `vision.clearFaces(0)` |
| `yans31_faces_list` | Value (Number) | VAR(field_variable), MAX(input_value) | `yans31_faces_list($vision, math_number(100))` | `vision.listFaces(yans31_faces_vision, (uint8_t)constrain(0, 0, 100))` |
| `yans31_faces_id` | Value (Number) | VAR(field_variable), INDEX(input_value) | `yans31_faces_id($vision, math_number(0))` | `yans31_faces_vision[(uint8_t)constrain(0, 0, 99)]` |
| `yans31_qr_read` | Value (Boolean) | VAR(field_variable) | `yans31_qr_read($vision)` | `vision.getQRText(yans31_qr_vision, sizeof(yans31_qr_vision), &yans31_qr_age_vision)` |
| `yans31_qr_cached` | Value (String) | VAR(field_variable) | `yans31_qr_cached($vision)` | `String(yans31_qr_vision)` |
| `yans31_qr_age` | Value (Number) | VAR(field_variable) | `yans31_qr_age($vision)` | `yans31_qr_age_vision` |
| `yans31_face_name_read` | Value (Boolean) | VAR(field_variable), ID(input_value) | `yans31_face_name_read($vision, math_number(1))` | `vision.getFaceName(0, yans31_face_buffer_vision, YV_NAME_LEN)` |
| `yans31_band_found` | Value (Boolean) | VAR(field_variable), BAND(input_value) | `yans31_band_found($vision, math_number(0))` | `(vision.lineBand(0) != nullptr)` |
| `yans31_band_value` | Value (Number) | VAR(field_variable), BAND(input_value), PROPERTY(dropdown) | `yans31_band_value($vision, math_number(0), x)` | `yans31_band_x(vision, 0)` |
| `yans31_config_reset` | Statement | VAR(field_variable) | `yans31_config_reset($vision)` | `yans31_config_vision = YVLineConfig();` |
| `yans31_config_set` | Statement | VAR(field_variable), PROPERTY(dropdown), VALUE(input_value) | `yans31_config_set($vision, color, math_number(0))` | `yans31_config_vision.color = 0;` |
| `yans31_config_value` | Value (Number) | VAR(field_variable), PROPERTY(dropdown) | `yans31_config_value($vision, color)` | `yans31_config_vision.color` |
| `yans31_config_send` | Value (Boolean) | VAR(field_variable) | `yans31_config_send($vision)` | `vision.setLineConfig(yans31_config_vision)` |
| `yans31_config_read` | Value (Boolean) | VAR(field_variable) | `yans31_config_read($vision)` | `vision.getLineConfig(yans31_config_vision)` |
| `yans31_baud_set` | Value (Boolean) | VAR(field_variable), BAUD(dropdown), WAIT(dropdown) | `yans31_baud_set($vision, YV_BAUD_9600, true)` | `vision.setBaud(YV_BAUD_9600, true)` |
| `yans31_baud_value` | Value (Number) | INDEX(input_value) | `yans31_baud_value(math_number(4))` | `YANS31Vision::baudValue(0)` |
| `yans31_baud_index` | Value (Number) | BAUD(input_value) | `yans31_baud_index(math_number(115200))` | `YANS31Vision::baudIndex(9600)` |
| `yans31_coco_id_of` | Value (Number) | WORD(input_value) | `yans31_coco_id_of(text("cup"))` | `YANS31Vision::cocoIdOf(String("value").c_str())` |
| `yans31_label` | Value (String) | KIND(dropdown), ID(input_value) | `yans31_label(cocoName, math_number(0))` | `String(YANS31Vision::cocoName(0))` |
| `yans31_coco_name_buffer` | Value (Boolean) | VAR(field_variable), ID(input_value) | `yans31_coco_name_buffer($vision, math_number(0))` | `YANS31Vision::cocoName(0, yans31_qr_vision, sizeof(yans31_qr_vision))` |
| `yans31_event_bind` | Statement | VAR(field_variable), DO(input_statement) | `yans31_event_bind($vision)` | `vision.onEvent(yans31_event_handler_vision);` |
| `yans31_event_unbind` | Statement | VAR(field_variable) | `yans31_event_unbind($vision)` | `vision.onEvent(nullptr);` |
| `yans31_event_value` | Value (Number) | VAR(field_variable), PROPERTY(dropdown) | `yans31_event_value($vision, event)` | `yans31_event_vision` |
| `yans31_connect` | Statement | VAR(field_variable), SERIAL(dropdown), BAUD(input_value), DO(input_statement) | `yans31_connect($vision, Serial1, math_number(115200))` | `yans31_connected_vision = vision.connect(SERIAL, yans31_reopen_vision, 9600);` |
| `yans31_connect_baud` | Value (Number) | VAR(field_variable) | `yans31_connect_baud($vision)` | `yans31_connect_baud_vision` |
| `yans31_connected` | Value (Boolean) | VAR(field_variable) | `yans31_connected($vision)` | `yans31_connected_vision` |
| `yans31_constant` | Value (Number) | VALUE(dropdown) | `yans31_constant(YV_MODE_FACE)` | `YV_MODE_FACE` |

| `yans31_face_name_cached` | Value (String) | VAR(field_variable) | `yans31_face_name_cached($vision)` | `String(yans31_face_buffer_vision)` |

## Parameter Options
- `yans31_init.SERIAL`: ${board.serialPort}.
- `yans31_mode.MODE`: `YV_MODE_FACE`, `YV_MODE_HAND`, `YV_MODE_CAT`, `YV_MODE_DOG`, `YV_MODE_COCO`, `YV_MODE_COLOR`, `YV_MODE_QR`, `YV_MODE_LINE`.
- `yans31_result.PROPERTY`: `x`, `y`, `w`, `h`, `id`, `score`, `centerX()`, `centerY()`.
- `yans31_target.TARGET`: `YV_COCO_ALL`, `YV_COCO_PERSON`, `YV_COCO_BICYCLE`, `YV_COCO_CAR`, `YV_COCO_MOTORBIKE`, `YV_COCO_AEROPLANE`, `YV_COCO_BUS`, `YV_COCO_TRAIN`, `YV_COCO_TRUCK`, `YV_COCO_BOAT`, `YV_COCO_TRAFFIC_LIGHT`, `YV_COCO_FIRE_HYDRANT`, `YV_COCO_STOP_SIGN`, `YV_COCO_PARKING_METER`, `YV_COCO_BENCH`, `YV_COCO_BIRD`, `YV_COCO_CAT`, `YV_COCO_DOG`, `YV_COCO_HORSE`, `YV_COCO_SHEEP`, `YV_COCO_COW`, `YV_COCO_ELEPHANT`, `YV_COCO_BEAR`, `YV_COCO_ZEBRA`, `YV_COCO_GIRAFFE`, `YV_COCO_BACKPACK`, `YV_COCO_UMBRELLA`, `YV_COCO_HANDBAG`, `YV_COCO_TIE`, `YV_COCO_SUITCASE`, `YV_COCO_FRISBEE`, `YV_COCO_SKIS`, `YV_COCO_SNOWBOARD`, `YV_COCO_SPORTS_BALL`, `YV_COCO_KITE`, `YV_COCO_BASEBALL_BAT`, `YV_COCO_BASEBALL_GLOVE`, `YV_COCO_SKATEBOARD`, `YV_COCO_SURFBOARD`, `YV_COCO_TENNIS_RACKET`, `YV_COCO_BOTTLE`, `YV_COCO_WINE_GLASS`, `YV_COCO_CUP`, `YV_COCO_FORK`, `YV_COCO_KNIFE`, `YV_COCO_SPOON`, `YV_COCO_BOWL`, `YV_COCO_BANANA`, `YV_COCO_APPLE`, `YV_COCO_SANDWICH`, `YV_COCO_ORANGE`, `YV_COCO_BROCCOLI`, `YV_COCO_CARROT`, `YV_COCO_HOT_DOG`, `YV_COCO_PIZZA`, `YV_COCO_DONUT`, `YV_COCO_CAKE`, `YV_COCO_CHAIR`, `YV_COCO_SOFA`, `YV_COCO_POTTEDPLANT`, `YV_COCO_BED`, `YV_COCO_DININGTABLE`, `YV_COCO_TOILET`, `YV_COCO_TVMONITOR`, `YV_COCO_LAPTOP`, `YV_COCO_MOUSE`, `YV_COCO_REMOTE`, `YV_COCO_KEYBOARD`, `YV_COCO_CELL_PHONE`, `YV_COCO_MICROWAVE`, `YV_COCO_OVEN`, `YV_COCO_TOASTER`, `YV_COCO_SINK`, `YV_COCO_REFRIGERATOR`, `YV_COCO_BOOK`, `YV_COCO_CLOCK`, `YV_COCO_VASE`, `YV_COCO_SCISSORS`, `YV_COCO_TEDDY_BEAR`, `YV_COCO_HAIR_DRIER`, `YV_COCO_TOOTHBRUSH`.
- `yans31_push.ON`: `true`, `false`.
- `yans31_line_push.ON`: `true`, `false`.
- `yans31_fast.ON`: `true`, `false`.
- `yans31_line_set.COLOR`: `YV_LINE_DARK`, `YV_LINE_LIGHT`, `YV_LINE_RED`, `YV_LINE_YELLOW`, `YV_LINE_GREEN`, `YV_LINE_BLUE`.
- `yans31_line_value.PROPERTY`: `offset`, `heading`, `bend`, `quality`, `ageMs`, `flags`, `nearX`, `midX`, `farX`, `width`, `validMask`, `seq`, `candidates`, `processingUs`, `framePeriodMs`.
- `yans31_gesture_id.ID`: `YV_GESTURE_ONE`, `YV_GESTURE_TWO`, `YV_GESTURE_THREE`, `YV_GESTURE_FOUR`, `YV_GESTURE_FIVE`, `YV_GESTURE_LIKE`, `YV_GESTURE_OK`, `YV_GESTURE_NO_GESTURE`, `YV_GESTURE_CALL`, `YV_GESTURE_DISLIKE`, `YV_GESTURE_NO_HAND`.
- `yans31_color_id.ID`: `YV_COLOR_RED`, `YV_COLOR_ORANGE`, `YV_COLOR_YELLOW`, `YV_COLOR_GREEN`, `YV_COLOR_CYAN`, `YV_COLOR_BLUE`, `YV_COLOR_PURPLE`.

## ABS Examples
```abs
arduino_setup()
    serial_begin(Serial1, 115200)
    yans31_init("vision", Serial1)
    yans31_mode($vision, YV_MODE_COCO)
arduino_loop()
    yans31_poll($vision)
```

## Notes
1. Initialize the serial port before yans31_init. Use core serial blocks or a SoftwareSerial object with its own begin before attaching it. ESP32 RX/TX assignment belongs to serial initialization; no pins are hardcoded by this library. Select a real board serial port, avoid sharing it with debug prints.
2. Initialization creates typed variable $vision. Every method uses this object. The init block performs begin/handshake at its position, so put it once in setup. It does not call serial.begin, poll automatically or switch modes.
3. Module TX GPIO45 -> controller RX; controller TX -> module RX GPIO5; shared GND. Module I/O is 3.3 V. Level-shift a 5 V controller TX. Power module via its own USB. Firmware must support the UART protocol; recommended supplied firmware 1.2.7, Arduino source 1.2.5. No firmware is flashed by these blocks.
4. request returns success; read count only after successful request or available. Indices are zero-based (0 to count-1), up to 4 detections; coordinates are in 480x480, center 240. Select the matching recognition mode. IDs mean faces/COCO/gestures/colors according to mode; -1 can mean stranger/unclassified.
5. QR text and face names use helper functions with fixed buffers and return empty strings on failure. Enroll returns positive ID or negative error; lastStatus reports command status. Face names: at most 23 bytes, prefer ASCII. Delete ID 0 removes last enrolled face; clear_faces removes all.
6. Fast line telemetry requires firmware >=1.2.0. Check lineFresh before acting; line properties may otherwise be old. setLine uses threshold 0 for automatic; score range 5..95, exposure -5..5. Commands may block until timeout; never treat stale results as fresh.
7. Xiaozhi emits text lines. Poll/available/xz_available receives them. begin may fail to handshake in Xiaozhi firmware; text reception still works. xz_available consumes the new-line flag; xz_has accepts English COCO aliases.
8. No hardware compilation or board test performed. Upstream Arduino source is included unchanged. Advanced interfaces are exposed by the blocks below.

## Generated Support Code
All operation blocks add `#include <YANS31Vision.h>`. Init adds `YANS31Vision vision;`. QR and face-name blocks also add the following helpers once:

```cpp
String yans31QR(YANS31Vision &v) { char text[YV_QR_TEXT_MAX] = {}; return v.getQRText(text, sizeof(text)) ? String(text) : String(""); }
String yans31FaceName(YANS31Vision &v, int16_t id) { char text[YV_NAME_LEN] = {}; return v.getFaceName(id, text, sizeof(text)) ? String(text) : String(""); }
```
The Generated Code column uses the checker representative values, independently of toolbox shadows (e.g. SCORE=0 vs toolbox 50). In actual projects the connected inputs always determine the generated values.

## Advanced API Notes
1. All public methods are exposed, including return values and optional wait times. Existing simple statement blocks remain for convenience; use the advanced Boolean blocks to inspect command success. Use yans31_attach_result after initialization to test begin/handshake.
2. status_read updates a per-device YVStatus. status_value reads all fields; loading/fastFps/push use numeric 0/1. Read fields only after success. faces_list returns the number of valid entries (0..100); faces_id is zero-based and only indices below that count are valid.
3. config_reset creates defaults locally; config_set edits any of the 18 YVLineConfig fields. config_send applies the complete configuration; config_read refreshes it. Config field types follow the Arduino struct: uint8_t except staleMs (uint16_t). Use documented ranges from the bundled Arduino protocol. COLOR accepts all line constants, including CUSTOM. Flag constants are bit masks, not mutually exclusive states.
4. qr_read updates a per-device 160-byte text buffer and QR age; qr_cached and qr_age read cached values only. face_name_read uses a separate buffer: read face_name_cached after success. coco_name_buffer reuses the QR text buffer; read qr_cached after success. QR age is meaningful only following successful qr_read. Buffer sizes use upstream constants; full supported text is retained.
5. event_bind registers one callback per object. Place it after init in setup. Nested statements run synchronously during poll/transactions when the event arrives; event_value exposes event/status/value. Do not issue blocking module transactions inside an event callback. event_unbind removes the callback. Helpers are per object, so different devices do not share event state.
6. connect calls the upstream baud auto-detection API and stores success for connected. Its nested DO statements reopen the same port at connect_baud. Empty DO defaults to port.end() then port.begin(baud). For remapped ESP32 pins or SoftwareSerial, use custom serial blocks in DO to reopen at connect_baud with the desired pins. The library does not add SoftwareSerial as an unconditional dependency; initialize that port with the serial library and attach it with the available serial selection. The module stores changed baud, including after reboot. baud_set changes only the module, so reopen the controller port after success. baud_index returns -1 for unsupported baud rates.
7. cocoName/cocoNameZh/gestureName/colorName/modeName return Arduino String converted from flash-string helpers. coco_name_buffer exposes the buffer overload and its success result. coco_id_of accepts English COCO aliases. constructor is represented by init's typed object creation. Struct results are exposed as property getters to avoid pointer handling in blocks.

- `yans31_attach_result.SERIAL`: ${board.serialPort}.

- `yans31_version.PART`: `protocolVersion`, `firmwareMajor`, `firmwareMinor`, `firmwarePatch`.

- `yans31_status_value.PROPERTY`: `mode`, `loading`, `fps`, `inferMs`, `faceCount`, `cocoTarget`, `minScore`, `exposure`, `fastFps`, `push`, `lineColor`, `lineThreshold`.

- `yans31_mode_wait.MODE`: `YV_MODE_FACE`, `YV_MODE_HAND`, `YV_MODE_CAT`, `YV_MODE_DOG`, `YV_MODE_COCO`, `YV_MODE_COLOR`, `YV_MODE_QR`, `YV_MODE_LINE`.

- `yans31_push_result.ON`: `true`, `false`.

- `yans31_fast_result.ON`: `true`, `false`.

- `yans31_line_push_result.ON`: `true`, `false`.

- `yans31_band_value.PROPERTY`: `x`, `y`, `w`, `h`, `id`, `score`, `centerX()`, `centerY()`.

- `yans31_config_set.PROPERTY`: `color`, `threshold`, `roiX`, `roiWidth`, `roiTop`, `roiBottom`, `minWidth`, `maxWidth`, `minContrast`, `edgeMin`, `turn`, `hue`, `hueTolerance`, `saturationMin`, `valueMin`, `previewFps`, `minQuality`, `staleMs`.

- `yans31_config_value.PROPERTY`: `color`, `threshold`, `roiX`, `roiWidth`, `roiTop`, `roiBottom`, `minWidth`, `maxWidth`, `minContrast`, `edgeMin`, `turn`, `hue`, `hueTolerance`, `saturationMin`, `valueMin`, `previewFps`, `minQuality`, `staleMs`.

- `yans31_baud_set.BAUD`: `YV_BAUD_9600`, `YV_BAUD_19200`, `YV_BAUD_38400`, `YV_BAUD_57600`, `YV_BAUD_115200`, `YV_BAUD_230400`, `YV_BAUD_460800`, `YV_BAUD_921600`.

- `yans31_baud_set.WAIT`: `true`, `false`.

- `yans31_label.KIND`: `cocoName`, `cocoNameZh`, `gestureName`, `colorName`, `modeName`.

- `yans31_event_value.PROPERTY`: `event`, `status`, `value`.

- `yans31_connect.SERIAL`: ${board.serialPort}.

- `yans31_constant.VALUE`: `YV_MODE_FACE`, `YV_MODE_HAND`, `YV_MODE_CAT`, `YV_MODE_DOG`, `YV_MODE_COCO`, `YV_MODE_COLOR`, `YV_MODE_QR`, `YV_MODE_LINE`, `YV_MODE_COUNT`, `YV_OK`, `YV_ERR_UNKNOWN_CMD`, `YV_ERR_BAD_PARAM`, `YV_ERR_BUSY`, `YV_ERR_WRONG_MODE`, `YV_ERR_NOT_FOUND`, `YV_ERR_FAILED`, `YV_ERR_NO_FACE`, `YV_ERR_EXISTS`, `YV_ERR_NAME_TAKEN`, `YV_ERR_NAME_SAVE_FAILED`, `YV_ERR_TIMEOUT`, `YV_COCO_ALL`, `YV_COCO_PERSON`, `YV_COCO_BICYCLE`, `YV_COCO_CAR`, `YV_COCO_MOTORBIKE`, `YV_COCO_AEROPLANE`, `YV_COCO_BUS`, `YV_COCO_TRAIN`, `YV_COCO_TRUCK`, `YV_COCO_BOAT`, `YV_COCO_TRAFFIC_LIGHT`, `YV_COCO_FIRE_HYDRANT`, `YV_COCO_STOP_SIGN`, `YV_COCO_PARKING_METER`, `YV_COCO_BENCH`, `YV_COCO_BIRD`, `YV_COCO_CAT`, `YV_COCO_DOG`, `YV_COCO_HORSE`, `YV_COCO_SHEEP`, `YV_COCO_COW`, `YV_COCO_ELEPHANT`, `YV_COCO_BEAR`, `YV_COCO_ZEBRA`, `YV_COCO_GIRAFFE`, `YV_COCO_BACKPACK`, `YV_COCO_UMBRELLA`, `YV_COCO_HANDBAG`, `YV_COCO_TIE`, `YV_COCO_SUITCASE`, `YV_COCO_FRISBEE`, `YV_COCO_SKIS`, `YV_COCO_SNOWBOARD`, `YV_COCO_SPORTS_BALL`, `YV_COCO_KITE`, `YV_COCO_BASEBALL_BAT`, `YV_COCO_BASEBALL_GLOVE`, `YV_COCO_SKATEBOARD`, `YV_COCO_SURFBOARD`, `YV_COCO_TENNIS_RACKET`, `YV_COCO_BOTTLE`, `YV_COCO_WINE_GLASS`, `YV_COCO_CUP`, `YV_COCO_FORK`, `YV_COCO_KNIFE`, `YV_COCO_SPOON`, `YV_COCO_BOWL`, `YV_COCO_BANANA`, `YV_COCO_APPLE`, `YV_COCO_SANDWICH`, `YV_COCO_ORANGE`, `YV_COCO_BROCCOLI`, `YV_COCO_CARROT`, `YV_COCO_HOT_DOG`, `YV_COCO_PIZZA`, `YV_COCO_DONUT`, `YV_COCO_CAKE`, `YV_COCO_CHAIR`, `YV_COCO_SOFA`, `YV_COCO_POTTEDPLANT`, `YV_COCO_BED`, `YV_COCO_DININGTABLE`, `YV_COCO_TOILET`, `YV_COCO_TVMONITOR`, `YV_COCO_LAPTOP`, `YV_COCO_MOUSE`, `YV_COCO_REMOTE`, `YV_COCO_KEYBOARD`, `YV_COCO_CELL_PHONE`, `YV_COCO_MICROWAVE`, `YV_COCO_OVEN`, `YV_COCO_TOASTER`, `YV_COCO_SINK`, `YV_COCO_REFRIGERATOR`, `YV_COCO_BOOK`, `YV_COCO_CLOCK`, `YV_COCO_VASE`, `YV_COCO_SCISSORS`, `YV_COCO_TEDDY_BEAR`, `YV_COCO_HAIR_DRIER`, `YV_COCO_TOOTHBRUSH`, `YV_COCO_COUNT`, `YV_GESTURE_ONE`, `YV_GESTURE_TWO`, `YV_GESTURE_THREE`, `YV_GESTURE_FOUR`, `YV_GESTURE_FIVE`, `YV_GESTURE_LIKE`, `YV_GESTURE_OK`, `YV_GESTURE_NO_GESTURE`, `YV_GESTURE_CALL`, `YV_GESTURE_DISLIKE`, `YV_GESTURE_NO_HAND`, `YV_GESTURE_COUNT`, `YV_COLOR_RED`, `YV_COLOR_ORANGE`, `YV_COLOR_YELLOW`, `YV_COLOR_GREEN`, `YV_COLOR_CYAN`, `YV_COLOR_BLUE`, `YV_COLOR_PURPLE`, `YV_COLOR_COUNT`, `YV_LINE_DARK`, `YV_LINE_LIGHT`, `YV_LINE_AUTO`, `YV_LINE_BANDS`, `YV_BAUD_9600`, `YV_BAUD_19200`, `YV_BAUD_38400`, `YV_BAUD_57600`, `YV_BAUD_115200`, `YV_BAUD_230400`, `YV_BAUD_460800`, `YV_BAUD_921600`, `YV_BAUD_COUNT`, `YV_EVENT_READY`, `YV_EVENT_MODE_READY`, `YV_EVENT_ENROLL_DONE`, `YV_EVENT_DELETE_DONE`, `YV_LINE_RED`, `YV_LINE_YELLOW`, `YV_LINE_GREEN`, `YV_LINE_BLUE`, `YV_LINE_CUSTOM`, `YV_LINE_STRAIGHT`, `YV_LINE_LEFT`, `YV_LINE_RIGHT`, `YV_LINE_VALID`, `YV_LINE_LOST`, `YV_LINE_JUNCTION`, `YV_LINE_AMBIGUOUS`, `YV_LINE_FAR_ONLY`, `YV_LINE_STALE`, `YV_LINE_EDGE`, `YV_LINE_DEQUEUE_TIME`.

The band-value helper evaluates its band argument once, checks for nullptr, and returns 0 for missing bands. Face-name cache is independent of QR text. Only one event-binding block and one reconnect block per device are supported; later runtime registrations replace previous handlers, and all bindings for one device share the generated callback. Serial dropdowns expose board.serialPort only: arbitrary SoftwareSerial objects cannot currently be selected.
