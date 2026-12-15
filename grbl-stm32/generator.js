// @aily-project/lib-grbl-stm32 generator
Arduino.modelDeclarations = Arduino.modelDeclarations || {}
Arduino.modelDeclarations.grbl_init = {
  version: 1, scope: 'workspace', fields: { VAR: 'GrblSTM32' }
}

function grblObjectName(block, generator) {
  const id = block.getFieldValue('VAR')
  if (typeof generator.getModelSymbol === 'function') {
    return generator.getModelSymbol(id, 'GrblSTM32', { by: 'id' })
  }
  return generator.getValue(block, 'VAR', 'field_variable')
}

Arduino.forBlock['grbl_init'] = function (block, generator) {
  const model = block.getField('VAR')?.getVariable?.()
  if (model && typeof registerVariableToBlockly === 'function') {
    registerVariableToBlockly(model.getName?.() || model.name, 'GrblSTM32')
  }
  const obj = grblObjectName(block, generator)
  const enMode = block.getFieldValue('ENABLE_MODE')
  const pin = (name, fallback) => generator.valueToCode(block, name, Arduino.ORDER_ATOMIC) || String(fallback)
  let en = pin('ENABLE', 'PA6')
  if (enMode === 'BYPASS') { en = '0xFFFFFFFFUL' } // 旁路：永久使能，不控制 EN 引脚
  const stepX = pin('STEP_X', 'PA0')
  const dirX = pin('DIR_X', 'PA3')
  const stepY = pin('STEP_Y', 'PA1')
  const dirY = pin('DIR_Y', 'PA4')
  const stepZ = pin('STEP_Z', 'PA2')
  const dirZ = pin('DIR_Z', 'PA5')
  const limX = pin('LIM_X', 'PB10')
  const limY = pin('LIM_Y', 'PB11')
  const limZ = pin('LIM_Z', 'PB12')
  const laser = pin('LASER', 'PA8')
  generator.addLibrary('grbl_stm32', '#include "GrblSTM32.h"')
  generator.addObject('grbl_' + obj, 'GrblSTM32 ' + obj + '(' + stepX + ',' + dirX + ',' + stepY + ',' + dirY + ',' + stepZ + ',' + dirZ + ',' + en + ',' + limX + ',' + limY + ',' + limZ + ',' + laser + ');')
  return ''
}

Arduino.forBlock['grbl_begin'] = function (block, generator) {
  const obj = grblObjectName(block, generator)
  const port = block.getFieldValue('PORT')
  const baud = block.getFieldValue('BAUD')
  generator.addLibrary('grbl_stm32', '#include "GrblSTM32.h"')
  if (port === 'USART1') {
    generator.addSetupBegin('grbl_' + obj + '_begin', obj + '.attachUSART1(' + baud + ');\n')
  } else {
    generator.addSetupBegin('grbl_' + obj + '_begin', port + '.begin(' + baud + ');\n' + obj + '.attachSerial(' + port + ');\n')
  }
  return ''
}

Arduino.forBlock['grbl_tick'] = function (block, generator) {
  const obj = grblObjectName(block, generator)
  generator.addLibrary('grbl_stm32', '#include "GrblSTM32.h"')
  return obj + '.tick();\n'
}

Arduino.forBlock['grbl_is_idle'] = function (block, generator) {
  const obj = grblObjectName(block, generator)
  generator.addLibrary('grbl_stm32', '#include "GrblSTM32.h"')
  return [obj + '.isIdle()', Arduino.ORDER_ATOMIC]
}
