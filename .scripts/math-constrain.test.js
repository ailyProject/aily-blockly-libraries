'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const generatorSource = readFileSync(path.join(__dirname, '../core-math/generator.js'), 'utf8');

function createGenerator() {
  const helpers = new Map();
  const Arduino = {
    forBlock: {},
    ORDER_COMMA: 18,
    ORDER_FUNCTION_CALL: 2,
    valueToCode(block, input) {
      return block[input];
    },
    addMacro(name, code) {
      if (!helpers.has(name)) helpers.set(name, code);
    },
  };
  vm.runInNewContext(generatorSource, { Arduino });
  return {
    helpers,
    constrain(VALUE, LOW, HIGH) {
      const [code, order] = Arduino.forBlock.math_constrain({ VALUE, LOW, HIGH }, Arduino);
      assert.equal(order, Arduino.ORDER_FUNCTION_CALL);
      return code;
    },
  };
}

function compileAndRun(source) {
  const directory = mkdtempSync(path.join(tmpdir(), 'aily-math-constrain-'));
  try {
    const executable = path.join(directory, process.platform === 'win32' ? 'probe.exe' : 'probe');
    execFileSync(process.env.AILY_TEST_CXX || 'c++', ['-std=c++11', '-x', 'c++', '-', '-o', executable], { input: source });
    execFileSync(executable);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test('Arduino macro: constrain evaluates each operand once and preserves value semantics', () => {
  const { constrain, helpers } = createGenerator();
  const sample = constrain('drawValue()', 'drawLow()', 'drawHigh()');
  const mixed = constrain('2.5f', '0', '10L');
  const small = constrain('uint8_t(4)', 'uint8_t(1)', 'uint8_t(8)');
  const reversed = constrain('4', '9', '1');
  const reversedHigh = constrain('14', '9', '1');
  const converted = constrain('-5', '0u', '10u');
  const defaults = constrain();
  const nested = constrain('2 + 5', '1', constrain('100', '0', '9'));

  compileAndRun(`
#include <assert.h>
#include <stdint.h>
#include <type_traits>
#define constrain(amt, low, high) ((amt) < (low) ? (low) : ((amt) > (high) ? (high) : (amt)))

${[...helpers.values()].join('\n')}

constexpr auto globalLimit = ${reversed};
static_assert(globalLimit == 9, "the lower bound retains priority for reversed bounds");
static_assert(std::is_same<decltype(${small}), uint8_t>::value, "same-type narrow inputs stay narrow");
static_assert(std::is_same<decltype(${mixed}), float>::value, "mixed types retain native ternary conversions");

int draws, lowerReads, upperReads;
int drawValue() { return draws++ == 0 ? 50 : 500; }
int drawLow() { ++lowerReads; return 0; }
int drawHigh() { ++upperReads; return 255; }

int main() {
  assert(${sample} == 50);
  assert(draws == 1 && lowerReads == 1 && upperReads == 1);
  assert(${sample} == 255);
  assert(draws == 2 && lowerReads == 2 && upperReads == 2);
  assert(${small} == 4 && ${mixed} == 2.5f);
  assert(${reversedHigh} == 1 && ${converted} == constrain(-5, 0u, 10u));
  assert(${defaults} == 0 && 2 * ${nested} + 1 == 15);
}
`);
  assert.equal(helpers.size, 1);
});

test('Arduino function: constrain still calls the core implementation', () => {
  const { constrain, helpers } = createGenerator();
  const value = constrain('17', '2', '8');
  compileAndRun(`
#include <assert.h>
int calls;

template <typename T>
T constrain(T value, T low, T high) {
  ++calls;
  return value < low ? low : value > high ? high : value;
}

${[...helpers.values()].join('\n')}

int main() {
  assert(${value} == 8);
  assert(calls == 1);
}
`);
});
