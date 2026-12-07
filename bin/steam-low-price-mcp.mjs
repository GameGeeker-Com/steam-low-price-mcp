#!/usr/bin/env node
import { createInterface } from "node:readline";

const VERSION = "1.0.0";
const DEFAULT_ENDPOINT = "https://mcp.gamegeeker.com/mcp";
const USER_AGENT = `steam-low-price-mcp/${VERSION}`;
const REQUEST_TIMEOUT_MS = 30_000;

const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help")) {
  process.stdout.write(
    `steam-low-price-mcp v${VERSION}\n\n` +
      "Lightweight MCP stdio-to-Streamable-HTTP bridge for GameGeeker Steam price lookup.\n\n" +
      "Usage:\n  steam-low-price-mcp [options]\n\n" +
      "Options:\n  -h, --help      Show this help message and exit\n" +
      "  -v, --version   Show version number and exit\n\n" +
      `Environment:\n  STEAM_LOW_PRICE_MCP_URL  Upstream MCP endpoint (default: ${DEFAULT_ENDPOINT})\n`
  );
  process.exit(0);
}
if (args.includes("-v") || args.includes("--version")) {
  process.stdout.write(`${VERSION}\n`);
  process.exit(0);
}

const endpoint = process.env.STEAM_LOW_PRICE_MCP_URL || DEFAULT_ENDPOINT;

process.stdout.on("error", (err) => {
  if (err && err.code === "EPIPE") process.exit(0);
});

const writeLine = (payload) => process.stdout.write(`${JSON.stringify(payload)}\n`);
const jsonRpcError = (id, code, message, data) => ({
  jsonrpc: "2.0",
  id,
  error: data === undefined ? { code, message } : { code, message, data }
});
const hasId = (msg) =>
  Boolean(msg && typeof msg === "object" && Object.prototype.hasOwnProperty.call(msg, "id") && msg.id !== undefined);

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    writeLine(jsonRpcError(null, -32700, "Parse error: invalid JSON"));
    return;
  }

  const expectsReply = hasId(msg);
  let res;
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": USER_AGENT
      },
      body: JSON.stringify(msg),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
  } catch (err) {
    if (expectsReply) {
      const detail = err instanceof Error ? err.message : String(err);
      writeLine(jsonRpcError(msg.id, -32000, `Upstream network error: ${detail}`));
    }
    return;
  }

  if (res.status === 202 || res.status === 204) return;
  const bodyText = await res.text();

  if (res.status === 200) {
    if (!bodyText.trim()) return;
    try {
      writeLine(JSON.parse(bodyText));
    } catch {
      if (expectsReply) {
        writeLine(jsonRpcError(msg.id, -32603, "Invalid JSON received from upstream MCP server"));
      }
    }
    return;
  }

  if (!expectsReply) return;

  if (res.status === 429) {
    const retryAfter = res.headers.get("retry-after");
    const data = retryAfter ? { status: 429, retryAfter } : { status: 429 };
    writeLine(jsonRpcError(msg.id, -32029, "Rate limit exceeded (HTTP 429). Please retry later.", data));
    return;
  }

  let message = `Upstream HTTP ${res.status}`;
  try {
    const parsed = JSON.parse(bodyText);
    if (parsed?.error?.message) message = String(parsed.error.message);
  } catch {
    if (bodyText.trim()) message = `${message}: ${bodyText.trim().slice(0, 200)}`;
  }
  writeLine(jsonRpcError(msg.id, -32000, message, { status: res.status }));
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const line of rl) {
  await handleLine(line);
}
