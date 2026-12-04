# mcp-schema-guard

![npm downloads](https://img.shields.io/npm/dm/mcp-schema-guard)
![npm version](https://img.shields.io/npm/v/mcp-schema-guard)
![license](https://img.shields.io/badge/license-MIT-blue.svg)

Deterministic, zero-dependency JSON-RPC 2.0 and **Model Context Protocol (MCP)** stdio frame validator. Protects MCP servers, agent tool runners, and CLI transports against oversized frame allocations, prototype-pollution keys, and unbounded AST recursion prior to tool dispatch.

## Installation

```bash
npm install mcp-schema-guard
```

## Usage

```javascript
const { validateJsonRpcFrame } = require('mcp-schema-guard');

const frame = validateJsonRpcFrame(rawStdioLine, {
  maxFrameBytes: 524288,
  maxDepth: 24,
});
```

## Security Guarantees

- **Byte-Length Guard:** Rejects oversized frames before `JSON.parse` allocation.
- **Prototype-Pollution Filtering:** Scans nested parameter objects for `__proto__`, `constructor`, and `prototype`.
- **Bounded Recursion:** Enforces strict nesting ceilings on untrusted tool arguments.

## License

MIT

Zero runtime dependencies. Tested on Node.js 18, 20, and 22 LTS.
