'use strict';
const assert = require('assert');
const { validateJsonRpcFrame, FrameValidationError } = require('./index');

const valid = JSON.stringify({
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/call',
  params: { name: 'read_file', arguments: { path: '/tmp/test.txt' } }
});

const out = validateJsonRpcFrame(valid);
assert.strictEqual(out.method, 'tools/call');

assert.throws(() => {
  validateJsonRpcFrame('{"jsonrpc":"1.0","method":"ping"}');
}, FrameValidationError);

console.log('All frame validation tests passed.');

// Verify prototype pollution rejection
assert.throws(() => validateJsonRpcFrame('{"jsonrpc":"2.0","params":{"__proto__":{"polluted":true}}}'), FrameValidationError);
