'use strict';

const MAX_DEFAULT_DEPTH = 32;
const MAX_DEFAULT_FRAME_BYTES = 1048576;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

class FrameValidationError extends Error {
  constructor(message, code = -32600) {
    super(message);
    this.name = 'FrameValidationError';
    this.code = code;
  }
}

function checkDepthAndKeys(node, maxDepth, currentDepth = 0) {
  if (currentDepth > maxDepth) {
    throw new FrameValidationError(`Payload exceeds maximum nesting depth of ${maxDepth}`, -32602);
  }
  if (node === null || typeof node !== 'object') {
    return;
  }
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      checkDepthAndKeys(node[i], maxDepth, currentDepth + 1);
    }
    return;
  }
  const keys = Object.keys(node);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (FORBIDDEN_KEYS.has(k)) {
      throw new FrameValidationError(`Forbidden prototype pollution key detected: ${k}`, -32602);
    }
    checkDepthAndKeys(node[k], maxDepth, currentDepth + 1);
  }
}

function validateJsonRpcFrame(rawInput, options = {}) {
  const maxBytes = options.maxFrameBytes || MAX_DEFAULT_FRAME_BYTES;
  const maxDepth = options.maxDepth || MAX_DEFAULT_DEPTH;

  const byteLen = Buffer.isBuffer(rawInput)
    ? rawInput.length
    : Buffer.byteLength(String(rawInput), 'utf8');

  if (byteLen === 0) {
    throw new FrameValidationError('Empty stdio frame received', -32700);
  }
  if (byteLen > maxBytes) {
    throw new FrameValidationError(`Frame size ${byteLen} exceeds limit ${maxBytes}`, -32600);
  }

  let parsed;
  try {
    parsed = typeof rawInput === 'string' || Buffer.isBuffer(rawInput)
      ? JSON.parse(rawInput.toString('utf8'))
      : rawInput;
  } catch (err) {
    throw new FrameValidationError(`Malformed JSON frame: ${err.message}`, -32700);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new FrameValidationError('JSON-RPC root must be an object', -32600);
  }
  if (parsed.jsonrpc !== '2.0') {
    throw new FrameValidationError('Invalid or missing jsonrpc 2.0 version tag', -32600);
  }
  if (parsed.method !== undefined && typeof parsed.method !== 'string') {
    throw new FrameValidationError('JSON-RPC method must be a string', -32600);
  }

  checkDepthAndKeys(parsed, maxDepth, 0);
  return parsed;
}

module.exports = {
  validateJsonRpcFrame,
  FrameValidationError,
  MAX_DEFAULT_DEPTH,
  MAX_DEFAULT_FRAME_BYTES,
};

// Frozen exports to prevent runtime monkey-patching in shared workers
Object.freeze(module.exports);
