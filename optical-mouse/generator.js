function generateOpticalMouseInit(block, generator, csPin) {
  // Variable rename listener
  if (!block._opticalMouseVarMonitorAttached) {
    block._opticalMouseVarMonitorAttached = true;
    block._opticalMouseVarLastName = block.getFieldValue('VAR') || 'mouse';
    registerVariableToBlockly(block._opticalMouseVarLastName, 'OpticalMouse');
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._opticalMouseVarLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, 'OpticalMouse');
          block._opticalMouseVarLastName = newName;
        }
      };
    }
  }

  const varName = block.getFieldValue('VAR') || 'mouse';
  const sclkPin = block.getFieldValue('SCLK');
  const dioPin = block.getFieldValue('DIO');
  const raw = String(block.getFieldValue('RESOLUTION') || '0.0405').trim();
  const numeric = Number(raw);
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw) || !Number.isFinite(numeric) || !Number.isFinite(Math.fround(numeric))) {
    throw new Error('Optical mouse resolution must be a finite number in mm/LSB.');
  }
  const resolution = numeric.toExponential();

  if (csPin === '-1') {
    generator.addLibrary('paw3204_trackball', '#include "paw3204_trackball.h"');
    generator.addObject(varName, 'Paw3204Trackball ' + varName + '(' + sclkPin + ', ' + dioPin + ', ' + resolution + 'f);');
  } else {
    generator.addLibrary('optical_mouse', '#include "optical_mouse.h"');
    generator.addObject(varName, 'OpticalMouse ' + varName + '(' + sclkPin + ', ' + dioPin + ', ' + csPin + ', ' + resolution + 'f);');
  }

  return varName + '.begin();\n';
}
Arduino.forBlock['optical_mouse_init'] = (block, generator) => generateOpticalMouseInit(block, generator, block.getFieldValue('CS'));
Arduino.forBlock['optical_mouse_init_two_wire'] = (block, generator) => generateOpticalMouseInit(block, generator, '-1');

Arduino.forBlock['optical_mouse_update'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'mouse';
  return varName + '.update();\n';
};

Arduino.forBlock['optical_mouse_get_x'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'mouse';
  return [varName + '.getX()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['optical_mouse_get_y'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'mouse';
  return [varName + '.getY()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['optical_mouse_has_motion'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'mouse';
  return [varName + '.hasMotion()', generator.ORDER_FUNCTION_CALL];
};

Arduino.forBlock['optical_mouse_reset'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'mouse';
  return varName + '.reset();\n';
};
