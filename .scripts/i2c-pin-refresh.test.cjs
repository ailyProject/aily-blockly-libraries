const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.resolve(__dirname, '..');

test('I2C schedules a pin-label refresh only for its originating editor workspace', () => {
  const editor = {};
  let reads = 0;
  const workspace = { id: 'workspace', getAllBlocks: () => { reads++; return []; },
    getParentSvg: () => ({ ownerDocument: { defaultView: editor } }) };
  const pending = [];
  const realm = { window: {}, Blockly: undefined, Arduino: { forBlock: {} },
    setTimeout: (callback, delay) => pending.push({ callback, delay }) };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'aily_iic/generator.js'), 'utf8'), realm);
  // The editor exposes a facade in the library realm and owns the actual SVG.
  realm.Blockly = { getMainWorkspace: () => new Proxy(workspace, {}) };
  const block = { workspace, getFieldValue: name => name === 'WIRE' ? 'Wire' : 'MASTER' };
  const generator = { addLibrary() {}, addSetup() {}, valueToCode: (_, name) => name === 'SDA' ? '4' : '5' };
  const generate = () => realm.Arduino.forBlock.wire_begin_with_settings(block, generator);

  generate();
  assert.equal(pending.length, 0, 'the disposable candidate has no editor canvas');
  editor.blocklyWorkspace = workspace;
  generate();
  assert.equal(pending.length, 1);
  const refresh = pending.shift();
  assert.equal(refresh.delay, 50);
  refresh.callback();
  assert.ok(reads > 0);

  generate();
  const beforeSwitch = reads;
  editor.blocklyWorkspace = { id: 'next' };
  pending.shift().callback();
  assert.equal(reads, beforeSwitch, 'a late callback must not touch the next project');
});
