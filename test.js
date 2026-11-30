const assert = require('assert');
const add = require('./index');
const { subtract } = require('./index');

assert.strictEqual(add(2, 3), 5);
assert.throws(() => add('2', 3), TypeError);
assert.strictEqual(subtract(5, 3), 2);
console.log('Test passed');
