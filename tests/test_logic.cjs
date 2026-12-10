const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync('logic.js', 'utf8'), context);
const { cleanText, countText } = context.TextCleaner;

test('cleans extra spaces around and within each line while keeping line breaks', () => {
  assert.equal(cleanText('  你好   世界  \r\n\t next   line \r'), '你好 世界\nnext line\n');
});

test('counts Unicode characters, non-whitespace characters, words, and lines', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(countText('早安 😀\n大家 好'))), {
    characters: 9, charactersWithoutWhitespace: 6, words: 4, lines: 2
  });
});

test('empty text has zero words and lines; Chinese without spaces is one whitespace-delimited word', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(countText(''))), {
    characters: 0, charactersWithoutWhitespace: 0, words: 0, lines: 0
  });
  assert.equal(countText('繁體中文').words, 1);
});

test('rejects non-string input', () => {
  assert.throws(() => cleanText(null), /字串/);
  assert.throws(() => countText(42), /字串/);
});
