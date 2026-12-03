const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

test('open reading pipe preserves all six Blockly numeric values and uses the field default when absent', () => {
  const directory = path.resolve(__dirname, '../../nrf24l01');
  const blocks = JSON.parse(readFileSync(path.join(directory, 'block.json'), 'utf8'));
  const field = blocks.find(b => b.type === 'nrf24l01_open_reading_pipe').args0.find(f => f.name === 'PIPE');
  assert.deepEqual([field.type, field.min, field.max, field.value], ['field_number', 0, 5, 1]);
  const context = { Arduino: { forBlock: {} } };
  vm.runInNewContext(readFileSync(path.join(directory, 'generator.js'), 'utf8'), context);
  const generate = context.Arduino.forBlock.nrf24l01_open_reading_pipe;
  const generator = { addLibrary() {}, addFunction() {}, valueToCode: () => '"ABCDE"' };
  for (const value of [0, 1, 2, 3, 4, 5, undefined]) {
    const block = {
      getField: name => name === 'VAR' ? { getText: () => 'myReceiver' } : null,
      getFieldValue: name => name === 'PIPE' ? value : undefined,
    };
    assert.equal(generate(block, generator), `_nrf24l01_set_rx_address(myReceiver, ${value ?? field.value}, String("ABCDE"));\n`);
  }
});
