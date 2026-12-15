Arduino.yans31Object = function(block) {
  const field = block.getField('VAR');
  return field ? field.getText() : 'vision';
};
Arduino.yans31Include = function(generator) {
  generator.addLibrary('yans31vision', '#include <YANS31Vision.h>');
};

Arduino.forBlock['yans31_init'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = block.getFieldValue('VAR') || 'vision';
  if (!block._yans31NameMonitor) {
    block._yans31NameMonitor = true;
    block._yans31LastName = name;
    registerVariableToBlockly(name, 'YANS31Vision');
    const field = block.getField('VAR');
    if (field) {
      const previous = field.onFinishEditing_;
      field.onFinishEditing_ = function(newName) {
        if (typeof previous === 'function') previous.call(this, newName);
        if (newName && newName !== block._yans31LastName) {
          renameVariableInBlockly(block, block._yans31LastName, newName, 'YANS31Vision');
          block._yans31LastName = newName;
        }
      };
    }
  }
  generator.addObject('yans31_' + name, 'YANS31Vision ' + name + ';');
  const SERIAL = block.getFieldValue('SERIAL');
  return `${name}.begin(${SERIAL});\n`;
};

Arduino.forBlock['yans31_mode'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const MODE = block.getFieldValue('MODE');
  return `${name}.setMode(${MODE});\n`;
};

Arduino.forBlock['yans31_request'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.request()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_available'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.available()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_poll'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return `${name}.poll();\n`;
};

