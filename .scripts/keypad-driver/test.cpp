#include "keypad.h"
#include <cassert>

namespace {
byte modes[16] = {};
byte levels[16] = {};
byte firstRow = 0;
unsigned closedContacts = 0;
unsigned reads = 0;

void assertReleased(byte first, byte end) {
  for (byte pin = first; pin < end; ++pin) assert(modes[pin] == INPUT);
}

void assertIdle() {
  unsigned before = reads;
  assert(keypad_getkey().empty());
  assert(reads == before);
}

void scanAllKeys() {
  constexpr char legends[] = "123A456B789C*0#D";
  for (byte index = 0; index < 16; ++index) {
    closedContacts = 1u << index;
    String expected(legends[index]);
    assert(keypad_getkey() == expected);
    assert(keypad_getkey() == expected);
    closedContacts = 0;
    assert(keypad_getkey().empty());
  }
}
}

void pinMode(byte pin, byte mode) {
  assert(pin < 16);
  modes[pin] = mode;
}

void digitalWrite(byte pin, byte level) {
  assert(pin < 16);
  levels[pin] = level;
}

int digitalRead(byte pin) {
  ++reads;
  assert(pin >= firstRow && pin < firstRow + 4 && modes[pin] == INPUT_PULLUP);
  unsigned selected = 0;
  int level = HIGH;
  for (byte column = 0; column < 4; ++column) {
    byte drivenPin = firstRow + 4 + column;
    if (modes[drivenPin] != OUTPUT) continue;
    ++selected;
    assert(levels[drivenPin] == LOW);
    if (closedContacts & (1u << ((pin - firstRow) * 4 + column))) level = LOW;
  }
  assert(selected == 1);
  return level;
}
unsigned long millis() { return 0; }

int main() {
  const byte original[8] = {0, 1, 2, 3, 4, 5, 6, 7};
  const long moved[8] = {8, 9, 10, 11, 12, 13, 14, 15};
  assertIdle();
  keypad_delete();
  keypad_initalize(original);
  scanAllKeys();
  keypad_initalize(moved);
  assertReleased(0, 8);
  firstRow = 8;
  scanAllKeys();
  keypad_delete();
  keypad_delete();
  assertReleased(0, 16);
  assertIdle();

  for (long invalid : {-1L, 256L, 9L}) {
    long pins[8] = {8, 9, 10, 11, 12, 13, 14, invalid};
    keypad_initalize(moved);
    keypad_initalize(pins);
    assertReleased(0, 16);
    assertIdle();
  }
  keypad_initalize(moved);
  scanAllKeys();
  keypad_delete();
  assertReleased(0, 16);
}
