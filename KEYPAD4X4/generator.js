Arduino.forBlock['keypad_initialize'] = function (block, generator) {
  generator.addLibrary('KEYPAD_H', '#include "keypad.h"');
  const inputs = ['ROW1', 'ROW2', 'ROW3', 'ROW4', 'COL1', 'COL2', 'COL3', 'COL4'];
  const pins = inputs.map(name => {
    const value = generator.valueToCode(block, name, generator.ORDER_ATOMIC) || '-1';
    return 'static_cast<long>(' + value + ')';
  });
  return '{\n  const long keypadPins[8] = {' + pins.join(', ') + '};\n  keypad_initalize(keypadPins);\n}\n';
};

Arduino.forBlock['keypad_getkey'] = function (block, generator) {
  generator.addLibrary('KEYPAD_H', '#include "keypad.h"');
  return ['keypad_getkey()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['keypad_delete'] = function (block, generator) {
  generator.addLibrary('KEYPAD_H', '#include "keypad.h"');
  return 'keypad_delete();\n';
};
