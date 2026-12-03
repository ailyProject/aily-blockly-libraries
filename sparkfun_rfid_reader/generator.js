function rfidReaderEnsureLib(generator) {
  generator.addLibrary('SparkFun_RFID', '#include <SparkFun_UHF_RFID_Reader.h>');
}

function rfidReaderGetVar(block) {
  var f = block.getField('VAR');
  return f ? f.getText() : (block.getFieldValue('VAR') || 'rfid');
}

function rfidReaderAttachVar(block) {
  if (block._rfidReaderVarAttached) return;
  block._rfidReaderVarAttached = true;
  block._rfidReaderVarLastName = block.getFieldValue('VAR') || 'rfid';
  if (typeof registerVariableToBlockly === 'function') registerVariableToBlockly(block._rfidReaderVarLastName, 'RFID');
  var field = block.getField('VAR');
  if (!field) return;
  var oldFinish = field.onFinishEditing_;
  field.onFinishEditing_ = function(newName) {
    if (typeof oldFinish === 'function') oldFinish.call(this, newName);
    if (newName && newName !== block._rfidReaderVarLastName && typeof renameVariableInBlockly === 'function') {
      renameVariableInBlockly(block, block._rfidReaderVarLastName, newName, 'RFID');
      block._rfidReaderVarLastName = newName;
    }
  };
}

Arduino.forBlock['rfid_reader_init'] = function(block, generator) {
  rfidReaderAttachVar(block);
  rfidReaderEnsureLib(generator);
  var varName = block.getFieldValue('VAR') || 'rfid';
  var port = block.getFieldValue('PORT') || 'Serial1';
  generator.addVariable(varName, 'RFID ' + varName + ';');
  var index = /^Serial([123])$/.exec(port);
  if (!index) return port + '.begin(115200);\n' + varName + '.begin(' + port + ');\n';
  var number = index[1];
  var boundPort = 'ailySparkFunRfidSerial' + number;
  var fallback = 'defined(ARDUINO_ARCH_STM32) && defined(USART' + number + ') && !defined(HAVE_HWSERIAL' + number + ')';
  generator.addObject(boundPort,
    '#if ' + fallback + '\nstatic Uart ' + boundPort + '(USART' + number + ');\n' +
    '#else\nstatic auto &' + boundPort + ' = ' + port + ';\n#endif');
  var rx = generator.valueToCode(block, 'RX', generator.ORDER_NONE);
  var tx = generator.valueToCode(block, 'TX', generator.ORDER_NONE);
  var beginPort = boundPort + '.begin(115200);\n';
  if (rx || tx) {
    var configure = ['#if defined(ARDUINO_ARCH_ESP32)',
      boundPort + '.begin(115200, SERIAL_8N1, ' + (rx || '-1') + ', ' + (tx || '-1') + ');',
      '#else', '#if defined(ARDUINO_ARCH_STM32)'];
    if (rx) configure.push(boundPort + '.setRx(' + rx + ');');
    if (tx) configure.push(boundPort + '.setTx(' + tx + ');');
    configure.push('#endif', beginPort.trimEnd(), '#endif');
    beginPort = configure.join('\n') + '\n';
  }
  return beginPort + varName + '.begin(' + boundPort + ');\n';
};

Arduino.forBlock['rfid_reader_start'] = function(block, generator) {
  rfidReaderEnsureLib(generator);
  return rfidReaderGetVar(block) + '.startReading();\n';
};

Arduino.forBlock['rfid_reader_stop'] = function(block, generator) {
  rfidReaderEnsureLib(generator);
  return rfidReaderGetVar(block) + '.stopReading();\n';
};

Arduino.forBlock['rfid_reader_check_tag'] = function(block, generator) {
  rfidReaderEnsureLib(generator);
  generator.addFunction('ailySparkFunRfidTagAvailable', `bool ailySparkFunRfidTagAvailable(RFID &reader) {
  if (!reader.check()) return false;
  // A successful inventory record contains metadata, an optional data field, then PC, EPC and CRC.
  const uint8_t *msg = reader.msg;
  const unsigned end = 5u + msg[1];
  if (msg[2] != TMR_SR_OPCODE_READ_TAG_ID_MULTIPLE || msg[3] || msg[4] || end < 29 || end + 2 > sizeof(reader.msg)) return false;
  if (reader.parseResponse() != RESPONSE_IS_TAGFOUND) return false;
  const unsigned dataBits = (unsigned(msg[24]) << 8) | msg[25];
  if (dataBits > (end - 29u) * 8u) return false;
  const unsigned lengthAt = 27u + (dataBits + 7u) / 8u;
  if (lengthAt + 2 > end) return false;
  const unsigned epcBits = (unsigned(msg[lengthAt]) << 8) | msg[lengthAt + 1];
  return epcBits > 32 && epcBits <= (end - lengthAt - 2u) * 8u;
}`);
  return ['ailySparkFunRfidTagAvailable(' + rfidReaderGetVar(block) + ')', generator.ORDER_FUNCTION_CALL];
};
