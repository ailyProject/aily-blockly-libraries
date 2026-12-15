# STOS

## Library Info

@aily-project/lib-stos 0.0.1 by 徐睿涵 (UNLICENSED)

ST7735S desktop, keypad, joystick, SD and speaker on STM32F103C8.

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|---|---|---|---|---|
| `stos_init_screen` | Statement | SCL(dropdown), SDA(dropdown), RES(dropdown), DC(dropdown), CS(dropdown), BLK(dropdown) | `stos_init_screen(PA2, PA3, PA4, PA5, PA6, PA7)` | `stos.screenBegin(PA2, PA3, PA4, PA5, PA6, PA7);` |
| `stos_init_sd` | Statement | CS(dropdown), SCK(dropdown), MOSI(dropdown), MISO(dropdown) | `stos_init_sd(PA8, PB3, PB4, PB5)` | `stos.sdBegin(PA8, PB3, PB4, PB5);` |
| `stos_init_keypad` | Statement | C1(dropdown), C2(dropdown), C3(dropdown), C4(dropdown), S1(dropdown), S2(dropdown), S3(dropdown), S4(dropdown) | `stos_init_keypad(PB10, PB11, PB12, PB13, PB14, PB15, PB6, PB7)` | `stos.keypadBegin(PB10, PB11, PB12, PB13, PB14, PB15, PB6, PB7);` |
| `stos_init_joystick` | Statement | VRX(dropdown), VRY(dropdown), SW(dropdown) | `stos_init_joystick(PA0, PA1, PB9)` | `stos.joystickBegin(PA0, PA1, PB9);` |
| `stos_init_speaker` | Statement | POS(dropdown) | `stos_init_speaker(PB8)` | `stos.speakerBegin(PB8);` |
| `stos_when_desktop_open` | Statement | APP(dropdown), DO(input_statement) | `stos_when_desktop_open(APP_THIS_PC)` | `if (stos.whenDesktopOpen(APP_THIS_PC)) {↵…↵}` |
| `stos_when_startmenu_open` | Statement | APP(dropdown), DO(input_statement) | `stos_when_startmenu_open(APP_OFF)` | `if (stos.whenStartMenuOpen(APP_OFF)) {↵…↵}` |
| `stos_when_window_btn` | Statement | APP(dropdown), BTN(dropdown), DO(input_statement) | `stos_when_window_btn(APP_EDITOR, WIN_CLOSE)` | `if (stos.whenWindowButton(APP_EDITOR, WIN_CLOSE)) {↵…↵}` |
| `stos_when_taskbar_open` | Statement | APP(dropdown), DO(input_statement) | `stos_when_taskbar_open(APP_MUSIC)` | `if (stos.whenTaskbarOpen(APP_MUSIC)) {↵…↵}` |
| `stos_when_sd_inserted` | Statement | DO(input_statement) | `stos_when_sd_inserted()` | `if (stos.whenSdInserted()) {↵…↵}` |
| `stos_when_key` | Statement | KEY(dropdown), DO(input_statement) | `stos_when_key(KEY_S2)` | `if (stos.whenKey(KEY_S2)) {↵…↵}` |
| `stos_when_key_held` | Statement | KEY(dropdown), DO(input_statement) | `stos_when_key_held(KEY_S4)` | `if (stos.whenKeyHeld(KEY_S4)) {↵…↵}` |
| `stos_when_joy` | Statement | DIR(dropdown), DO(input_statement) | `stos_when_joy(DIR_UP)` | `if (stos.whenJoystick(DIR_UP)) {↵…↵}` |
| `stos_when_editor_btn` | Statement | BTN(dropdown), DO(input_statement) | `stos_when_editor_btn(ED_FILE)` | `if (stos.whenEditorButton(ED_FILE)) {↵…↵}` |
| `stos_when_sdcheck_btn` | Statement | BTN(dropdown), DO(input_statement) | `stos_when_sdcheck_btn(SDC_CHECK)` | `if (stos.whenSdCheckButton(SDC_CHECK)) {↵…↵}` |
| `stos_when_dots_btn` | Statement | BTN(dropdown), DO(input_statement) | `stos_when_dots_btn(DOB_GO)` | `if (stos.whenDotsButton(DOB_GO)) {↵…↵}` |
| `stos_when_album_btn` | Statement | BTN(dropdown), DO(input_statement) | `stos_when_album_btn(ALB_MODE)` | `if (stos.whenAlbumButton(ALB_MODE)) {↵…↵}` |
| `stos_when_settings_btn` | Statement | BTN(dropdown), DO(input_statement) | `stos_when_settings_btn(SET_INVERT)` | `if (stos.whenSettingsButton(SET_INVERT)) {↵…↵}` |
| `stos_when_thispc_btn` | Statement | BTN(dropdown), DO(input_statement) | `stos_when_thispc_btn(PC_FIND)` | `if (stos.whenThisPcButton(PC_FIND)) {↵…↵}` |
| `stos_when_tool` | Statement | TOOL(dropdown), DO(input_statement) | `stos_when_tool(TOOL_PENCIL)` | `if (stos.whenToolSelect(TOOL_PENCIL)) {↵…↵}` |
| `stos_when_offkey` | Statement | DO(input_statement) | `stos_when_offkey()` | `if (stos.whenScreenOffAnyKey()) {↵…↵}` |
| `stos_open_desktop` | Statement | APP(dropdown) | `stos_open_desktop(APP_THIS_PC)` | `stos.openApp(SRC_DESKTOP, APP_THIS_PC);` |
| `stos_open_startmenu` | Statement | APP(dropdown) | `stos_open_startmenu(APP_SETTINGS)` | `stos.openApp(SRC_STARTMENU, APP_SETTINGS);` |
| `stos_window_action` | Statement | APP(dropdown), ACT(dropdown) | `stos_window_action(APP_STBOARD, WIN_MAX)` | `stos.windowAction(APP_STBOARD, WIN_MAX);` |
| `stos_restore_app` | Statement | APP(dropdown) | `stos_restore_app(APP_EDITOR)` | `stos.restoreApp(APP_EDITOR);` |
| `stos_read_sd` | Statement | (none) | `stos_read_sd()` | `stos.readSdFiles();` |
| `stos_map_chars` | Statement | SET(field_input) | `stos_map_chars("2ABCabc")` | `stos.mapChars("2ABCabc");` |
| `stos_cursor_move` | Statement | DIR(dropdown) | `stos_cursor_move(DIR_UP)` | `stos.moveCursor(DIR_UP);` |
| `stos_text_delete` | Statement | (none) | `stos_text_delete()` | `stos.textBackspace();` |
| `stos_text_confirm` | Statement | (none) | `stos_text_confirm()` | `stos.textConfirm();` |
| `stos_screen_off` | Statement | (none) | `stos_screen_off()` | `stos.screenOff();` |
| `stos_screen_on` | Statement | (none) | `stos_screen_on()` | `stos.screenOn();` |

