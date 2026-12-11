import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../core-serial/generator.js', import.meta.url), 'utf8');
const block = JSON.parse(readFileSync(new URL('../core-serial/block.json', import.meta.url), 'utf8'))
  .find(definition => definition.type === 'serial_begin_esp32_custom');
const registration = new Map();
const window = {};
const context = vm.createContext({
  window, Arduino: { forBlock: {} }, setTimeout() {},
  Blockly: { getMainWorkspace: () => ({ addChangeListener() {} }), Extensions: { register: (name, callback) => registration.set(name, callback) } }
});
vm.runInContext(source, context);
const extension = registration.get(block.extensions[0]);
function menu(config, value = 'UART1') {
  window.boardConfig = config;
  const field = { getValue: () => value, setValue: next => { value = next; } };
  extension.call({ isInFlyout: true, getField: name => name === 'UART' ? field : undefined });
  return { value, options: Array.from(field.getOptions(), pair => Array.from(pair)) };
}
test('declares the board-dependent UART field and keeps LP labels separate from stored values', () => {
  assert.deepEqual(block.ailyRuntimeDropdowns, ['UART']);
  for (const [chip, count, lp] of [
    ['esp32', 3], ['esp32s2', 2], ['esp32s3', 3], ['esp32s31', 5, 4],
    ['esp32c2', 2], ['esp32c3', 2], ['esp32c5', 3, 2], ['esp32c6', 3, 2],
    ['esp32c61', 3], ['esp32h2', 2], ['esp32p4', 6, 5],
  ]) {
    const saved = 'UART' + (count - 1);
    const result = menu({ mcu: chip, serialPort: [['USB', 'Serial']] }, saved);
    assert.equal(result.value, saved, chip);
    assert.deepEqual(result.options, Array.from({ length: count }, (_, i) =>
      ['UART' + i + (i === lp ? ' (LP UART)' : ''), 'UART' + i]), chip);
  }
});
test('board identity takes precedence, with exact FQBN, legacy and conservative fallbacks', () => {
  for (const [config, count] of [
    [{ mcu: ' ESP32-C3 ', type: 'esp32:esp32:esp32s3', uploadParam: '--chip esp32' }, 2],
    [{ mcu: 'ESP32_S31', type: 'esp32:esp32:esp32s3' }, 5],
    [{ type: 'esp32:esp32:esp32s3:CDCOnBoot=cdc', uploadParam: '--chip esp32c3' }, 3],
    [{ type: 'esp32:esp32:vendor_board', uploadParam: 'esptool --chip esp32s3' }, 3],
    [{ uploadParam: '--chip=ESP32-P4' }, 6],
    [{ type: 'esp32:esp32:unknown' }, 2], [{ mcu: 'esp32s310' }, 2], [undefined, 2]
  ]) assert.equal(menu(config).options.length, count, JSON.stringify(config));
});
