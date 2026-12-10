(function (root) {
  function cleanText(text) {
    if (typeof text !== 'string') throw new TypeError('文字內容必須是字串。');
    return text.replace(/\r\n?/g, '\n').split('\n')
      .map(line => line.replace(/[\t\f\v ]+/g, ' ').trim())
      .join('\n');
  }

  function countText(text) {
    if (typeof text !== 'string') throw new TypeError('文字內容必須是字串。');
    const normalized = text.replace(/\r\n?/g, '\n');
    const trimmed = normalized.trim();
    return {
      characters: Array.from(normalized).length,
      charactersWithoutWhitespace: Array.from(normalized).filter(char => !/\s/u.test(char)).length,
      words: trimmed ? trimmed.split(/\s+/u).length : 0,
      lines: normalized.length === 0 ? 0 : normalized.split('\n').length
    };
  }

  root.TextCleaner = Object.freeze({ cleanText, countText });
})(globalThis);
