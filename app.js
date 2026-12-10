const input = document.querySelector('#input');
const output = document.querySelector('#output');
const stats = document.querySelector('#stats');
const cleanButton = document.querySelector('#clean');
const clearButton = document.querySelector('#clear');

function updateStats() {
  const result = TextCleaner.countText(input.value);
  stats.textContent = `字元 ${result.characters} 個（不含空白 ${result.charactersWithoutWhitespace} 個）・以空白分隔的詞數 ${result.words} 個・${result.lines} 行`;
}

input.addEventListener('input', updateStats);
cleanButton.addEventListener('click', () => {
  output.value = TextCleaner.cleanText(input.value);
  output.focus();
});
clearButton.addEventListener('click', () => {
  input.value = '';
  output.value = '';
  updateStats();
  input.focus();
});
updateStats();
