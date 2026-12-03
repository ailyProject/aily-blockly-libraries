/**
 * PN532 NFC/RFID模块代码生成器
 * 支持SPI、I2C、UART接口，以及Mifare Classic、Mifare Ultralight、NTAG2xx等卡片操作
 */

// 全局变量存储最近读取的UID信息
let globalUID = [];
let globalUIDLength = 0;

// PN532 SPI软件接口创建
Arduino.forBlock['pn532_create_spi'] = function(block, generator) {
  // 设置变量重命名监听
  if (!block._pn532VarMonitorAttached) {
    block._pn532VarMonitorAttached = true;
    block._pn532VarLastName = block.getFieldValue('VAR') || 'nfc';
    // 初次注册变量到 Blockly 系统（仅执行一次）
    registerVariableToBlockly(block._pn532VarLastName, 'Adafruit_PN532');
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._pn532VarLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, 'Adafruit_PN532');
          block._pn532VarLastName = newName;
        }
      };
    }
  }

  const varName = block.getFieldValue('VAR') || 'nfc';
  const sck = block.getFieldValue('SCK');
  const miso = block.getFieldValue('MISO');
  const mosi = block.getFieldValue('MOSI');
  const ss = block.getFieldValue('SS');

  // 添加库和变量声明
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  generator.addLibrary('SPI', '#include <SPI.h>');
  generator.addVariable(varName, 'Adafruit_PN532 ' + varName + '(' + sck + ', ' + miso + ', ' + mosi + ', ' + ss + ');');

  return '';
};

// PN532 SPI硬件接口创建
Arduino.forBlock['pn532_create_spi_hw'] = function(block, generator) {
  // 设置变量重命名监听
  if (!block._pn532VarMonitorAttached) {
    block._pn532VarMonitorAttached = true;
    block._pn532VarLastName = block.getFieldValue('VAR') || 'nfc';
    // 初次注册变量到 Blockly 系统（仅执行一次）
    registerVariableToBlockly(block._pn532VarLastName, 'Adafruit_PN532');
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._pn532VarLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, 'Adafruit_PN532');
          block._pn532VarLastName = newName;
        }
      };
    }
  }

  const varName = block.getFieldValue('VAR') || 'nfc';
  const ss = block.getFieldValue('SS');

  // 添加库和变量声明
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  generator.addLibrary('SPI', '#include <SPI.h>');
  generator.addVariable(varName, 'Adafruit_PN532 ' + varName + '(' + ss + ');');

  return '';
};

// PN532 I2C接口创建
Arduino.forBlock['pn532_create_i2c'] = function(block, generator) {
  // 设置变量重命名监听
  if (!block._pn532VarMonitorAttached) {
    block._pn532VarMonitorAttached = true;
    block._pn532VarLastName = block.getFieldValue('VAR') || 'nfc';
    // 初次注册变量到 Blockly 系统（仅执行一次）
    registerVariableToBlockly(block._pn532VarLastName, 'Adafruit_PN532');
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._pn532VarLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, 'Adafruit_PN532');
          block._pn532VarLastName = newName;
        }
      };
    }
  }

  const varName = block.getFieldValue('VAR') || 'nfc';

  // 添加库和变量声明（简化版，使用I2C，无需引脚，使用-1表示不使用IRQ和RESET）
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  generator.addLibrary('Wire', '#include <Wire.h>');
  generator.addVariable(varName, 'Adafruit_PN532 ' + varName + '(-1, -1);');

  return '';
};

// PN532 I2C接口创建（带引脚版）
Arduino.forBlock['pn532_create_i2c_pins'] = function(block, generator) {
  // 设置变量重命名监听
  if (!block._pn532VarMonitorAttached) {
    block._pn532VarMonitorAttached = true;
    block._pn532VarLastName = block.getFieldValue('VAR') || 'nfc';
    // 初次注册变量到 Blockly 系统（仅执行一次）
    registerVariableToBlockly(block._pn532VarLastName, 'Adafruit_PN532');
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._pn532VarLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, 'Adafruit_PN532');
          block._pn532VarLastName = newName;
        }
      };
    }
  }

  const varName = block.getFieldValue('VAR') || 'nfc';
  const irq = block.getFieldValue('IRQ');
  const reset = block.getFieldValue('RESET');

  // 添加库和变量声明（带引脚版）
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  generator.addLibrary('Wire', '#include <Wire.h>');
  generator.addVariable(varName, 'Adafruit_PN532 ' + varName + '(' + irq + ', ' + reset + ');');

  return '';
};

// PN532初始化
Arduino.forBlock['pn532_begin'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  let code = varName + '.begin();\n';
  return code;
};

