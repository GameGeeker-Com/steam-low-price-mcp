# Steam Low Price MCP

English | [简体中文](./README_zh.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![MCP Transport: Streamable HTTP & stdio](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%7C%20stdio-green.svg)](https://mcp.gamegeeker.com/mcp)
[![Coverage: Steam + 11 Stores · 10 Markets](https://img.shields.io/badge/Coverage-Steam%20%2B%2011%20Stores%20%C2%B7%2010%20Markets-8250df.svg)](https://gamegeeker.com)
[![Auth: Free · No API Key](https://img.shields.io/badge/Auth-Free%20%C2%B7%20No%20API%20Key-0969da.svg)](https://mcp.gamegeeker.com/mcp)
[![Clients: Claude Code · OpenCode · Codex · DSH · Cursor · ChatGPT · WorkBuddy](https://img.shields.io/badge/Clients-Claude%20Code%20%7C%20OpenCode%20%7C%20Codex%20%7C%20DSH%20%7C%20Cursor%20%7C%20ChatGPT%20%7C%20WorkBuddy-0f172a.svg)](#ai-client-setup-guides)

Real-time **Steam & PC game lowest-price comparison MCP server** powered by [GameGeeker](https://gamegeeker.com).

Give your AI assistant instant access to live **Steam official prices**, **game cover art (`cover_image`)**, and up to **11 authorized partner stores** (Kinguin, GAMIVO, Eneba, CDKeys, Green Man Gaming, Humble Bundle, Fanatical, GOG, and more) across **10 major pricing markets** (`US`, `CN`, `HK`, `JP`, `DE`, `FR`, `GB`, `PL`, `NO`, `CA`) plus linked regions (e.g. `IT -> DE`, `SG -> US`), complete with discount percentages and verified purchase links.

- **Free & No Login**: Ready to use immediately — no account, no API key, no configuration required.
- **Zero-Install Remote Endpoint**: Connect directly to `https://mcp.gamegeeker.com/mcp` via MCP Streamable HTTP.
- **Rich Output Ready**: Returns `cover_image`, structured multi-store prices, signed buy links, and built-in Markdown/CLI formatting guidance.
- **Zero-Dependency Local Bridge**: Includes an ultra-thin Node.js (`>= 18`) `stdio <-> Streamable HTTP` CLI (`npx -y steam-low-price-mcp`) for stdio-only MCP clients.

---

## Visual Preview

### AI Chat Result Showcase

![Steam Low Price MCP AI Chat Demo](./assets/hero-ai-chat-demo.png)

> Rendered from live `https://mcp.gamegeeker.com/mcp` response data (Cyberpunk 2077 · AppID `1091500` · US market), featuring real-time Steam official price, 5 authorized partner store offers, Steam `cover_image`, and signed buy links.

### 16-Second Walkthrough (1-Line Install → Live Cover Art, Prices & Buy Links)

![Steam Low Price MCP Quick Walkthrough](./assets/demo-install-and-use.gif)

> Prefer full 1080p/720p 30fps playback? Watch [demo-install-and-use.mp4](./assets/demo-install-and-use.mp4).

### Example Markdown Rendering Inside AI Clients

When called in Markdown-capable AI chats, `get_game_price` guides the model to render the Steam `cover_image`, best-deal highlight, and clickable store comparison table directly:

<details>
<summary><strong>Click to preview real Markdown output (Cyberpunk 2077 · AppID 1091500 · US)</strong></summary>

<br/>

![Cyberpunk 2077](https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg)

**Cyberpunk 2077 (US · USD)** — Best price **$15.50 (-77%)** at **Kinguin** (Steam key), saving **$2.49** vs Steam Official (**$17.99**, -70%).

| Store | Price | Original | Discount | Platform | Purchase |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Kinguin** *(Best)* | **$15.50** | ~~$67.39~~ | **-77%** | Steam | [Buy at Kinguin](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **GAMIVO** | **$15.83** | ~~$59.99~~ | **-74%** | Steam | [Buy at GAMIVO](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **Steam** *(Official)* | **$17.99** | ~~$59.99~~ | **-70%** | Steam | [Buy on Steam](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **Eneba** | **$24.02** | ~~$59.99~~ | **-60%** | GOG | [Buy at Eneba](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **GOG** | **$55.49** | ~~$59.99~~ | **-8%** | DRM-Free | [Buy on GOG](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **Humble Bundle** | **$59.99** | $59.99 | — | GOG | [Buy on Humble](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |

*(Note: live MCP calls return fresh 24h signed direct outbound URLs `https://gamegeeker.com/api/affiliate/outbound?...` and `/api/store/outbound?...` per store.)*

Full price history & regional chart: [View Cyberpunk 2077 on GameGeeker](https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp)

</details>

---

## Quick Start: Two Ways to Connect

### Option 1: Remote Streamable HTTP URL — Zero Install (Recommended)

If your AI client supports remote MCP servers (Streamable HTTP), paste this URL directly — no Node.js or local installation needed:

```text
https://mcp.gamegeeker.com/mcp
```

- **Transport**: Streamable HTTP
- **Authentication**: None (free public access)

### Option 2: Local stdio Bridge via `npx`

For clients that only support local `stdio` MCP commands (requires **Node.js >= 18**):

```json
{
  "command": "npx",
  "args": ["-y", "steam-low-price-mcp"]
}
```

---

## AI Client Setup Guides

### Claude Code

**Option 1 — Remote URL (Recommended):**

```bash
claude mcp add --transport http steam-low-price https://mcp.gamegeeker.com/mcp
```

**Option 2 — Local stdio (`npx`):**

```bash
claude mcp add steam-low-price -- npx -y steam-low-price-mcp
```

Verify installation with `claude mcp list`.

<details>
<summary><strong>▶ Watch Claude Code 10s Setup &amp; Query Demo</strong></summary>

<br/>

![Claude Code Demo](./assets/demo-claude-code.gif)

HD 30fps MP4: [demo-claude-code.mp4](./assets/demo-claude-code.mp4)

</details>

---

### OpenCode

**Option 1 — Remote URL via CLI or `opencode.json` (Recommended):**

Run one command to register globally:

```bash
opencode mcp add steam-low-price --url https://mcp.gamegeeker.com/mcp
```

Or add to your project `opencode.json` / global `~/.config/opencode/opencode.json` (or `opencode.jsonc`):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "steam-low-price": {
      "type": "remote",
      "url": "https://mcp.gamegeeker.com/mcp",
      "enabled": true
    }
  }
}
```

**Option 2 — Local stdio (`npx`):**

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "steam-low-price": {
      "type": "local",
      "command": ["npx", "-y", "steam-low-price-mcp"],
      "enabled": true
    }
  }
}
```

Verify connection with `opencode mcp list`.

<details>
<summary><strong>▶ Watch OpenCode 10s Setup &amp; Query Demo + Real Unedited Screenshot</strong></summary>

<br/>

![OpenCode Demo](./assets/demo-opencode.gif)

HD 30fps MP4: [demo-opencode.mp4](./assets/demo-opencode.mp4)

**Unedited real OpenCode Web output** (natural prompt, zero custom system prompt):

![Real OpenCode Web Output](./assets/hero-opencode-en.png)

</details>

---

### Codex (OpenAI Codex CLI)

**Option 1 — Remote URL via CLI or `~/.codex/config.toml` (Recommended):**

```bash
codex mcp add steam-low-price --url https://mcp.gamegeeker.com/mcp
```

This writes the following section to `~/.codex/config.toml`:

```toml
[mcp_servers.steam-low-price]
url = "https://mcp.gamegeeker.com/mcp"
```

**Option 2 — Local stdio (`npx`):**

```bash
codex mcp add steam-low-price -- npx -y steam-low-price-mcp
```

Verify with `codex mcp list`.

<details>
<summary><strong>▶ Watch Codex CLI 10s Setup &amp; Query Demo</strong></summary>

<br/>

![Codex CLI Demo](./assets/demo-codex.gif)

HD 30fps MP4: [demo-codex.mp4](./assets/demo-codex.mp4)

</details>

---

### DSH Code (DeepSeek Harness)

DSH natively supports Streamable HTTP MCP via `@deepseek-ai/dsh-mcp-client`.

**Option 1 — Remote Streamable HTTP via `--patch` YAML (Recommended):**

Create `steam-low-price-mcp.yml`:

```yaml
- insert:
    - id: mcp-steam-low-price
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: steam-low-price
        transport: streamable-http
        url: https://mcp.gamegeeker.com/mcp
```

Launch with the overlay (or add the entry to your profile's user patch file):

```bash
dsh tui --patch ./steam-low-price-mcp.yml
```

Tools are registered as `mcp__steam-low-price__get_game_price`.

**Option 2 — Local stdio (`npx`):**

```yaml
- insert:
    - id: mcp-steam-low-price
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: steam-low-price
        transport: stdio
        command: npx
        args: ['-y', 'steam-low-price-mcp']
```

<details>
<summary><strong>▶ Watch DSH Code 10s Setup &amp; Query Demo</strong></summary>

<br/>

![DSH Code Demo](./assets/demo-dsh.gif)

HD 30fps MP4: [demo-dsh.mp4](./assets/demo-dsh.mp4)

</details>

---

### ChatGPT

1. Open **Settings → Apps & Connectors → Advanced settings** and enable **Developer Mode**.
2. Go to **Connectors → Create** (Add custom MCP connector).
3. Enter:
   - **Name**: `Steam Low Price`
   - **MCP Server URL**: `https://mcp.gamegeeker.com/mcp`
   - **Authentication**: `No authentication`
4. Save and enable the connector in a new chat.

---

### WorkBuddy (沃克巴迪)

WorkBuddy supports user-defined remote Streamable HTTP MCP servers inside its desktop UI:

1. Open **WorkBuddy AI** and navigate to the **MCP / Connectors** settings panel.
2. Click **Add Custom MCP Server**.
3. Enter:
   - **Name**: `steam-low-price`
   - **Transport**: `Streamable HTTP`
   - **URL**: `https://mcp.gamegeeker.com/mcp`
4. Leave authentication empty, save, and enable it in your conversation.

---

### Cursor

Add to your project's `.cursor/mcp.json` or global `~/.cursor/mcp.json`:

**Option 1 — Remote URL (Recommended):**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "url": "https://mcp.gamegeeker.com/mcp"
    }
  }
}
```

**Option 2 — Local stdio (`npx`):**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "command": "npx",
      "args": ["-y", "steam-low-price-mcp"]
    }
  }
}
```

---

### VS Code / GitHub Copilot

Add to your workspace `.vscode/mcp.json` (or run **MCP: Add Server** from the Command Palette):

**Option 1 — Remote URL (Recommended):**

```json
{
  "servers": {
    "steam-low-price": {
      "type": "http",
      "url": "https://mcp.gamegeeker.com/mcp"
    }
  }
}
```

**Option 2 — Local stdio (`npx`):**

```json
{
  "servers": {
    "steam-low-price": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "steam-low-price-mcp"]
    }
  }
}
```

---

### Claude Desktop & Claude Web

**Option 1 — Remote Connector (Claude Web & Claude Desktop, Recommended):**

1. Open **Settings → Connectors** (or **Integrations**).
2. Click **Add custom connector**.
3. Enter:
   - **Name**: `Steam Low Price`
   - **Remote MCP server URL**: `https://mcp.gamegeeker.com/mcp`
4. Leave authentication empty and save.

**Option 2 — Local stdio (`claude_desktop_config.json`):**

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "steam-low-price": {
      "command": "npx",
      "args": ["-y", "steam-low-price-mcp"]
    }
  }
}
```

Restart Claude Desktop after saving.

---

### Windsurf

Add to `~/.codeium/windsurf/mcp_config.json`:

**Option 1 — Remote URL (Recommended):**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "serverUrl": "https://mcp.gamegeeker.com/mcp"
    }
  }
}
```

**Option 2 — Local stdio (`npx`):**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "command": "npx",
      "args": ["-y", "steam-low-price-mcp"]
    }
  }
}
```

---

### Cherry Studio

1. Open **Settings → MCP Servers → Add Server**.
2. **Option 1 — Remote URL (Recommended)**:
   - **Type**: `Streamable HTTP`
   - **URL**: `https://mcp.gamegeeker.com/mcp`
3. **Option 2 — Local stdio (`npx`)**:
   - **Type**: `STDIO`
   - **Command**: `npx`
   - **Arguments**: `-y`, `steam-low-price-mcp`

---

### Chatbox

1. Open **Settings → MCP → Add Server**.
2. **Option 1 — Remote URL (Recommended)**:
   - **Transport**: `HTTP` / `Streamable HTTP`
   - **URL**: `https://mcp.gamegeeker.com/mcp`
3. **Option 2 — Local stdio (`npx`)**:
   - **Transport**: `STDIO`
   - **Command**: `npx -y steam-low-price-mcp`

---

### Cline

Open Cline's **MCP Servers → Configure MCP Servers** (`cline_mcp_settings.json`):

**Option 1 — Remote URL (Recommended):**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "url": "https://mcp.gamegeeker.com/mcp",
      "type": "streamableHttp"
    }
  }
}
```

**Option 2 — Local stdio (`npx`):**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "command": "npx",
      "args": ["-y", "steam-low-price-mcp"]
    }
  }
}
```

---

### Doubao (豆包) Compatibility Note

> The current **Doubao desktop app** does not expose a generic custom remote Streamable HTTP MCP URL entry point (only built-in first-party skills). If you want a Chinese desktop AI client that connects directly to `https://mcp.gamegeeker.com/mcp`, we recommend **WorkBuddy (沃克巴迪)** or **Cherry Studio** above.

---

## Tool Reference

This MCP server exposes one read-only, idempotent tool: **`get_game_price`**.

### `get_game_price`

Look up the current PC game price by Steam AppID: returns the official Steam price, `cover_image` (Steam landscape header artwork), and up to 5 authorized GameGeeker partner store offers in the selected market's currency, each with a signed purchase link. Store availability rules for the caller's region are applied automatically.

#### Input Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `appid` | `integer` (`>= 1`) | **Yes** | — | Steam numeric AppID (e.g. `1091500` for *Cyberpunk 2077*, `292030` for *The Witcher 3: Wild Hunt*). |
| `country` | `string` | No | Caller's region | 2-letter ISO shopping country. Supports 10 pricing markets (`US`, `CN`, `HK`, `JP`, `DE`, `FR`, `GB`, `PL`, `NO`, `CA`) plus linked countries (e.g. `IT -> DE`, `SG -> US`). |
| `lang` | `"en" \| "zh"` | No | `"en"` | Language of the returned game `name` and `detail_url`. |

#### Real Response Example (`appid: 1091500`, `country: "US"`, `lang: "en"`)

Captured live from `https://mcp.gamegeeker.com/mcp` (`content[0].text` returns the full pretty-printed JSON identical to `structuredContent`, so both `content`-only clients and `structuredContent`-aware clients receive `cover_image`, every store offer, and signed purchase URLs; prices, timestamps, and short-lived `exp`/`sig` parameters are generated fresh on every request):

```json
{
  "content": [
    {
      "type": "text",
      "text": "<JSON.stringify(structuredContent, null, 2)>"
    }
  ],
  "structuredContent": {
    "steam_appid": 1091500,
    "name": "Cyberpunk 2077",
    "slug": "cyberpunk-2077-1091500",
    "market": "US",
    "currency": "USD",
    "price_updated_at": "2026-12-07T04:10:15.481Z",
    "detail_url": "https://gamegeeker.com/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp",
    "cover_image": "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
    "is_free": false,
    "best_price": {
      "current": 15.5,
      "original": 67.39,
      "discount_pct": 77,
      "formatted": "$15.50",
      "store": "Kinguin",
      "platform": "Steam",
      "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=19790&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=pE7sZjq4cCGjK2b0JCI9ZBFdn-fHNvCvYAfH3Yz9UjY"
    },
    "steam_price": {
      "current": 17.99,
      "original": 59.99,
      "discount_pct": 70,
      "formatted": "$17.99",
      "is_on_sale": true,
      "url": "https://gamegeeker.com/api/store/outbound?vendor=steam&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=NH_nOBnXBiS--uSu6PWnhGGsOGmdidKi7ZGZ9cx1-xI"
    },
    "offers": [
      {
        "store": "Kinguin",
        "current": 15.5,
        "original": 67.39,
        "discount_pct": 77,
        "formatted": "$15.50",
        "platform": "Steam",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=19790&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=pE7sZjq4cCGjK2b0JCI9ZBFdn-fHNvCvYAfH3Yz9UjY"
      },
      {
        "store": "GAMIVO",
        "current": 15.83,
        "original": 59.99,
        "discount_pct": 74,
        "formatted": "$15.83",
        "platform": "Steam",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=123712&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=ZiZz03vBTx3KHcx03GLUfNVXY_QgurNAHp0t4OGQo68"
      },
      {
        "store": "Eneba",
        "current": 24.02,
        "original": 59.99,
        "discount_pct": 60,
        "formatted": "$24.02",
        "platform": "GOG",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=189891&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=Ze3HyDnPCoqFvpAXC0-ouUbD1LXfu_8s20-majlomHk"
      },
      {
        "store": "GOG",
        "current": 55.49,
        "original": 59.99,
        "discount_pct": 8,
        "formatted": "$55.49",
        "platform": "DRM-Free",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=110330&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=YvS21K1I6kPYs9TKHVjW_BvPxeGkqc0A4yUU6cQP3Ws"
      },
      {
        "store": "Humble Bundle",
        "current": 59.99,
        "original": 59.99,
        "discount_pct": 0,
        "formatted": "$59.99",
        "platform": "GOG",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=304&appid=1091500&country=US&locale=en&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=le4OBvpNyKBBjRZcSkEpAeDG4xWqt9OI2_8EzwBm19E"
      }
    ]
  }
}
```

---

## Example Prompts

Try asking your AI assistant:

- *"Check the cheapest PC price for Cyberpunk 2077 (Steam AppID 1091500) in the US and compare it with Steam."*
- *"Compare Elden Ring (1245620) prices across US, JP, and DE markets and give me the best purchase link."*
- *"Is Baldur's Gate 3 (1086940) on sale right now? Show cover art, official Steam price vs partner stores in GB."*
- *"帮我查一下赛博朋克 2077（AppID 1091500）在美区和国区的 Steam 价与授权商店最低价，附上封面图和购买链接。"*

---

## CLI Usage & Development

```bash
# Show help or version
npx -y steam-low-price-mcp --help
npx -y steam-low-price-mcp --version

# Override upstream endpoint if needed (defaults to https://mcp.gamegeeker.com/mcp)
STEAM_LOW_PRICE_MCP_URL="https://mcp.gamegeeker.com/mcp" npx -y steam-low-price-mcp

# Run local mock unit tests + live end-to-end tests
npm test
```

---

## Privacy, Terms & License

- **Data Provider**: [GameGeeker](https://gamegeeker.com)
- **Privacy Policy**: [https://gamegeeker.com/privacy](https://gamegeeker.com/privacy)
- **Terms of Service**: [https://gamegeeker.com/terms](https://gamegeeker.com/terms)
- **License**: [MIT](./LICENSE)
