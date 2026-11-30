const assert = require('assert');
const add = require('./index');

assert.strictEqual(add(2, 3), 5);
assert.throws(() => add('2', 3), TypeError);
console.log('Test passed');
