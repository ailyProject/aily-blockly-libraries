# 74HC595 seven-segment display

## Library Info

- Package `@aily-project/lib-hc595-seg` version 0.0.1
- Driver `src/HC595Seg/HC595Seg.h` uses Arduino GPIO and two chained shift registers.

## Block Definitions

| Block Type | Connection | Parameters (block.json order) | ABS Format | Generated Code |
|---|---|---|---|---|
| `hc595seg_init` | Statement | NAME(field_input), SDI(dropdown), SCLK(dropdown), LOAD(dropdown), POLARITY(dropdown) | `hc595seg_init("disp", "5", "6", "7", COMMON_CATHODE)` | `HC595Seg disp;` ↵ `disp.begin(5, 6, 7, HC595SegPolarity::HC595SEG_COMMON_CATHODE);` |
| `hc595seg_set_digit` | Statement | DISP(field_variable), DIGIT(dropdown), CODE(input_value) | `hc595seg_set_digit($disp, "1", hc595seg_segcode($disp, "8"))` | `disp.setSegment(1, (disp.segCode('8')));` |
| `hc595seg_segcode` | Value | DISP(field_variable), CHAR(dropdown) | `hc595seg_segcode($disp, "8")` | `disp.segCode('8')` |
| `hc595seg_clear` | Statement | DISP(field_variable) | `hc595seg_clear($disp)` | `disp.clear();` |

## Parameter Options

- NAME creates an HC595Seg model. DISP references it by variable ID. The C++ identifier is allocated by the generator and abbreviated to disp here.
- SDI, SCLK and LOAD use three different digital pins from the board.
- POLARITY accepts `COMMON_CATHODE` or `COMMON_ANODE`. The latter inverts both output bytes and assumes active-low digit and segment drivers.
- DIGIT ranges from `"1"` to `"8"`. CODE ranges from 0 to 255 with a through g in bits 0 through 6 and the decimal point in bit 7.
- CHAR accepts digits 0 to 9, A, b, C, d, E, F, H, minus, space (blank), asterisk (all on) or period (decimal point).

## ABS Examples

```abs
arduino_setup()
    hc595seg_init("disp", "5", "6", "7", COMMON_CATHODE)
    hc595seg_clear($disp)
arduino_loop()
    hc595seg_set_digit($disp, "1", hc595seg_segcode($disp, "1"))
    hc595seg_set_digit($disp, "2", hc595seg_segcode($disp, "2"))
```

## Notes

The first register drives segments and the second selects the digit. Each latch selects one digit, so repeat the updates in the loop for multiplexing. Verify the wiring and polarity on the target module before use.
