# LCD12864 (ST7920)

## Library Info

@aily-project/lib-lcd12864 0.0.1 by 徐睿涵 (UNLICENSED)

Serial ST7920 text display with GB2312 font ROM, UTF-8 conversion and four custom glyphs.

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|---|---|---|---|---|
| `lcd12864_init` | Statement | CS(dropdown), SID(dropdown), SCLK(dropdown) | `lcd12864_init(PB0, PB1, PB10)` | `LCD12864.begin(PB0, PB1, PB10);` |
| `lcd12864_clear` | Statement | (none) | `lcd12864_clear()` | `LCD12864.clear();` |
| `lcd12864_print` | Statement | TEXT(input_value) | `lcd12864_print(text("Aily"))` | `LCD12864.print("Aily");` |
| `lcd12864_autowrap` | Statement | MODE(dropdown) | `lcd12864_autowrap(on)` | `LCD12864.setAutoWrap(true);` |
| `lcd12864_stopfull` | Statement | MODE(dropdown) | `lcd12864_stopfull(off)` | `LCD12864.setStopAtFull(false);` |
| `lcd12864_halfpad` | Statement | MODE(dropdown) | `lcd12864_halfpad(on)` | `LCD12864.setHalfWidthPad(true);` |
| `lcd12864_encoding` | Statement | ENC(dropdown) | `lcd12864_encoding(utf8)` | `LCD12864.setEncoding(LCD12864_ENC_UTF8);` |
| `lcd12864_home` | Statement | (none) | `lcd12864_home()` | `LCD12864.home();` |
| `lcd12864_setcursor` | Statement | COL(input_value), ROW(input_value) | `lcd12864_setcursor(math_number(0), math_number(2))` | `LCD12864.setCursor(0, 2);` |
| `lcd12864_cgram` | Statement | INDEX(dropdown), DATA(input_value) | `lcd12864_cgram("0", text("00,00,01,80,03,C0,07,E0,0F,F0,1F,F8,3F,FC,3F,FC,3F,FC,1F,F8,0F,F0,07,E0,03,C0,01,80,00,00,00,00"))` | `LCD12864.writeCGRAM(0, "00,00,01,80,03,C0,07,E0,0F,F0,1F,F8,3F,FC,3F,FC,3F,FC,1F,F8,0F,F0,07,E0,03,C0,01,80,00,00,00,00");` |
| `lcd12864_cgram_char` | Statement | INDEX(dropdown) | `lcd12864_cgram_char("0")` | `LCD12864.writeCGRAMChar(0);` |
| `lcd12864_invert` | Statement | MODE(dropdown) | `lcd12864_invert(off)` | `LCD12864.setInvert(false);` |
| `lcd12864_graphic` | Statement | MODE(dropdown) | `lcd12864_graphic(off)` | `LCD12864.exitGraphicMode();` |

## Parameter Options

- CS — ${board.digitalPins}
- SID — ${board.digitalPins}
- SCLK — ${board.digitalPins}
- MODE — `on`, `off`
- MODE — `off`, `on`
- ENC — `utf8`, `gb2312`
- INDEX — `0`, `1`, `2`, `3`

## ABS Examples

```abs
arduino_setup()
    lcd12864_init(PB0, PB1, PB10)
    lcd12864_clear()
    lcd12864_print(text("Aily"))
    lcd12864_setcursor(math_number(0), math_number(1))
    lcd12864_cgram("0", text("00,00,01,80,03,C0,07,E0,0F,F0,1F,F8,3F,FC,3F,FC,3F,FC,1F,F8,0F,F0,07,E0,03,C0,01,80,00,00,00,00"))
    lcd12864_cgram_char("0")
arduino_loop()
```

## Notes

Use the global LCD12864 instance. Cursor columns are 0–15 in half-width cells and rows are 0–3. A full-width glyph takes two cells. Select utf8 for automatic conversion to GB2312 or gb2312 for pre-encoded bytes. CGRAM slots 0–3 each accept 32 hexadecimal bytes, two per row. Graphics mode initializes a blank graphics layer and offers no drawing primitives. The ST7920 must have a compatible character ROM. The mapping table requires roughly 30 KB of flash.
