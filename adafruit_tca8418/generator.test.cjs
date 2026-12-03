const assert = require('node:assert/strict');
const { readFileSync, mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const test = require('node:test');
const vm = require('node:vm');

function fixture() {
  const functions = new Map();
  const generator = {
    forBlock: {}, ORDER_NONE: 99, ORDER_ATOMIC: 0, ORDER_FUNCTION_CALL: 2,
    addLibrary() {}, addFunction: (name, code) => functions.set(name, code),
    valueToCode: (block, input) => block[input] || '',
  };
  vm.runInNewContext(readFileSync(path.join(__dirname, 'generator.js'), 'utf8'), { Arduino: generator });
  const generate = (name, inputs) => generator.forBlock['tca8418_' + name]({ getField: () => null, ...inputs }, generator);
  return { generate, functions };
}

test('initialization preserves a connected address expression and defaults to 0x34', () => {
  const { generate } = fixture();
  assert.match(generate('begin', { ADDRESS: '52 + offset' }), /begin\(52 \+ offset, &Wire\)/);
  assert.match(generate('begin', {}), /begin\(52, &Wire\)/);
});

test('the emitted C++ decodes all event bytes and consumes each FIFO expression once', () => {
  const { generate, functions } = fixture();
  const expression = (name, value) => generate('get_event_' + name, { EVENT: value })[0];
  const row = expression('row', 'readOnce()');
  const column = expression('col', 'readOnce()');
  const pressed = expression('pressed', 'readOnce()');
  const body = [
    '#include <stdint.h>', '#include <cassert>', ...functions.values(),
    'int event, reads; uint8_t readOnce() { ++reads; return event; }', 'int main() {',
    'for (event = 0; event < 256; ++event) {',
    '  int id = event & 127; bool matrix = id >= 1 && id <= 80; reads = 0;',
    '  assert(' + row + ' == (matrix ? (id - 1) / 10 : -1));',
    '  assert(' + column + ' == (matrix ? (id - 1) % 10 : -1));',
    '  assert(' + pressed + ' == bool(event & 128)); assert(reads == 3);',
    '}', 'assert(' + expression('row', 'readOnce(), 0xd0') + ' == 7);', '}',
  ].join('\n');
  const temp = mkdtempSync(path.join(tmpdir(), 'tca8418-'));
  try {
    const source = path.join(temp, 'event.cpp');
    const output = path.join(temp, process.platform === 'win32' ? 'test.exe' : 'test');
    writeFileSync(source, body);
    execFileSync(process.env.CXX || 'c++', ['-std=c++11', source, '-o', output]);
    execFileSync(output);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
