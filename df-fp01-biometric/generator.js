// @aily-project/lib-df-fp01-biometric

// Shared state and helpers for the FP01 wrapper blocks.
function ensureFp01Helpers(generator) {
  generator.addLibrary('DFRobot_Biometric', '#include "DFRobot_Biometric.h"');
  generator.addVariable('aily_fp01_last_id', 'uint16_t ailyFp01LastId = 0;');
  generator.addVariable('aily_fp01_user', 'DFRobot_Biometric::sId_t ailyFp01User = { 0, DFRobot_Biometric::eFaceUser, DFRobot_Biometric::eRoleNormal, { 0 } };');
  generator.addFunction('aily_fp01_wait_ready', String.raw`
bool ailyFp01WaitReady(DFRobot_Biometric &sensor, unsigned long timeoutMs) {
  unsigned long startMs = millis();
  while (millis() - startMs < timeoutMs) {
    if (sensor.checkState()) {
      return true;
    }
    delay(200);
  }
  return sensor.checkState();
}`);
  generator.addFunction('aily_fp01_enroll', String.raw`
int8_t ailyFp01Enroll(DFRobot_Biometric &sensor, uint8_t kind, const char *userName, uint8_t isAdmin) {
  uint16_t assignedId = 0;
  int8_t result = sensor.enrollUser((DFRobot_Biometric::eUserKind_t)kind, userName, &assignedId, (DFRobot_Biometric::eIsAdmin_t)isAdmin);
  if (result == 1) {
    ailyFp01LastId = assignedId;
  }
  return result;
}`);
  generator.addFunction('aily_fp01_recognize', String.raw`
int8_t ailyFp01Recognize(DFRobot_Biometric &sensor) {
  return sensor.getRecognitionResult(&ailyFp01User);
}`);
  generator.addFunction('aily_fp01_face_ids', String.raw`
String ailyFp01FaceIds(DFRobot_Biometric &sensor) {
  int16_t nums = sensor.getAllNumsFaceUserIDs();
  if (nums <= 0) {
    return String("");
  }
  if (nums > 50) {
    nums = 50;
  }
  uint16_t ids[50];
  if (sensor.getAllFaceUserIDs(ids, 50) != 0) {
    return String("");
  }
  String list;
  for (int16_t i = 0; i < nums; i++) {
    if (i > 0) {
      list += ",";
    }
    list += String(ids[i]);
  }
  return list;
}`);
}

Arduino.forBlock["fp01_init"] = function (block, generator) {
  registerVariableToBlockly(block.getFieldValue("NAME"), "FP01");
  const name = block.getFieldValue('NAME')
  const serial = block.getFieldValue('SERIAL')
  const rx = block.getFieldValue('RX')
  const tx = block.getFieldValue('TX')
  generator.addLibrary('DFRobot_Biometric', '#include "DFRobot_Biometric.h"')
  generator.addVariable('fp01_object_' + name, 'DFRobot_Biometric ' + name + '(' + serial + ');')
  // The USB CDC port only accepts begin(baud); hardware UARTs get explicit pins.
  const serialBegin = serial === 'Serial'
    ? serial + '.begin(115200);'
    : '#if defined(ESP32)\n  ' + serial + '.begin(115200, SERIAL_8N1, ' + rx + ', ' + tx + ');\n#else\n  ' + serial + '.begin(115200);\n#endif'
  generator.addSetupBegin('fp01_serial_' + name, serialBegin + '\ndelay(2000);')
  return ''
};

Arduino.forBlock["fp01_is_ready"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(' + name + '.checkState())', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_wait_ready"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const timeout = generator.valueToCode(block, 'TIMEOUT', generator.ORDER_ATOMIC) || '5000'
  ensureFp01Helpers(generator)
  return ['(ailyFp01WaitReady(' + name + ', ' + timeout + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_enroll"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const kind = block.getFieldValue('KIND')
  const role = block.getFieldValue('ROLE')
  const userName = generator.valueToCode(block, 'USER_NAME', generator.ORDER_ATOMIC) || '"user1"'
  ensureFp01Helpers(generator)
  return ['(ailyFp01Enroll(' + name + ', ' + kind + ', ' + userName + ', ' + role + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_last_enroll_id"] = function (block, generator) {
  ensureFp01Helpers(generator)
  return ['(ailyFp01LastId)', generator.ORDER_ATOMIC]
};

Arduino.forBlock["fp01_recognize"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  ensureFp01Helpers(generator)
  return ['(ailyFp01Recognize(' + name + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_recognized_id"] = function (block, generator) {
  ensureFp01Helpers(generator)
  return ['(ailyFp01User.id)', generator.ORDER_MEMBER]
};

Arduino.forBlock["fp01_recognized_name"] = function (block, generator) {
  ensureFp01Helpers(generator)
  return ['String(ailyFp01User.userName)', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_recognized_is_admin"] = function (block, generator) {
  ensureFp01Helpers(generator)
  return ['(ailyFp01User.isAdmin == DFRobot_Biometric::eRoleAdmin)', generator.ORDER_EQUALITY]
};

Arduino.forBlock["fp01_recognized_is_face"] = function (block, generator) {
  ensureFp01Helpers(generator)
  return ['(ailyFp01User.kind == DFRobot_Biometric::eFaceUser)', generator.ORDER_EQUALITY]
};

Arduino.forBlock["fp01_face_count"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(' + name + '.getAllNumsFaceUserIDs())', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_palm_count"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(' + name + '.getAllNumsPalmUserIDs())', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_face_ids"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  ensureFp01Helpers(generator)
  return ['(ailyFp01FaceIds(' + name + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["fp01_delete_user"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const userId = generator.valueToCode(block, 'USER_ID', generator.ORDER_ATOMIC) || '0'
  return ['(' + name + '.deleteUser(' + userId + ') == 1)', generator.ORDER_EQUALITY]
};

Arduino.forBlock["fp01_delete_all"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(' + name + '.deleteAllUser() == 1)', generator.ORDER_EQUALITY]
};

Arduino.forBlock["fp01_set_led"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const color = block.getFieldValue('COLOR')
  const state = block.getFieldValue('STATE')
  return ['(' + name + '.ledColor(' + color + ', ' + state + ') == 1)', generator.ORDER_EQUALITY]
};
