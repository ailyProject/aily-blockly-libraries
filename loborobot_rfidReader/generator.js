// RFID读卡器库 - 代码生成器

// 初始化RFID读卡器
Arduino.forBlock['rfid_setup'] = function(block, generator) {
  // 1. 设置变量重命名监听
  if (!block._rfidVarMonitorAttached) {
    block._rfidVarMonitorAttached = true;
    block._rfidVarLastName = block.getFieldValue('VAR') || 'rfidReader';
    // 初次注册变量到 Blockly 系统（仅执行一次）
    registerVariableToBlockly(block._rfidVarLastName, 'RFIDReader');
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._rfidVarLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, 'RFIDReader');
          block._rfidVarLastName = newName;
        }
      };
    }
  }

  // 2. 参数提取
  const varName = block.getFieldValue('VAR') || 'rfidReader';
  const rxPin = block.getFieldValue('RX_PIN');
  const txPin = block.getFieldValue('TX_PIN');
  const enablePin = block.getFieldValue('ENABLE_PIN');

  // 3. 添加库引用
  generator.addLibrary('#include <SoftwareSerial.h>', '#include <SoftwareSerial.h>');

  // 4. 注册变量到Blockly系统

  // 5. 声明变量
  generator.addVariable('SoftwareSerial ' + varName, 'SoftwareSerial ' + varName + '(' + rxPin + ', ' + txPin + ');');
  generator.addVariable('int ' + varName + '_enablePin', 'int ' + varName + '_enablePin = ' + enablePin + ';');
  generator.addVariable('String ' + varName + '_currentTag', 'String ' + varName + '_currentTag = "";');
  generator.addVariable('String ' + varName + '_lastTag', 'String ' + varName + '_lastTag = "";');

  // Keep the partial frame between loop iterations. Consume at most one complete
  // frame per call so back-to-back tags are delivered in arrival order.
  generator.addVariable('bool ' + varName + '_received', 'bool ' + varName + '_received = false;');
  const readFunctionName = varName + '_readTag';
  generator.addFunction(readFunctionName, `bool ${readFunctionName}(String &tagString) {
  static char code[11];
  static int8_t length = -1;
  int remaining = ${varName}.available();
  while (remaining-- > 0) {
    int value = ${varName}.read();
    if (value == '\\n') {
      length = 0;
    } else if (value == '\\r') {
      bool complete = length == 10;
      length = -1;
      if (complete) {
        code[10] = 0;
        tagString = code;
        return true;
      }
    } else if (length >= 0) {
      if (value >= 0x20 && value <= 0x7e && length < 10) code[length++] = (char)value;
      else length = -1;
    }
  }
  return false;
}`);

  // 7. 生成初始化代码
  let setupCode = '';
  setupCode += varName + '.begin(2400);\n';
  setupCode += 'pinMode(' + varName + '_enablePin, OUTPUT);\n';
  setupCode += 'digitalWrite(' + varName + '_enablePin, LOW);\n';

  generator.addSetupBegin(varName + '_setup', setupCode);

  return '';
};

// 当RFID读取到标签时（事件回调块 - hat模式）
Arduino.forBlock['rfid_on_tag_read'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'rfidReader';
  const tagVarField = block.getField('TAG_VAR');
  const tagVarName = tagVarField ? tagVarField.getText() : 'tagID';
  const handlerCode = generator.statementToCode(block, 'HANDLER') || '';

  // 注册标签ID变量
  registerVariableToBlockly(tagVarName, 'String');
  generator.addVariable('String ' + tagVarName, 'String ' + tagVarName + ' = "";');

  // 在loop中添加读取和回调逻辑
  registerRfidPolling(generator, varName);
  const loopCode = `if (${varName}_received && ${varName}_currentTag != ${varName}_lastTag) {
  ${varName}_lastTag = ${varName}_currentTag;
  ${tagVarName} = ${varName}_currentTag;
${handlerCode}
}
`;

  generator.addLoopBegin(varName + '_tag_check', loopCode);

  return ''; // hat模式块返回空字符串
};

// 检查RFID是否有数据可读
Arduino.forBlock['rfid_available'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'rfidReader';

  const code = '(' + varName + '_received || ' + varName + '.available() > 0)';
  return [code, generator.ORDER_RELATIONAL];
};

// 读取RFID标签ID
Arduino.forBlock['rfid_read_tag'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'rfidReader';

  registerRfidPolling(generator, varName);
  const code = varName + '_currentTag';
  return [code, generator.ORDER_ATOMIC];
};

// 启用/禁用RFID读卡器
Arduino.forBlock['rfid_enable'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'rfidReader';
  const state = block.getFieldValue('STATE');

  const code = 'digitalWrite(' + varName + '_enablePin, ' + state + ');\n';
  return code;
};

function registerRfidPolling(generator, name) {
  generator.addLoopBegin(name + '_poll', name + '_received = ' + name + '_readTag(' + name + '_currentTag);');
}