## Parameter Options

- SCL — ${board.digitalPins}
- SDA — ${board.digitalPins}
- RES — ${board.digitalPins}
- DC — ${board.digitalPins}
- CS — ${board.digitalPins}
- BLK — ${board.digitalPins}
- SCK — ${board.digitalPins}
- MOSI — ${board.digitalPins}
- MISO — ${board.digitalPins}
- C1 — ${board.digitalPins}
- C2 — ${board.digitalPins}
- C3 — ${board.digitalPins}
- C4 — ${board.digitalPins}
- S1 — ${board.digitalPins}
- S2 — ${board.digitalPins}
- S3 — ${board.digitalPins}
- S4 — ${board.digitalPins}
- VRX — ${board.analogPins}
- VRY — ${board.analogPins}
- SW — ${board.digitalPins}
- POS — ${board.digitalPins}
- APP — `APP_THIS_PC`, `APP_SETTINGS`, `APP_STBOARD`, `APP_EDITOR`, `APP_MUSIC`, `APP_SDCHECK`, `APP_DOTS`, `APP_SEG7`, `APP_JOYDBG`, `APP_ALBUM`
- APP — `APP_THIS_PC`, `APP_SETTINGS`, `APP_STBOARD`, `APP_EDITOR`, `APP_MUSIC`, `APP_SDCHECK`, `APP_DOTS`, `APP_SEG7`, `APP_JOYDBG`, `APP_ALBUM`, `APP_OFF`
- BTN — `WIN_MIN`, `WIN_MAX`, `WIN_RESTORE`, `WIN_CLOSE`
- KEY — `KEY_S1`, `KEY_S2`, `KEY_S3`, `KEY_S4`, `KEY_S5`, `KEY_S6`, `KEY_S7`, `KEY_S8`, `KEY_S9`, `KEY_S10`, `KEY_S11`, `KEY_S12`, `KEY_S13`, `KEY_S14`, `KEY_S15`, `KEY_S16`
- DIR — `DIR_UP`, `DIR_DOWN`, `DIR_LEFT`, `DIR_RIGHT`
- BTN — `ED_FILE`, `ED_SAVE`
- BTN — `SDC_CHECK`
- BTN — `DOB_GO`, `DOB_VIEW`
- BTN — `ALB_NEXT`, `ALB_MODE`
- BTN — `SET_VOL_DN`, `SET_VOL_UP`, `SET_BRI_DN`, `SET_BRI_UP`, `SET_INVERT`, `SET_RESET`
- BTN — `PC_DELETE`, `PC_FIND`
- TOOL — `TOOL_PENCIL`, `TOOL_RECT`, `TOOL_CIRCLE`, `TOOL_LINE`, `TOOL_ERASER`
- ACT — `WIN_MIN`, `WIN_MAX`, `WIN_RESTORE`, `WIN_CLOSE`

## ABS Examples

```abs
arduino_setup()
    stos_init_screen(PA2, PA3, PA4, PA5, PA6, PA7)
    stos_init_sd(PA8, PB3, PB4, PB5)
    stos_init_keypad(PB10, PB11, PB12, PB13, PB14, PB15, PB6, PB7)
    stos_init_joystick(PA0, PA1, PB9)
    stos_init_speaker(PB8)
arduino_loop()
    stos_when_key(KEY_S2)
        @DO:
            stos_map_chars("2ABCabc")
    stos_when_joy(DIR_UP)
        @DO:
            stos_cursor_move(DIR_UP)
```

## Notes

All blocks refer to the global stos instance. Initialize each connected device once. Event blocks take a DO statement body and run in the loop. Use held-key events for repeating actions and key events for a single press. Use the built-in app and action IDs from the dropdowns.

Joystick sampling uses local 12-bit conversions. Digital speaker pins support tones through the STM32 core tone timer (TIM3 on Blue Pill). PCM8 playback needs PB8 with both TIM4 channel 3 and TIM2 free. The library checks for existing HardwareTimer owners, reserves both timers only during PCM and releases them on stop. Do not start other timer users during playback. Backlight pins on TIM2, TIM3 or TIM4 provide on/off control only. Use a free TIM1 PWM pin for dimming. PCM16 is unsupported.
