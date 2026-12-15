// @aily-project/lib-df-gravity-qwiic

// The adapter board is passive, so its driver only wraps Wire helpers declared in
// src/GravityQwiic/GravityQwiic.h. The bus object comes from the board i2c binding.
function ensureQwiic(generator) {
  generator.addLibrary('Wire', '#include <Wire.h>');
  generator.addLibrary('GravityQwiic', '#include "GravityQwiic.h"');
}

Arduino.forBlock["qwiic_i2c_begin"] = function (block, generator) {
  const bus = block.getFieldValue('BUS')
  const speed = block.getFieldValue('SPEED')
  ensureQwiic(generator)
  // ESP32 secondary buses may have no default pins in the Arduino core.
  const board = typeof window !== 'undefined' ? window.boardConfig : null
  let args = ''
  if (board?.core?.includes('esp32')) {
    const pins = window.customI2CPins?.[bus] || board.i2cPins?.[bus]
    const sda = pins?.find(pin => pin[0] === 'SDA')?.[1]
    const scl = pins?.find(pin => pin[0] === 'SCL')?.[1]
    if (sda != null && scl != null) {
      args = sda + ', ' + scl
    }
  }
  generator.addSetupBegin('qwiic_begin_' + bus, bus + '.begin(' + args + ');\n' + bus + '.setClock(' + speed + ');')
  return ''
};

Arduino.forBlock["qwiic_scan_list"] = function (block, generator) {
  const bus = block.getFieldValue('BUS')
  ensureQwiic(generator)
  return ['(qwiicScan(' + bus + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["qwiic_scan_count"] = function (block, generator) {
  const bus = block.getFieldValue('BUS')
  ensureQwiic(generator)
  return ['(qwiicScanCount(' + bus + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["qwiic_device_exists"] = function (block, generator) {
  const bus = block.getFieldValue('BUS')
  const address = generator.valueToCode(block, 'ADDRESS', generator.ORDER_ATOMIC) || '0x20'
  ensureQwiic(generator)
  return ['(qwiicExists(' + bus + ', (uint8_t)(' + address + ')))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["qwiic_read_byte"] = function (block, generator) {
  const bus = block.getFieldValue('BUS')
  const address = generator.valueToCode(block, 'ADDRESS', generator.ORDER_ATOMIC) || '0x20'
  const reg = generator.valueToCode(block, 'REGISTER', generator.ORDER_ATOMIC) || '0'
  ensureQwiic(generator)
  return ['(qwiicReadByte(' + bus + ', (uint8_t)(' + address + '), (uint8_t)(' + reg + ')))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["qwiic_write_byte"] = function (block, generator) {
  const bus = block.getFieldValue('BUS')
  const address = generator.valueToCode(block, 'ADDRESS', generator.ORDER_ATOMIC) || '0x20'
  const reg = generator.valueToCode(block, 'REGISTER', generator.ORDER_ATOMIC) || '0'
  const value = generator.valueToCode(block, 'VALUE', generator.ORDER_ATOMIC) || '0'
  ensureQwiic(generator)
  return ['(qwiicWriteByte(' + bus + ', (uint8_t)(' + address + '), (uint8_t)(' + reg + '), (uint8_t)(' + value + ')))', generator.ORDER_FUNCTION_CALL]
};
