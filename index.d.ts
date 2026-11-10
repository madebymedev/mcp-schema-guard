export interface ValidationOptions {
  maxFrameBytes?: number;
  maxDepth?: number;
}

export class FrameValidationError extends Error {
  code: number;
  constructor(message: string, code?: number);
}

export function validateJsonRpcFrame(
  rawInput: string | Buffer | Record<string, unknown>,
  options?: ValidationOptions
): Record<string, unknown>;

export const MAX_DEFAULT_DEPTH: number;
export const MAX_DEFAULT_FRAME_BYTES: number;

export type JsonRpcPrimitive = string | number | boolean | null;
