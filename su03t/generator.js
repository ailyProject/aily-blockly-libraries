'use strict';

// SU-03T语音识别模块代码生成器
function su03tUsesEsp32HardwareSerial() {
  const boardConfig = typeof window !== 'undefined' ? window['boardConfig'] : null;
  const core = boardConfig && boardConfig.core ? boardConfig.core : '';
  return core.indexOf('esp32') > -1;
}

function su03tSerialObject(mode) {
  return su03tUsesEsp32HardwareSerial() || mode === 'software' ? 'su03tSerial' : 'Serial2';
}

// 初始化语音识别模块
Arduino.forBlock['su03t_init'] = function(block, generator) {
  const mode = block.getFieldValue('MODE');
  const rxPin = generator.valueToCode(block, 'RX_PIN', generator.ORDER_ATOMIC) || '2';
  const txPin = generator.valueToCode(block, 'TX_PIN', generator.ORDER_ATOMIC) || '3';

  // 添加必要的库和变量定义
  const useEsp32HardwareSerial = su03tUsesEsp32HardwareSerial();
  const serialObject = su03tSerialObject(mode);
  if (useEsp32HardwareSerial) {
    generator.addLibrary('HardwareSerial', '#include <HardwareSerial.h>');
    generator.addVariable('su03t_serial', 'HardwareSerial su03tSerial(1);');
    generator.addVariable('su03t_result', 'volatile int su03tResult = 0;');
    generator.addSetup('su03t_serial_begin', 'su03tSerial.begin(9600, SERIAL_8N1, ' + rxPin + ', ' + txPin + ');');
    generator.addSetup('su03t_result_init', 'su03tResult = 0;');
  } else if (mode === 'software') {
    generator.addLibrary('SoftwareSerial', '#include <SoftwareSerial.h>');
    generator.addVariable('su03t_serial', 'SoftwareSerial su03tSerial(' + rxPin + ',' + txPin + ');');
    generator.addVariable('su03t_result', 'volatile int su03tResult = 0;');
    
    // 添加串口初始化到setup
    generator.addSetup('su03t_serial_begin', 'su03tSerial.begin(9600);');
    generator.addSetup('su03t_result_init', 'su03tResult = 0;');
    
  } else { // hardware
    generator.addLibrary('HardwareSerial', '#include <HardwareSerial.h>');
    generator.addVariable('su03t_result', 'volatile int su03tResult = 0;');
    
    // 添加硬串口初始化到setup
    generator.addSetup('su03t_serial2_begin', 'Serial2.begin(9600, SERIAL_8N1, ' + rxPin + ', ' + txPin + ');');
    generator.addSetup('su03t_result_init', 'su03tResult = 0;');
  }

  // 添加串口通信相关的常量定义
  generator.addFunction('su03t_definitions', `
// SU-03T串口通信消息头
const unsigned char su03t_send_head[] = {0xaa, 0x55};

// SU-03T串口通信消息尾
const unsigned char su03t_send_foot[] = {0x55, 0xaa};

// SU-03T串口发送消息最大长度
#define SU03T_UART_SEND_MAX      32
#define SU03T_UART_MSG_HEAD_LEN  2
#define SU03T_UART_MSG_FOOT_LEN  2

// SU-03T串口发送消息号
#define SU03T_MSG_SPEAK_INTEGER      1
#define SU03T_MSG_SPEAK_DECIMAL      2
#define SU03T_MSG_SPEAK_TEXT1        3
#define SU03T_MSG_SPEAK_TEXT2        4
#define SU03T_MSG_SPEAK_TEXT3        5
#define SU03T_MSG_SPEAK_TEXT4        6
#define SU03T_MSG_SPEAK_TEXT5        7
#define SU03T_MSG_SPEAK_TEXT6        8
#define SU03T_MSG_SPEAK_TEXT7        9
#define SU03T_MSG_SPEAK_TEXT8        10
#define SU03T_MSG_SPEAK_TEXT9        11
#define SU03T_MSG_SPEAK_TEXT10       12
#define SU03T_MSG_SPEAK_TEXT11       13
#define SU03T_MSG_SPEAK_TEXT12       14
#define SU03T_MSG_SPEAK_TEXT13       15
#define SU03T_MSG_SPEAK_TEXT14       16
#define SU03T_MSG_SPEAK_TEXT15       17
#define SU03T_MSG_SPEAK_TEXT16       18
#define SU03T_MSG_SPEAK_TEXT17       19
#define SU03T_MSG_SPEAK_TEXT18       20
#define SU03T_MSG_SPEAK_TEXT19       21
#define SU03T_MSG_SPEAK_TEXT20       22
#define SU03T_MSG_SPEAK_TEXT21       23
#define SU03T_MSG_SPEAK_TEXT22       24
#define SU03T_MSG_SPEAK_TEXT23       25
#define SU03T_MSG_SPEAK_TEXT24       26
#define SU03T_MSG_SPEAK_TEXT25       27
#define SU03T_MSG_SPEAK_TEXT26       28
#define SU03T_MSG_SPEAK_TEXT27       29
#define SU03T_MSG_SPEAK_TEXT28       30
#define SU03T_MSG_SPEAK_TEXT29       31
#define SU03T_MSG_SPEAK_TEXT30       32
#define SU03T_MSG_SPEAK_TEXT31       33
#define SU03T_MSG_SPEAK_TEXT32       34
#define SU03T_MSG_SPEAK_TEXT33       35
#define SU03T_MSG_SPEAK_TEXT34       36

// SU-03T串口发送函数实现
void su03t_uart_send_impl(unsigned char* buff, int len) {
  for(int i = 0; i < len; i++) {
    ${serialObject}.write(buff[i]);
  }
}

`);

  return '';
};

