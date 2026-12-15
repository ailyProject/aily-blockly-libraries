// @aily-project/lib-df-peristaltic-pump-v2

// Per-instance callbacks. Names are unique per pump object so several pumps can coexist.
function ensurePumpCallbacks(generator, name) {
  generator.addFunction('pump_run_done_' + name, 'void ailyPumpRunDone_' + name + '(void) {\n  ailyPumpFinished_' + name + ' = true;\n}');
  generator.addFunction('pump_progress_' + name, 'void ailyPumpProgress_' + name + '(float volume, bool finished) {\n  ailyPumpVolume_' + name + ' = volume;\n  if (finished) {\n    ailyPumpFinished_' + name + ' = true;\n  }\n}');
}

// Shared helpers: they reset the finished flag and expose the predicted values the
// underlying class only returns through pointer parameters.
function ensurePumpHelpers(generator) {
  generator.addLibrary('DFRobot_PeristalticPump_V2', '#include "DFRobot_PeristalticPump_V2.h"');
  generator.addFunction('aily_pump_start_run', String.raw`
bool ailyPumpStartRun(DFRobot_PeristalticPump_V2 &pump, uint8_t speed, unsigned long runTime, volatile bool &finished) {
  bool started = pump.setPumpRun(speed, runTime);
  if (started) {
    finished = false;
  }
  return started;
}`);
  generator.addFunction('aily_pump_start_timer', String.raw`
bool ailyPumpStartTimer(DFRobot_PeristalticPump_V2 &pump, unsigned long runTime, volatile float &volume, volatile bool &finished) {
  float predictedVolume = 0.0f;
  if (!pump.timerPump(runTime, &predictedVolume)) {
    return false;
  }
  volume = 0.0f;
  finished = false;
  return true;
}`);
  generator.addFunction('aily_pump_start_volume', String.raw`
bool ailyPumpStartVolume(DFRobot_PeristalticPump_V2 &pump, float targetVolume, volatile float &runTime, volatile bool &finished) {
  float predictedRunTime = 0.0f;
  if (!pump.volumePump(targetVolume, &predictedRunTime)) {
    return false;
  }
  runTime = predictedRunTime;
  finished = false;
  return true;
}`);
  generator.addFunction('aily_pump_calibrate', String.raw`
bool ailyPumpCalibrate(DFRobot_PeristalticPump_V2 &pump, float measuredVolume) {
  if (measuredVolume <= 0.0f) {
    return false;
  }
  unsigned long runMs = (unsigned long)CALIBRATION_TIME * 1000UL;
  if (!pump.setPumpRun(180, runMs)) {
    return false;
  }
  unsigned long startMs = millis();
  while (millis() - startMs < runMs) {
    pump.updatePumpStatus();
    delay(10);
  }
  pump.stopPump();
  float flowRate = measuredVolume / (float)CALIBRATION_TIME;
  EEPROM.put(FLOW_RATE_ADDRESS, flowRate);
#if defined(ESP32)
  return EEPROM.commit();
#else
  return true;
#endif
}`);
  generator.addLibrary('EEPROM', '#include <EEPROM.h>');
}

Arduino.forBlock["pump_init"] = function (block, generator) {
  registerVariableToBlockly(block.getFieldValue("NAME"), "PeristalticPump");
  const name = block.getFieldValue('NAME')
  const pin = block.getFieldValue('PIN')
  generator.addLibrary('DFRobot_PeristalticPump_V2', '#include "DFRobot_PeristalticPump_V2.h"')
  generator.addObject('pump_object_' + name, 'DFRobot_PeristalticPump_V2 ' + name + '(' + pin + ');')
  generator.addVariable('pump_finished_' + name, 'volatile bool ailyPumpFinished_' + name + ' = true;')
  generator.addVariable('pump_volume_' + name, 'volatile float ailyPumpVolume_' + name + ' = 0.0f;')
  generator.addVariable('pump_runtime_' + name, 'volatile float ailyPumpRunTime_' + name + ' = 0.0f;')
  ensurePumpCallbacks(generator, name)
  generator.addSetupBegin('pump_begin_' + name, name + '.begin();\n' + name + '.setPumpRunDoneCallback(ailyPumpRunDone_' + name + ');\n' + name + '.setTimerPumpCallback(ailyPumpProgress_' + name + ', 50);\n' + name + '.setVolumePumpCallback(ailyPumpProgress_' + name + ', 50);')
  return ''
};

Arduino.forBlock["pump_update"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return name + '.updatePumpStatus();\n'
};

Arduino.forBlock["pump_start_run"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const speed = generator.valueToCode(block, 'SPEED', generator.ORDER_ATOMIC) || '180'
  const time = generator.valueToCode(block, 'TIME', generator.ORDER_ATOMIC) || '5000'
  ensurePumpHelpers(generator)
  return ['(ailyPumpStartRun(' + name + ', (uint8_t)' + speed + ', (unsigned long)' + time + ', ailyPumpFinished_' + name + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["pump_start_timer"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const time = generator.valueToCode(block, 'TIME', generator.ORDER_ATOMIC) || '5000'
  ensurePumpHelpers(generator)
  return ['(ailyPumpStartTimer(' + name + ', (unsigned long)' + time + ', ailyPumpVolume_' + name + ', ailyPumpFinished_' + name + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["pump_start_volume"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const volume = generator.valueToCode(block, 'VOLUME', generator.ORDER_ATOMIC) || '100'
  ensurePumpHelpers(generator)
  return ['(ailyPumpStartVolume(' + name + ', (float)' + volume + ', ailyPumpRunTime_' + name + ', ailyPumpFinished_' + name + '))', generator.ORDER_FUNCTION_CALL]
};

Arduino.forBlock["pump_stop"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return name + '.stopPump();\n'
};

Arduino.forBlock["pump_is_finished"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(ailyPumpFinished_' + name + ')', generator.ORDER_ATOMIC]
};

Arduino.forBlock["pump_volume"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(ailyPumpVolume_' + name + ')', generator.ORDER_ATOMIC]
};

Arduino.forBlock["pump_planned_runtime"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  return ['(ailyPumpRunTime_' + name + ')', generator.ORDER_ATOMIC]
};

Arduino.forBlock["pump_calibrate"] = function (block, generator) {
  const name = generator.getValue(block, 'NAME', 'field_variable')
  const volume = generator.valueToCode(block, 'VOLUME', generator.ORDER_ATOMIC) || '100'
  ensurePumpHelpers(generator)
  return ['(ailyPumpCalibrate(' + name + ', (float)' + volume + '))', generator.ORDER_FUNCTION_CALL]
};
