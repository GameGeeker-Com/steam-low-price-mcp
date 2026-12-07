import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BIN_PATH = resolve(__dirname, "../bin/steam-low-price-mcp.mjs");

function runBridge({ args = [], lines = [], env = {} } = {}) {
  return new Promise((resolvePromise, rejectPromise) => {
    const childEnv = { ...process.env };
    delete childEnv.STEAM_LOW_PRICE_MCP_URL;
    Object.assign(childEnv, env);

    const child = spawn(process.execPath, [BIN_PATH, ...args], {
      env: childEnv,
      stdio: ["pipe", "pipe", "pipe"]
    });

    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", rejectPromise);
    child.on("close", (code, signal) => {
      resolvePromise({ code, signal, stdout, stderr });
    });

    if (lines.length > 0) {
      child.stdin.write(`${lines.join("\n")}\n`);
    }
    child.stdin.end();
  });
}

function startMockServer(handler) {
  return new Promise((resolvePromise, rejectPromise) => {
    const server = http.createServer(async (req, res) => {
      let body = "";
      for await (const chunk of req) body += chunk;
      handler(req, res, body);
    });
    server.on("error", rejectPromise);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolvePromise({
        url: `http://127.0.0.1:${port}/mcp`,
        close: () => new Promise((r) => server.close(() => r()))
      });
    });
  });
}

test("CLI --version and --help flags", async () => {
  const ver = await runBridge({ args: ["--version"] });
  assert.equal(ver.code, 0);
  assert.equal(ver.stderr, "");
  assert.equal(ver.stdout.trim(), "1.0.0");

  const help = await runBridge({ args: ["--help"] });
  assert.equal(help.code, 0);
  assert.equal(help.stderr, "");
  assert.match(help.stdout, /steam-low-price-mcp v1\.0\.0/);
  assert.match(help.stdout, /STEAM_LOW_PRICE_MCP_URL/);
  assert.match(help.stdout, /https:\/\/mcp\.gamegeeker\.com\/mcp/);
});

test("Mock server: initialize, 202 notification silence, tools/list, tools/call & headers", async () => {
  const seenRequests = [];
  const mock = await startMockServer((req, res, rawBody) => {
    const msg = JSON.parse(rawBody);
    seenRequests.push({
      method: req.method,
      headers: req.headers,
      msg
    });

    if (msg.method === "initialize") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify(
          {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              protocolVersion: "2025-03-26",
              capabilities: { tools: { listChanged: false } },
              serverInfo: { name: "mock-mcp", version: "1.0.0" }
            }
          },
          null,
          2
        )
      );
      return;
    }

    if (msg.method === "notifications/initialized") {
      res.writeHead(202);
      res.end();
      return;
    }

    if (msg.method === "tools/list") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id,
          result: { tools: [{ name: "get_game_price" }] }
        })
      );
      return;
    }

    if (msg.method === "tools/call") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id,
          result: {
            content: [{ type: "text", text: "Cyberpunk 2077 (US): best $15.50" }],
            structuredContent: { steam_appid: msg.params.arguments.appid }
          }
        })
      );
      return;
    }

    res.writeHead(404);
    res.end("Not found");
  });

  try {
    const result = await runBridge({
      env: { STEAM_LOW_PRICE_MCP_URL: mock.url },
      lines: [
        JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } }
        }),
        JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
        JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
        JSON.stringify({
          jsonrpc: "2.0",
          id: 3,
          method: "tools/call",
          params: { name: "get_game_price", arguments: { appid: 1091500 } }
        })
      ]
    });

    assert.equal(result.code, 0);
    assert.equal(result.stderr, "");
    assert.equal(seenRequests.length, 4);

    for (const req of seenRequests) {
      assert.equal(req.method, "POST");
      assert.equal(req.headers["content-type"], "application/json");
      assert.equal(req.headers.accept, "application/json");
      assert.equal(req.headers["user-agent"], "steam-low-price-mcp/1.0.0");
    }

    const outLines = result.stdout.trim().split("\n");
    // 202 notifications/initialized must emit nothing to stdout -> exactly 3 JSON lines
    assert.equal(outLines.length, 3);

    const [r1, r2, r3] = outLines.map((l) => JSON.parse(l));
    assert.equal(r1.id, 1);
    assert.equal(r1.result.serverInfo.name, "mock-mcp");
    assert.equal(r2.id, 2);
    assert.deepEqual(r2.result.tools, [{ name: "get_game_price" }]);
    assert.equal(r3.id, 3);
    assert.equal(r3.result.structuredContent.steam_appid, 1091500);
  } finally {
    await mock.close();
  }
});