Arduino.forBlock['yans31_count'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.count()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_ping'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.ping()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_status'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.lastStatus()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_result_mode'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.resultMode()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_seq'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.resultSeq()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_line_request'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.requestLine()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_line_available'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.lineAvailable()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_xz_available'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.xiaozhiAvailable()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_xz_count'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.xiaozhiCount()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_xz_line'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.xiaozhiLine()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_rebooted'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.rebooted()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const INDEX = generator.valueToCode(block, 'INDEX', generator.ORDER_NONE) || "0";
  const PROPERTY = block.getFieldValue('PROPERTY');
  return [`${name}.result(${INDEX}).${PROPERTY}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_name'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const INDEX = generator.valueToCode(block, 'INDEX', generator.ORDER_NONE) || "0";
  return [`String(${name}.result(${INDEX}).name)`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_target'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const TARGET = block.getFieldValue('TARGET');
  return `${name}.setTarget(${TARGET});\n`;
};

Arduino.forBlock['yans31_score'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const SCORE = generator.valueToCode(block, 'SCORE', generator.ORDER_NONE) || "50";
  return `${name}.setMinScore(${SCORE});\n`;
};

Arduino.forBlock['yans31_push'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ON = block.getFieldValue('ON');
  return `${name}.setPush(${ON});\n`;
};

Arduino.forBlock['yans31_line_push'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ON = block.getFieldValue('ON');
  return `${name}.setLinePush(${ON});\n`;
};

Arduino.forBlock['yans31_fast'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ON = block.getFieldValue('ON');
  return `${name}.setFastFps(${ON});\n`;
};

Arduino.forBlock['yans31_exposure'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const EV = generator.valueToCode(block, 'EV', generator.ORDER_NONE) || "0";
  return `${name}.setExposure(${EV});\n`;
};

Arduino.forBlock['yans31_timeout'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const MS = generator.valueToCode(block, 'MS', generator.ORDER_NONE) || "500";
  return `${name}.setTimeout(${MS});\n`;
};

Arduino.forBlock['yans31_enroll'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const NAME = generator.valueToCode(block, 'NAME', generator.ORDER_NONE) || "\"Alice\"";
  return [`${name}.enrollFace(String(${NAME}).c_str())`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_delete'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "0";
  return `${name}.deleteFace(${ID});\n`;
};

Arduino.forBlock['yans31_clear_faces'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return `${name}.clearFaces();\n`;
};

Arduino.forBlock['yans31_enroll_id'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return [`${name}.lastEnrollId()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_qr'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addFunction('yans31_qr_text_helper', "String yans31QR(YANS31Vision &v) { char text[YV_QR_TEXT_MAX] = {}; return v.getQRText(text, sizeof(text)) ? String(text) : String(\"\"); }");
  return [`yans31QR(${name})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_face_name'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "1";
  generator.addFunction('yans31_face_name_helper', "String yans31FaceName(YANS31Vision &v, int16_t id) { char text[YV_NAME_LEN] = {}; return v.getFaceName(id, text, sizeof(text)) ? String(text) : String(\"\"); }");
  return [`yans31FaceName(${name}, ${ID})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_line_set'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const COLOR = block.getFieldValue('COLOR');
  const THRESHOLD = generator.valueToCode(block, 'THRESHOLD', generator.ORDER_NONE) || "0";
  return `${name}.setLine(${COLOR}, ${THRESHOLD});\n`;
};

Arduino.forBlock['yans31_line_fresh'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const AGE = generator.valueToCode(block, 'AGE', generator.ORDER_NONE) || "150";
  return [`${name}.lineFresh(${AGE})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_line_value'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const PROPERTY = block.getFieldValue('PROPERTY');
  return [`${name}.line().${PROPERTY}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_xz_object'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const INDEX = generator.valueToCode(block, 'INDEX', generator.ORDER_NONE) || "0";
  return [`String(${name}.xiaozhiObject(${INDEX}))`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_xz_has'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const WORD = generator.valueToCode(block, 'WORD', generator.ORDER_NONE) || "\"cup\"";
  return [`${name}.xiaozhiHas(String(${WORD}).c_str())`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_gesture_id'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const ID = block.getFieldValue('ID');
  return [`${ID}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_color_id'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const ID = block.getFieldValue('ID');
  return [`${ID}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_attach_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const SERIAL = block.getFieldValue('SERIAL');
  return [`${name}.begin(${SERIAL})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_version'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const PART = block.getFieldValue('PART');
  return [`${name}.${PART}()`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_status_read'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_state_' + name, 'YVStatus yans31_status_' + name + ' = {};');
  return [`${name}.getStatus(yans31_status_${name})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_status_value'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_state_' + name, 'YVStatus yans31_status_' + name + ' = {};');
  const PROPERTY = block.getFieldValue('PROPERTY');
  return [`yans31_status_${name}.${PROPERTY}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_mode_wait'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const MODE = block.getFieldValue('MODE');
  const WAIT = generator.valueToCode(block, 'WAIT', generator.ORDER_NONE) || "8000";
  return [`${name}.setMode(${MODE}, ${WAIT})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_target_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "255";
  return [`${name}.setTarget(${ID})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_score_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const SCORE = generator.valueToCode(block, 'SCORE', generator.ORDER_NONE) || "50";
  return [`${name}.setMinScore(${SCORE})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_exposure_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const EV = generator.valueToCode(block, 'EV', generator.ORDER_NONE) || "0";
  return [`${name}.setExposure(${EV})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_push_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ON = block.getFieldValue('ON');
  return [`${name}.setPush(${ON})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_fast_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ON = block.getFieldValue('ON');
  return [`${name}.setFastFps(${ON})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_line_push_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ON = block.getFieldValue('ON');
  return [`${name}.setLinePush(${ON})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_line_set_result'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const COLOR = generator.valueToCode(block, 'COLOR', generator.ORDER_NONE) || "0";
  const THRESHOLD = generator.valueToCode(block, 'THRESHOLD', generator.ORDER_NONE) || "0";
  return [`${name}.setLine(${COLOR}, ${THRESHOLD})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_enroll_wait'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const NAME = generator.valueToCode(block, 'NAME', generator.ORDER_NONE) || "\"Alice\"";
  const WAIT = generator.valueToCode(block, 'WAIT', generator.ORDER_NONE) || "5000";
  return [`${name}.enrollFace(String(${NAME}).c_str(), ${WAIT})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_delete_wait'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "0";
  const WAIT = generator.valueToCode(block, 'WAIT', generator.ORDER_NONE) || "5000";
  return [`${name}.deleteFace(${ID}, ${WAIT})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_clear_wait'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const WAIT = generator.valueToCode(block, 'WAIT', generator.ORDER_NONE) || "5000";
  return [`${name}.clearFaces(${WAIT})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_faces_list'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_faces_' + name, 'uint16_t yans31_faces_' + name + '[100] = {};');
  const MAX = generator.valueToCode(block, 'MAX', generator.ORDER_NONE) || "100";
  return [`${name}.listFaces(yans31_faces_${name}, (uint8_t)constrain(${MAX}, 0, 100))`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_faces_id'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_faces_' + name, 'uint16_t yans31_faces_' + name + '[100] = {};');
  const INDEX = generator.valueToCode(block, 'INDEX', generator.ORDER_NONE) || "0";
  return [`yans31_faces_${name}[(uint8_t)constrain(${INDEX}, 0, 99)]`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_qr_read'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_qr_' + name, 'char yans31_qr_' + name + '[YV_QR_TEXT_MAX] = {};\nuint16_t yans31_qr_age_' + name + ' = 0;');
  return [`${name}.getQRText(yans31_qr_${name}, sizeof(yans31_qr_${name}), &yans31_qr_age_${name})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_qr_cached'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_qr_' + name, 'char yans31_qr_' + name + '[YV_QR_TEXT_MAX] = {};\nuint16_t yans31_qr_age_' + name + ' = 0;');
  return [`String(yans31_qr_${name})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_qr_age'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_qr_' + name, 'char yans31_qr_' + name + '[YV_QR_TEXT_MAX] = {};\nuint16_t yans31_qr_age_' + name + ' = 0;');
  return [`yans31_qr_age_${name}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_face_name_read'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_face_buffer_' + name, 'char yans31_face_buffer_' + name + '[YV_NAME_LEN] = {};');
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "1";
  return [`${name}.getFaceName(${ID}, yans31_face_buffer_${name}, YV_NAME_LEN)`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_band_found'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const BAND = generator.valueToCode(block, 'BAND', generator.ORDER_NONE) || "0";
  return [`(${name}.lineBand(${BAND}) != nullptr)`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_band_value'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const BAND = generator.valueToCode(block, 'BAND', generator.ORDER_NONE) || "0";
  const PROPERTY = block.getFieldValue('PROPERTY');
  const suffix = PROPERTY.replace(/[^a-zA-Z0-9_]/g, '');
  generator.addFunction('yans31_band_' + suffix, `int16_t yans31_band_${suffix}(YANS31Vision &v, uint8_t band) { const YVResult *result = v.lineBand(band); return result ? result->${PROPERTY} : 0; }`);
  return [`yans31_band_${suffix}(${name}, ${BAND})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_config_reset'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_config_' + name, 'YVLineConfig yans31_config_' + name + ';');
  return `yans31_config_${name} = YVLineConfig();\n`;
};

Arduino.forBlock['yans31_config_set'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_config_' + name, 'YVLineConfig yans31_config_' + name + ';');
  const PROPERTY = block.getFieldValue('PROPERTY');
  const VALUE = generator.valueToCode(block, 'VALUE', generator.ORDER_NONE) || "0";
  return `yans31_config_${name}.${PROPERTY} = ${VALUE};\n`;
};

Arduino.forBlock['yans31_config_value'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_config_' + name, 'YVLineConfig yans31_config_' + name + ';');
  const PROPERTY = block.getFieldValue('PROPERTY');
  return [`yans31_config_${name}.${PROPERTY}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_config_send'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_config_' + name, 'YVLineConfig yans31_config_' + name + ';');
  return [`${name}.setLineConfig(yans31_config_${name})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_config_read'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_config_' + name, 'YVLineConfig yans31_config_' + name + ';');
  return [`${name}.getLineConfig(yans31_config_${name})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_baud_set'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  const BAUD = block.getFieldValue('BAUD');
  const WAIT = block.getFieldValue('WAIT');
  return [`${name}.setBaud(${BAUD}, ${WAIT})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_baud_value'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const INDEX = generator.valueToCode(block, 'INDEX', generator.ORDER_NONE) || "4";
  return [`YANS31Vision::baudValue(${INDEX})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_baud_index'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const BAUD = generator.valueToCode(block, 'BAUD', generator.ORDER_NONE) || "115200";
  return [`YANS31Vision::baudIndex(${BAUD})`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_coco_id_of'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const WORD = generator.valueToCode(block, 'WORD', generator.ORDER_NONE) || "\"cup\"";
  return [`YANS31Vision::cocoIdOf(String(${WORD}).c_str())`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_label'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const KIND = block.getFieldValue('KIND');
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "0";
  return [`String(YANS31Vision::${KIND}(${ID}))`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_coco_name_buffer'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_qr_' + name, 'char yans31_qr_' + name + '[YV_QR_TEXT_MAX] = {};\nuint16_t yans31_qr_age_' + name + ' = 0;');
  const ID = generator.valueToCode(block, 'ID', generator.ORDER_NONE) || "0";
  return [`YANS31Vision::cocoName(${ID}, yans31_qr_${name}, sizeof(yans31_qr_${name}))`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_event_bind'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_event_' + name, 'uint8_t yans31_event_' + name + ' = 0;\nuint8_t yans31_event_status_' + name + ' = 0;\nint16_t yans31_event_value_' + name + ' = 0;');
  const DO = generator.statementToCode(block, 'DO');
  generator.addFunction('yans31_event_handler_' + name, `void yans31_event_handler_${name}(uint8_t event, uint8_t status, int16_t value) {
yans31_event_${name} = event;
yans31_event_status_${name} = status;
yans31_event_value_${name} = value;
${DO}}`);
  return `${name}.onEvent(yans31_event_handler_${name});
`;
};

Arduino.forBlock['yans31_event_unbind'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  return `${name}.onEvent(nullptr);\n`;
};

Arduino.forBlock['yans31_event_value'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_event_' + name, 'uint8_t yans31_event_' + name + ' = 0;\nuint8_t yans31_event_status_' + name + ' = 0;\nint16_t yans31_event_value_' + name + ' = 0;');
  const PROPERTY = block.getFieldValue('PROPERTY');
  const variable = { event: 'yans31_event_', status: 'yans31_event_status_', value: 'yans31_event_value_' }[PROPERTY];
  return [variable + name, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_connect'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_connect_' + name, 'uint32_t yans31_connect_baud_' + name + ' = 0;\nbool yans31_connected_' + name + ' = false;');
  const SERIAL = block.getFieldValue('SERIAL');
  const BAUD = generator.valueToCode(block, 'BAUD', generator.ORDER_NONE) || "115200";
  const DO = generator.statementToCode(block, 'DO');
  const reopen = DO.trim() || `${SERIAL}.end();
${SERIAL}.begin(baud);
`;
  generator.addFunction('yans31_reopen_' + name, `void yans31_reopen_${name}(uint32_t baud) {
yans31_connect_baud_${name} = baud;
${reopen}}`);
  return `yans31_connected_${name} = ${name}.connect(${SERIAL}, yans31_reopen_${name}, ${BAUD});
`;
};

Arduino.forBlock['yans31_connect_baud'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_connect_' + name, 'uint32_t yans31_connect_baud_' + name + ' = 0;\nbool yans31_connected_' + name + ' = false;');
  return [`yans31_connect_baud_${name}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_connected'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_connect_' + name, 'uint32_t yans31_connect_baud_' + name + ' = 0;\nbool yans31_connected_' + name + ' = false;');
  return [`yans31_connected_${name}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_constant'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const VALUE = block.getFieldValue('VALUE');
  return [`${VALUE}`, generator.ORDER_ATOMIC];
};

Arduino.forBlock['yans31_face_name_cached'] = function(block, generator) {
  Arduino.yans31Include(generator);
  const name = Arduino.yans31Object(block);
  generator.addObject('yans31_face_buffer_' + name, 'char yans31_face_buffer_' + name + '[YV_NAME_LEN] = {};');
  return [`String(yans31_face_buffer_${name})`, generator.ORDER_ATOMIC];
};
