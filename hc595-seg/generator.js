// @aily-project/lib-hc595-seg

function hc595segName(generator, id) {
  if (typeof generator.getModelSymbol === 'function') {
    return generator.getModelSymbol(id, 'HC595Seg', { by: 'id' });
  }
  return generator.nameDB_.getName(id, 'VARIABLE');
}

Arduino.forBlock["hc595seg_init"] = function (block, generator) {
  const rawName = block.getFieldValue('NAME') || 'disp';
  const field = block.getField('NAME');
  if (!block._hc595segName) {
    block._hc595segName = rawName;
    const finish = field.onFinishEditing_;
    field.onFinishEditing_ = function (value) {
      if (finish) finish.call(this, value);
      const next = value || 'disp';
      if (block.workspace && next !== block._hc595segName) {
        const vars = block.workspace.getVariableMap();
        // Reference blocks may have created an unused default when the display had a custom name.
        const unused = next === 'disp' && vars.getVariable(next, 'HC595Seg');
        if (unused && !block.workspace.getAllBlocks(false).some(other =>
          other !== block && ((other.type === 'hc595seg_init' && other.getFieldValue('NAME') === next) ||
            other.getVarModels().includes(unused)))) {
          vars.deleteVariable(unused);
        }
        renameVariableInBlockly(block, block._hc595segName, next, 'HC595Seg');
        block._hc595segName = next;
      }
    };
  }
  registerVariableToBlockly(rawName, 'HC595Seg');
  const variables = block.workspace.getVariableMap?.() || block.workspace;
  const model = variables.getVariable(rawName, 'HC595Seg') || variables.createVariable(rawName, 'HC595Seg');
  const name = hc595segName(generator, model.getId());
  const sdi = block.getFieldValue('SDI');
  const sclk = block.getFieldValue('SCLK');
  const load = block.getFieldValue('LOAD');
  const polarity = block.getFieldValue('POLARITY') === 'COMMON_ANODE' ? 'HC595SegPolarity::HC595SEG_COMMON_ANODE' : 'HC595SegPolarity::HC595SEG_COMMON_CATHODE';
  generator.addLibrary('hc595seg', '#include "HC595Seg.h"');
  generator.addObject('hc595seg_' + name, 'HC595Seg ' + name + ';');
  generator.addSetupBegin('hc595seg_' + name, name + '.begin(' + sdi + ', ' + sclk + ', ' + load + ', ' + polarity + ');\n');
  return '';
};

Arduino.forBlock["hc595seg_set_digit"] = function (block, generator) {
  const name = hc595segName(generator, block.getFieldValue('DISP'));
  const digit = block.getFieldValue('DIGIT');
  const code = generator.valueToCode(block, 'CODE', Arduino.ORDER_ATOMIC) || '0';
  generator.addLibrary('hc595seg', '#include "HC595Seg.h"');
  return name + '.setSegment(' + digit + ', ' + code + ');\n';
};

Arduino.forBlock["hc595seg_segcode"] = function (block, generator) {
  const name = hc595segName(generator, block.getFieldValue('DISP'));
  const ch = block.getFieldValue('CHAR');
  generator.addLibrary('hc595seg', '#include "HC595Seg.h"');
  return [name + ".segCode('" + ch + "')", Arduino.ORDER_FUNCTION_CALL];
};

Arduino.forBlock["hc595seg_clear"] = function (block, generator) {
  const name = hc595segName(generator, block.getFieldValue('DISP'));
  generator.addLibrary('hc595seg', '#include "HC595Seg.h"');
  return name + '.clear();\n';
};
