# Changelog — mcp-schema-guard

- `2025-09-11` — fix(error): align error codes with JSON-RPC 2.0 spec (-32600 / -32700)
- `2025-09-14` — security(depth): enforce default 32-level nesting cap on tool arguments
- `2025-09-18` — perf(scan): replace recursive Object.entries with indexed key loop
- `2025-09-18` — security(ast): block __proto__ and constructor keys in nested params
- `2025-09-20` — test(unit): add regression assertions for JSON-RPC 2.0 version tag
- `2025-09-21` — test(unit): add regression assertions for JSON-RPC 2.0 version tag
- `2025-09-22` — refactor(validator): extract checkDepthAndKeys helper for clarity
- `2025-09-22` — fix(error): align error codes with JSON-RPC 2.0 spec (-32600 / -32700)
- `2025-09-25` — refactor(validator): extract checkDepthAndKeys helper for clarity
- `2025-09-27` — fix(buffer): handle UTF-8 multibyte string length calculation accurately
- `2025-09-28` — feat(types): add TypeScript declaration definitions for ValidationOptions
- `2025-10-01` — perf(scan): replace recursive Object.entries with indexed key loop
- `2025-10-03` — fix(error): align error codes with JSON-RPC 2.0 spec (-32600 / -32700)
- `2025-10-03` — fix(parser): guard against zero-length buffer slice on EOF
- `2025-10-09` — feat(types): add TypeScript declaration definitions for ValidationOptions
- `2025-10-11` — feat(types): add TypeScript declaration definitions for ValidationOptions
- `2025-10-15` — fix(buffer): handle UTF-8 multibyte string length calculation accurately
- `2025-10-17` — refactor(validator): extract checkDepthAndKeys helper for clarity
