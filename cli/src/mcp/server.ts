/**
 * Minimal, dependency-free MCP JSON-RPC 2.0 server over stdio.
 *
 * stdout is reserved for one JSON-RPC message per line. Every diagnostic goes
 * to stderr (MCP clients treat non-JSON stdout as a protocol violation).
 */
import { createInterface } from 'node:readline';
import { TOOLS, callTool } from './tools';

declare const __ARCHRAY_VERSION__: string;
const VERSION = typeof __ARCHRAY_VERSION__ === 'string' ? __ARCHRAY_VERSION__ : 'dev';
const SUPPORTED_PROTOCOLS = ['2025-03-26', '2024-11-05'];
const LATEST_PROTOCOL = '2025-03-26';

export interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: '2.0';
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
}

const error = (id: string | number | null, code: number, message: string, data?: unknown): JsonRpcResponse => ({
  jsonrpc: '2.0', id, error: { code, message, ...(data === undefined ? {} : { data }) },
});

const ok = (id: string | number | null, result: unknown): JsonRpcResponse => ({ jsonrpc: '2.0', id, result });

function toolList() {
  return TOOLS.map((tool) => ({
    name: tool.name,
    title: tool.title,
    description: tool.description,
    ...(tool.annotations ? { annotations: tool.annotations } : {}),
    inputSchema: tool.inputSchema,
  }));
}

function initializeResult(params: Record<string, unknown> | undefined) {
  const requested = typeof params?.protocolVersion === 'string' ? params.protocolVersion : '';
  const protocolVersion = SUPPORTED_PROTOCOLS.includes(requested) ? requested : LATEST_PROTOCOL;
  return {
    protocolVersion,
    capabilities: { tools: { listChanged: false } },
    serverInfo: { name: 'archray', version: VERSION },
    instructions: 'ArchRay exposes read-only architecture, impact, structure, dependency-audit and diagram tools. Every tool takes an explicit project_path.',
  };
}

async function callToolRequest(id: string | number | null, params: Record<string, unknown> | undefined): Promise<JsonRpcResponse> {
  if (!params || typeof params.name !== 'string') return error(id, -32602, 'tools/call requires a tool name');
  const args = params.arguments;
  if (args !== undefined && (typeof args !== 'object' || args === null || Array.isArray(args))) {
    return error(id, -32602, 'tools/call arguments must be an object');
  }
  try {
    const result = await callTool(params.name, (args ?? {}) as Record<string, unknown>);
    return ok(id, {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
      isError: false,
    });
  } catch (e: any) {
    // Tool-level failures are normal MCP results, not transport failures.
    return ok(id, {
      content: [{ type: 'text', text: String(e?.message ?? e) }],
      isError: true,
    });
  }
}

/** Pure request dispatcher used by unit tests and the stdio loop. */
export async function handleMcpRequest(message: unknown): Promise<JsonRpcResponse | null> {
  if (!message || typeof message !== 'object' || Array.isArray(message)) {
    return error(null, -32600, 'Invalid Request');
  }
  const msg = message as JsonRpcRequest;
  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id');
  const id = msg.id ?? null;
  if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return hasId ? error(id, -32600, 'Invalid Request') : null;
  }
  // Notifications never receive a response.
  if (!hasId) {
    if (msg.method === 'notifications/initialized' || msg.method === 'notifications/cancelled') return null;
    return null;
  }
  switch (msg.method) {
    case 'initialize':
      return ok(id, initializeResult(msg.params));
    case 'ping':
      return ok(id, {});
    case 'tools/list':
      return ok(id, { tools: toolList() });
    case 'tools/call':
      return callToolRequest(id, msg.params);
    case 'notifications/initialized':
    case 'notifications/cancelled':
      return null;
    default:
      return error(id, -32601, `Method not found: ${msg.method}`);
  }
}

export function startStdioServer(): void {
  // A closed pipe is a normal shutdown, not a crash.
  process.stdout.on('error', (e: NodeJS.ErrnoException) => {
    if (e.code === 'EPIPE') process.exit(0);
  });
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  let queue = Promise.resolve();
  rl.on('line', (line) => {
    if (!line.trim()) return;
    queue = queue.then(async () => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(line);
      } catch {
        process.stdout.write(JSON.stringify(error(null, -32700, 'Parse error')) + '\n');
        return;
      }
      const response = await handleMcpRequest(parsed);
      if (response) process.stdout.write(JSON.stringify(response) + '\n');
    }).catch((e: any) => {
      process.stderr.write(`archray-mcp internal error: ${e?.message ?? e}\n`);
    });
  });
  rl.on('close', () => { /* stdin EOF: let the process exit naturally */ });
}
