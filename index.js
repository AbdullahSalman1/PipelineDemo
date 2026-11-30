function assertNumbers(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('expected two numbers');
  }
}

function add(a, b) {
  assertNumbers(a, b);
  return a + b;
}

function subtract(a, b) {
  assertNumbers(a, b);
  return a - b;
}

module.exports = add;
module.exports.subtract = subtract;