test("Mock server: HTTP 429 rate limit, HTTP 502 error, and malformed JSON wrapping", async () => {
  const mock = await startMockServer((req, res, rawBody) => {
    const msg = JSON.parse(rawBody);
    if (msg.id === 10 || msg.method === "notifications/rate-limited") {
      res.writeHead(429, { "Content-Type": "text/plain", "Retry-After": "60" });
      res.end("Too Many Requests");
      return;
    }
    res.writeHead(502, { "Content-Type": "text/plain" });
    res.end("Bad Gateway");
  });

  try {
    const result = await runBridge({
      env: { STEAM_LOW_PRICE_MCP_URL: mock.url },
      lines: [
        "not-valid-json",
        JSON.stringify({ jsonrpc: "2.0", id: 10, method: "tools/list" }),
        JSON.stringify({ jsonrpc: "2.0", method: "notifications/rate-limited" }),
        JSON.stringify({ jsonrpc: "2.0", id: 11, method: "tools/list" })
      ]
    });

    assert.equal(result.code, 0);
    const outLines = result.stdout.trim().split("\n").map((l) => JSON.parse(l));
    assert.equal(outLines.length, 3);

    assert.equal(outLines[0].id, null);
    assert.equal(outLines[0].error.code, -32700);

    assert.equal(outLines[1].id, 10);
    assert.equal(outLines[1].error.code, -32029);
    assert.equal(outLines[1].error.data.status, 429);
    assert.equal(outLines[1].error.data.retryAfter, "60");

    assert.equal(outLines[2].id, 11);
    assert.equal(outLines[2].error.code, -32000);
    assert.equal(outLines[2].error.data.status, 502);
  } finally {
    await mock.close();
  }
});

test("Network error returns standard JSON-RPC error without crashing", async () => {
  // Reserve and immediately close a local port so connection is refused deterministically
  const temp = await startMockServer((_req, res) => res.end());
  const deadUrl = temp.url;
  await temp.close();

  const result = await runBridge({
    env: { STEAM_LOW_PRICE_MCP_URL: deadUrl },
    lines: [
      JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      JSON.stringify({ jsonrpc: "2.0", id: 99, method: "tools/list" })
    ]
  });

  assert.equal(result.code, 0);
  const outLines = result.stdout.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(outLines.length, 1);
  assert.equal(outLines[0].jsonrpc, "2.0");
  assert.equal(outLines[0].id, 99);
  assert.equal(outLines[0].error.code, -32000);
  assert.match(outLines[0].error.message, /Upstream network error/i);
});

test("Live E2E: stdio bridge -> https://mcp.gamegeeker.com/mcp", async () => {
  const result = await runBridge({
    lines: [
      JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-03-26",
          capabilities: {},
          clientInfo: { name: "steam-low-price-mcp-e2e", version: "1.0.0" }
        }
      }),
      JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
      JSON.stringify({
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: {
          name: "get_game_price",
          arguments: { appid: 1091500, country: "US", lang: "zh" }
        }
      })
    ]
  });

  assert.equal(result.code, 0, `Bridge exited with ${result.code}, stderr: ${result.stderr}`);
  assert.equal(result.stderr, "");

  const outLines = result.stdout.trim().split("\n");
  assert.equal(outLines.length, 3, `Expected 3 stdout lines (202 silent), got ${outLines.length}`);

  const [initRes, listRes, callRes] = outLines.map((l) => JSON.parse(l));

  assert.equal(initRes.id, 1);
  assert.equal(initRes.result.serverInfo.name, "gamegeeker-mcp");

  assert.equal(listRes.id, 2);
  assert.equal(listRes.result.tools.length, 1);
  assert.equal(listRes.result.tools[0].name, "get_game_price");
  assert.match(listRes.result.tools[0].description, /cover_image/);

  assert.equal(callRes.id, 3);
  assert.ok(!callRes.error, `Unexpected RPC error: ${JSON.stringify(callRes.error)}`);

  const structured = callRes.result.structuredContent;
  assert.deepEqual(JSON.parse(callRes.result.content[0].text), structured);
  assert.equal(structured.steam_appid, 1091500);
  assert.equal(structured.cover_image, "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg");
  assert.equal(structured.market, "US");
  assert.equal(structured.currency, "USD");
  assert.ok(structured.steam_price && typeof structured.steam_price.current === "number");
  assert.ok(
    structured.steam_price.url.startsWith("https://gamegeeker.com/api/store/outbound?"),
    `Unexpected steam_price.url: ${structured.steam_price.url}`
  );
  assert.ok(Array.isArray(structured.offers) && structured.offers.length > 0);
  assert.ok(
    structured.offers.some((offer) =>
      typeof offer.url === "string" && offer.url.startsWith("https://gamegeeker.com/api/affiliate/outbound?")
    ),
    "Expected at least one offer URL starting with https://gamegeeker.com/api/affiliate/outbound?"
  );
});