// 刷新语音识别结果
Arduino.forBlock['su03t_refresh'] = function(block, generator) {
  const mode = block.getFieldValue('MODE');
  const serialObject = su03tSerialObject(mode);
  
  const code = `
if (${serialObject}.available() > 0) {
  su03tResult = ${serialObject}.read();
  Serial.println(su03tResult, HEX);
}
`;
  return code;
};

// 清除语音识别结果
Arduino.forBlock['su03t_clear_result'] = function(block, generator) {
  return 'su03tResult = 0;\n';
};

// 检查是否识别到指定指令
Arduino.forBlock['su03t_recognized'] = function(block, generator) {
  const command = generator.valueToCode(block, 'COMMAND', generator.ORDER_ATOMIC) || '0';
  const code = 'su03tResult == ' + command;
  return [code, generator.ORDER_ATOMIC];
};

// 获取预定义指令值
Arduino.forBlock['su03t_command'] = function(block, generator) {
  const command = block.getFieldValue('COMMAND');
  return [command, generator.ORDER_ATOMIC];
};

// 播报整数
Arduino.forBlock['su03t_speak_integer'] = function(block, generator) {
  const value = generator.valueToCode(block, 'VALUE', generator.ORDER_ATOMIC) || '0';
  
  generator.addFunction('su03t_speak_integer', `
void su03t_speak_integer(int32_t value) {
  const uint32_t bits = static_cast<uint32_t>(value);
  uint8_t frame[] = {0xaa, 0x55, SU03T_MSG_SPEAK_INTEGER, 0, 0, 0, 0, 0x55, 0xaa};
  for (unsigned i = 0; i < 4; ++i) frame[3 + i] = static_cast<uint8_t>(bits >> (8 * i));
  su03t_uart_send_impl(frame, sizeof(frame));
}
`);
  
  return 'su03t_speak_integer(' + value + ');\n';
};

// 播报小数
Arduino.forBlock['su03t_speak_decimal'] = function(block, generator) {
  const value = generator.valueToCode(block, 'VALUE', generator.ORDER_ATOMIC) || '0';
  
  generator.addFunction('su03t_speak_decimal', `
// The module always expects IEEE binary64, including on AVR where double is binary32.
static uint64_t su03t_decimal_bits(double value) {
#if __DBL_MANT_DIG__ == 53
  static_assert(sizeof(double) == 8, "SU-03T requires an IEEE floating-point type");
  uint64_t bits;
  memcpy(&bits, &value, sizeof(bits));
  return bits;
#elif __DBL_MANT_DIG__ == 24
  static_assert(sizeof(double) == 4, "SU-03T requires an IEEE floating-point type");
  uint32_t bits;
  memcpy(&bits, &value, sizeof(bits));
  const uint64_t sign = static_cast<uint64_t>(bits >> 31) << 63;
  const uint32_t exponent = (bits >> 23) & 0xff;
  uint32_t fraction = bits & 0x7fffff;
  if (exponent == 0xff) return sign | (UINT64_C(0x7ff) << 52) | (static_cast<uint64_t>(fraction) << 29);
  if (exponent == 0 && fraction == 0) return sign;
  int exponent64 = static_cast<int>(exponent) + (1023 - 127);
  if (exponent == 0) {
    exponent64 = 1023 - 126;
    while ((fraction & 0x800000UL) == 0) {
      fraction <<= 1;
      --exponent64;
    }
    fraction &= 0x7fffff;
  }
  return sign | (static_cast<uint64_t>(exponent64) << 52) | (static_cast<uint64_t>(fraction) << 29);
#else
#error Unsupported floating-point format for SU-03T
#endif
}

void su03t_speak_decimal(double value) {
  const uint64_t bits = su03t_decimal_bits(value);
  uint8_t frame[] = {0xaa, 0x55, SU03T_MSG_SPEAK_DECIMAL, 0, 0, 0, 0, 0, 0, 0, 0, 0x55, 0xaa};
  for (unsigned i = 0; i < 8; ++i) frame[3 + i] = static_cast<uint8_t>(bits >> (8 * i));
  su03t_uart_send_impl(frame, sizeof(frame));
}
`);
  
  return 'su03t_speak_decimal(' + value + ');\n';
};

// 播报预定义文本
Arduino.forBlock['su03t_speak_text'] = function(block, generator) {
  const textId = block.getFieldValue('TEXT');
  
  generator.addFunction('su03t_speak_text_' + textId, `
void su03t_speak_text_${textId}() {
  int i = 0;
  unsigned char buff[SU03T_UART_SEND_MAX] = {0};
  
  for (i = 0; i < SU03T_UART_MSG_HEAD_LEN; i++) {
    buff[i + 0] = su03t_send_head[i];
  }
  buff[2] = SU03T_MSG_SPEAK_TEXT${textId};
  
  for (i = 0; i < SU03T_UART_MSG_FOOT_LEN; i++) {
    buff[i + 3] = su03t_send_foot[i];
  }
  su03t_uart_send_impl(buff, 5);
}
`);
  
  return 'su03t_speak_text_' + textId + '();\n';
};
