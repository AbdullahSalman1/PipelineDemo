function assertNumbers(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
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

function multiply(a, b) {
  assertNumbers(a, b);
  return a * b;
}

module.exports = { sum: add, subtract, multiply };