// 获取固件版本
Arduino.forBlock['pn532_get_firmware_version'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  const code = varName + '.getFirmwareVersion()';
  return [code, Arduino.ORDER_ATOMIC];
};

// SAM配置
Arduino.forBlock['pn532_sam_config'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  let code = varName + '.SAMConfig();\n';
  return code;
};

// 设置被动激活重试次数
Arduino.forBlock['pn532_set_passive_retries'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const retries = block.getFieldValue('RETRIES');

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  let code = varName + '.setPassiveActivationRetries(' + retries + ');\n';
  return code;
};

// 读取被动目标ID
Arduino.forBlock['pn532_read_passive_target'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const cardType = block.getFieldValue('CARDTYPE');
  const timeout = block.getFieldValue('TIMEOUT');

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加全局UID变量
  generator.addVariable('pn532_uid', 'uint8_t pn532_uid[7];');
  generator.addVariable('pn532_uid_length', 'uint8_t pn532_uid_length;');
  
  const code = varName + '.readPassiveTargetID(' + cardType + ', pn532_uid, &pn532_uid_length, ' + timeout + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// 获取UID长度
Arduino.forBlock['pn532_get_uid_length'] = function(block, generator) {
  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加全局UID变量
  generator.addVariable('pn532_uid', 'uint8_t pn532_uid[7];');
  generator.addVariable('pn532_uid_length', 'uint8_t pn532_uid_length;');
  
  const code = 'pn532_uid_length';
  return [code, Arduino.ORDER_ATOMIC];
};

// 获取UID字节
Arduino.forBlock['pn532_get_uid_byte'] = function(block, generator) {
  const index = Arduino.valueToCode(block, 'INDEX', Arduino.ORDER_ATOMIC) || '0';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加全局UID变量
  generator.addVariable('pn532_uid', 'uint8_t pn532_uid[7];');
  generator.addVariable('pn532_uid_length', 'uint8_t pn532_uid_length;');
  
  const code = 'pn532_uid[' + index + ']';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Classic认证
Arduino.forBlock['pn532_mifare_classic_authenticate'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const sector = block.getFieldValue('SECTOR');
  const keyType = block.getFieldValue('KEYTYPE');
  const key = generator.valueToCode(block, 'KEY', generator.ORDER_ATOMIC) || '"FFFFFFFFFFFF"';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加全局UID变量
  generator.addVariable('pn532_uid', 'uint8_t pn532_uid[7];');
  generator.addVariable('pn532_uid_length', 'uint8_t pn532_uid_length;');
  
  generator.addLibrary('AilyPn532Classic', '#include <AilyPn532Classic.h>');
  const code = 'aily_pn532::authenticateSector(' + varName + ', pn532_uid, pn532_uid_length, ' + sector + ', ' + keyType + ', ' + key + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Classic读取数据块（智能解析NDEF）
Arduino.forBlock['pn532_mifare_classic_read_block'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const blockNum = block.getFieldValue('BLOCK');

  generator.addLibrary('AilyPn532Classic', '#include <AilyPn532Classic.h>');
  const code = 'aily_pn532::readClassicBlock(' + varName + ', ' + blockNum + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Classic写入数据块
Arduino.forBlock['pn532_mifare_classic_write_block'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const blockNum = block.getFieldValue('BLOCK');
  const data = generator.valueToCode(block, 'DATA', generator.ORDER_ATOMIC) || '""';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加写入函数
  const writeFunc = `bool writeMifareClassicBlock(Adafruit_PN532& nfc, uint8_t blockNum, String data) {
  uint8_t buffer[16];
  memset(buffer, 0, 16);
  for (unsigned i = 0; i < sizeof(buffer) && i < data.length(); ++i) {
    buffer[i] = data[i];
  }
  return nfc.mifareclassic_WriteDataBlock(blockNum, buffer);
}`;
  generator.addFunction('writeMifareClassicBlock', writeFunc);
  
  const code = 'writeMifareClassicBlock(' + varName + ', ' + blockNum + ', ' + data + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Ultralight读取页面
Arduino.forBlock['pn532_mifare_ultralight_read_page'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const page = block.getFieldValue('PAGE');

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加读取函数
  const readFunc = `String readMifareUltralightPage(Adafruit_PN532& nfc, uint8_t page) {
  uint8_t data[4];
  if (nfc.mifareultralight_ReadPage(page, data)) {
    String result = "";
    for (int i = 0; i < 4; i++) {
      if (data[i] >= 32 && data[i] <= 126) {
        result += (char)data[i];
      } else {
        result += ".";
      }
    }
    return result;
  }
  return "";
}`;
  generator.addFunction('readMifareUltralightPage', readFunc);
  
  const code = 'readMifareUltralightPage(' + varName + ', ' + page + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Ultralight写入页面
Arduino.forBlock['pn532_mifare_ultralight_write_page'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const page = block.getFieldValue('PAGE');
  const data = generator.valueToCode(block, 'DATA', generator.ORDER_ATOMIC) || '""';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加写入函数
  const writeFunc = `bool writeMifareUltralightPage(Adafruit_PN532& nfc, uint8_t page, String data) {
  uint8_t buffer[4];
  memset(buffer, 0, 4);
  for (unsigned i = 0; i < sizeof(buffer) && i < data.length(); ++i) {
    buffer[i] = data[i];
  }
  return nfc.mifareultralight_WritePage(page, buffer);
}`;
  generator.addFunction('writeMifareUltralightPage', writeFunc);
  
  const code = 'writeMifareUltralightPage(' + varName + ', ' + page + ', ' + data + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// NTAG2xx读取页面
Arduino.forBlock['pn532_ntag2xx_read_page'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const page = block.getFieldValue('PAGE');

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加读取函数
  const readFunc = `String readNTAG2xxPage(Adafruit_PN532& nfc, uint8_t page) {
  uint8_t data[4];
  if (nfc.ntag2xx_ReadPage(page, data)) {
    String result = "";
    for (int i = 0; i < 4; i++) {
      if (data[i] >= 32 && data[i] <= 126) {
        result += (char)data[i];
      } else {
        result += ".";
      }
    }
    return result;
  }
  return "";
}`;
  generator.addFunction('readNTAG2xxPage', readFunc);
  
  const code = 'readNTAG2xxPage(' + varName + ', ' + page + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// NTAG2xx写入页面
Arduino.forBlock['pn532_ntag2xx_write_page'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const page = block.getFieldValue('PAGE');
  const data = generator.valueToCode(block, 'DATA', generator.ORDER_ATOMIC) || '""';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加写入函数
  const writeFunc = `bool writeNTAG2xxPage(Adafruit_PN532& nfc, uint8_t page, String data) {
  uint8_t buffer[4];
  memset(buffer, 0, 4);
  for (unsigned i = 0; i < sizeof(buffer) && i < data.length(); ++i) {
    buffer[i] = data[i];
  }
  return nfc.ntag2xx_WritePage(page, buffer);
}`;
  generator.addFunction('writeNTAG2xxPage', writeFunc);
  
  const code = 'writeNTAG2xxPage(' + varName + ', ' + page + ', ' + data + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Classic写入NDEF URI
Arduino.forBlock['pn532_mifare_classic_write_ndef_uri'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const sector = block.getFieldValue('SECTOR');
  const prefix = block.getFieldValue('PREFIX');
  const url = generator.valueToCode(block, 'URL', generator.ORDER_ATOMIC) || '""';
  generator.addLibrary('AilyPn532Classic', '#include <AilyPn532Classic.h>');
  generator.addVariable('pn532_uid', 'uint8_t pn532_uid[7];');
  generator.addVariable('pn532_uid_length', 'uint8_t pn532_uid_length;');
  const code = 'aily_pn532::writeClassicUri(' + varName + ', pn532_uid, pn532_uid_length, ' + sector + ', ' + prefix + ', ' + url + ')';
  return [code, Arduino.ORDER_ATOMIC];
};

// NTAG2xx写入NDEF URI
Arduino.forBlock['pn532_ntag2xx_write_ndef_uri'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';
  const prefix = block.getFieldValue('PREFIX');
  const url = generator.valueToCode(block, 'URL', generator.ORDER_ATOMIC) || '""';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  // 添加字符串转换函数
  const convertFunc = `char* stringToCharArray(String str) {
  static char buffer[256];
  str.toCharArray(buffer, 256);
  return buffer;
}`;
  generator.addFunction('stringToCharArray', convertFunc);
  
  // 添加长度计算函数
  const lengthFunc = `int getStringLength(String str) {
  return str.length();
}`;
  generator.addFunction('getStringLength', lengthFunc);
  
  const code = varName + '.ntag2xx_WriteNDEFURI(' + prefix + ', stringToCharArray(' + url + '), getStringLength(' + url + '))';
  return [code, Arduino.ORDER_ATOMIC];
};

// Mifare Classic格式化为NDEF
Arduino.forBlock['pn532_mifare_classic_format_ndef'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'nfc';

  // 添加库引用
  generator.addLibrary('PN532', '#include <Adafruit_PN532.h>');
  
  const code = varName + '.mifareclassic_FormatNDEF()';
  return [code, Arduino.ORDER_ATOMIC];
};