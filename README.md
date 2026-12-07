# Steam Low Price MCP — Real-Time Steam & PC Game Price Comparison

English | [简体中文](./README_zh.md) · [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) [![MCP: Streamable HTTP & stdio](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%7C%20stdio-2da44e.svg)](https://mcp.gamegeeker.com/mcp) [![Free · No API Key](https://img.shields.io/badge/Auth-Free%20%C2%B7%20No%20API%20Key-0969da.svg)](https://mcp.gamegeeker.com/mcp)

Compare real-time **Steam official prices** and **11 authorized PC game stores** right inside your AI assistant — free, no login, and zero setup. Works with **Claude Code**, **Cursor**, **OpenCode**, **Codex**, **DSH**, **Trae**, **ChatGPT**, **WorkBuddy**, and more, powered by [GameGeeker](https://gamegeeker.com).

![Steam Low Price MCP real-time price comparison for Cyberpunk 2077 across Steam, Kinguin, GAMIVO, Eneba, GOG, and Humble Bundle](./assets/hero-ai-chat-demo.png)

> Live [GameGeeker](https://gamegeeker.com) price comparison for *Cyberpunk 2077* (US market) — showing Steam official price, 5 authorized partner stores, game artwork, and direct purchase links.

---

## Live Demo

![16-second walkthrough of connecting Steam Low Price MCP and querying live Cyberpunk 2077 Steam and authorized store prices](./assets/demo-install-and-use.gif)

> Prefer full 30fps HD playback? Watch [demo-install-and-use.mp4](./assets/demo-install-and-use.mp4).

<details>
<summary><strong>Preview native Markdown output inside AI chat clients (Cyberpunk 2077 · AppID 1091500 · US)</strong></summary>

<br/>

![Cyberpunk 2077 Steam header cover artwork](./assets/hero-opencode-en.png)

*Unedited real OpenCode Web output from a natural prompt — automatically renders the Steam cover image, lowest-price summary, multi-store comparison table, and direct purchase links.*

</details>

---

## Quick Start

### Option 1: Remote MCP URL (Recommended — Zero Install)

Paste this Streamable HTTP endpoint into any MCP-compatible AI client — no Node.js, account, or API key required:

```text
https://mcp.gamegeeker.com/mcp
```

### Option 2: Local stdio Bridge via `npx`

For clients that only support local `stdio` MCP commands (requires **Node.js >= 18**, zero runtime dependencies):

```json
{
  "command": "npx",
  "args": ["-y", "steam-low-price-mcp"]
}
```

---

## AI Client Setup Guides

### Claude Code

**Option 1 — Remote URL, Global Permanent Setup (Recommended):**

```bash
claude mcp add -s user --transport http steam-low-price https://mcp.gamegeeker.com/mcp
```

**Option 2 — Local stdio (`npx`), Global Permanent Setup:**

```bash
claude mcp add -s user steam-low-price -- npx -y steam-low-price-mcp
```

> `-s user` registers the server globally so it persists permanently across all projects. Omit `-s user` to enable it only in the current project directory. Verify with `claude mcp list`.

<details>
<summary><strong>▶ Watch Claude Code 10s Setup &amp; Price Query Demo</strong></summary>

<br/>

![Claude Code CLI adding Steam Low Price MCP and querying Cyberpunk 2077 prices](./assets/demo-claude-code.gif)

HD 30fps MP4: [demo-claude-code.mp4](./assets/demo-claude-code.mp4)

</details>

---

### OpenCode

> OpenCode CLI, **OpenCode Desktop**, and **OpenCode Web** share `~/.config/opencode/opencode.json` (or `opencode.jsonc`) — adding once persists permanently across all of them.

**Option 1 — Remote URL via CLI or `opencode.json` (Recommended, Permanent):**

```bash
opencode mcp add steam-low-price --url https://mcp.gamegeeker.com/mcp
```

Or add to `~/.config/opencode/opencode.json` (or project `opencode.json`):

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
<summary><strong>▶ Watch OpenCode 10s Demo &amp; Real Unedited Web Screenshot</strong></summary>

<br/>

![OpenCode CLI adding Steam Low Price MCP and querying Cyberpunk 2077 prices](./assets/demo-opencode.gif)

HD 30fps MP4: [demo-opencode.mp4](./assets/demo-opencode.mp4)

**Unedited real OpenCode Web output** (natural prompt, zero custom system prompt):

![Real OpenCode Web output rendering Cyberpunk 2077 Steam cover image, price comparison table, and purchase links](./assets/hero-opencode-en.png)

</details>

---

### Codex (CLI / Desktop / IDE Extension)

> Codex CLI, **Codex Desktop**, and the **Codex IDE extension** share `~/.codex/config.toml` — adding once via CLI takes effect permanently everywhere. In Codex Desktop, you can also open **Settings → MCP servers → Add** and paste the remote URL directly.

**Option 1 — Remote URL via CLI or `~/.codex/config.toml` (Recommended, Permanent):**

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
<summary><strong>▶ Watch Codex CLI 10s Setup &amp; Price Query Demo</strong></summary>

<br/>

![OpenAI Codex CLI adding Steam Low Price MCP and querying Cyberpunk 2077 prices](./assets/demo-codex.gif)

HD 30fps MP4: [demo-codex.mp4](./assets/demo-codex.mp4)

</details>

---

### DSH (Web / Desktop / TUI)

DSH (DeepSeek Harness) natively supports Streamable HTTP MCP via `@deepseek-ai/dsh-mcp-client`.

**Option 1 — Permanent Profile Config (Recommended):**

Append the entry below to your profile's user patch file (if the file currently contains only `[]`, replace `[]` with this YAML list):

- **DSH Web**: `~/.dsh/profiles/web/cordis.patch.yml`
- **DSH Desktop**: `~/.dsh/profiles/desktop/cordis.patch.yml`
- **DSH TUI**: `~/.dsh/profiles/tui/cordis.patch.yml`

```yaml
- insert:
    - id: mcp-steam-low-price
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: steam-low-price
        transport: streamable-http
        url: https://mcp.gamegeeker.com/mcp
```

Restart DSH and the tool will be registered permanently as `mcp__steam-low-price__get_game_price`.

> **One-time temporary trial:** `--patch` only applies to a single launch (e.g. `dsh tui --patch ./steam-low-price-mcp.yml`).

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
<summary><strong>▶ Watch DSH 10s Setup &amp; Price Query Demo</strong></summary>

<br/>

![DSH DeepSeek Harness configuring Steam Low Price MCP via streamable-http and comparing Cyberpunk 2077 prices](./assets/demo-dsh.gif)

HD 30fps MP4: [demo-dsh.mp4](./assets/demo-dsh.mp4)

</details>

---

### Trae / Trae SOLO

1. Open the **AI Sidebar → Settings gear icon → MCP → Add Manually**.
2. Paste the JSON below and save to enable permanently:

**Option 1 — Remote URL (Recommended):**

```json
{
  "mcpServers": {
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
  "mcpServers": {
    "steam-low-price": {
      "command": "npx",
      "args": ["-y", "steam-low-price-mcp"]
    }
  }
}
```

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

### WorkBuddy

WorkBuddy supports user-defined remote Streamable HTTP MCP servers directly in its desktop UI:

1. Open **WorkBuddy AI** and go to the **MCP / Connectors** settings panel.
2. Click **Add Custom MCP Server**.
3. Enter:
   - **Name**: `steam-low-price`
   - **Transport**: `Streamable HTTP`
   - **URL**: `https://mcp.gamegeeker.com/mcp`
4. Leave authentication empty, save, and enable it in your conversation.

---

### Cursor

Add to your project `.cursor/mcp.json` or global `~/.cursor/mcp.json`:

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

**Option 1 — Remote Connector (Claude Web & Desktop, Recommended):**

1. Open **Settings → Connectors** (or **Integrations**).
2. Click **Add custom connector**.
3. Enter **Name**: `Steam Low Price` and **Remote MCP server URL**: `https://mcp.gamegeeker.com/mcp`.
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
2. **Remote URL (Recommended)**: Type `Streamable HTTP`, URL `https://mcp.gamegeeker.com/mcp`.
3. **Local stdio (`npx`)**: Type `STDIO`, Command `npx`, Arguments `-y`, `steam-low-price-mcp`.

---

### Chatbox

1. Open **Settings → MCP → Add Server**.
2. **Remote URL (Recommended)**: Transport `HTTP` / `Streamable HTTP`, URL `https://mcp.gamegeeker.com/mcp`.
3. **Local stdio (`npx`)**: Transport `STDIO`, Command `npx -y steam-low-price-mcp`.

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

> The current **Doubao desktop app** does not expose a generic custom remote Streamable HTTP MCP URL entry point (only built-in first-party skills). If you want a Chinese desktop AI client that connects directly to `https://mcp.gamegeeker.com/mcp`, we recommend **WorkBuddy** or **Cherry Studio** above.

---

## Pricing Data & Market Coverage

- **Stores compared**: Official **Steam** store plus **11 authorized PC game partner stores** (including Kinguin, GAMIVO, Eneba, CDKeys, Green Man Gaming, Humble Bundle, Fanatical, GOG, and more).
- **Pricing markets**: **10 core regional markets** (`US`, `CN`, `HK`, `JP`, `DE`, `FR`, `GB`, `PL`, `NO`, `CA`) in local currency, plus linked regional shopping countries (such as `IT`, `ES`, `SG`, `AU`, and more).
- **Regional accuracy**: Store availability restrictions for the caller's region are automatically applied, and every store offer includes its platform (Steam, GOG, DRM-Free, etc.), discount percentage, and direct purchase link.
- **Freshness**: Powered by [GameGeeker](https://gamegeeker.com) price snapshots refreshed automatically every 2 hours.

---

## Tool Reference: `get_game_price`

This MCP server exposes a single read-only, idempotent tool: **`get_game_price`**.

### Input Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `appid` | `integer` (`>= 1`) | **Yes** | — | Steam numeric AppID (e.g. `1091500` for *Cyberpunk 2077*, `292030` for *The Witcher 3: Wild Hunt*). |
| `country` | `string` | No | Caller's region | 2-letter ISO country code (`US`, `CN`, `HK`, `JP`, `DE`, `FR`, `GB`, `PL`, `NO`, `CA`, plus linked regions). |
| `lang` | `"en" \| "zh"` | No | `"en"` | Language for the returned game title and GameGeeker detail URL. |

### Real Response Example (`appid: 1091500`, `country: "US"`, `lang: "en"`)

Captured live from `https://mcp.gamegeeker.com/mcp` (`content[0].text` returns the same JSON string as `structuredContent`, so both text-only and structured MCP clients receive the full payload):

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

### Example Prompts

- *"Check the cheapest PC price for Cyberpunk 2077 (AppID 1091500) in the US and compare it with Steam."*
- *"Compare Elden Ring (1245620) prices across US, JP, and DE markets and give me the best buy link."*
- *"Is Baldur's Gate 3 (1086940) on sale right now in GB? Show Steam vs authorized partner stores."*

### CLI Options & Local Testing

```bash
npx -y steam-low-price-mcp --help
npx -y steam-low-price-mcp --version
STEAM_LOW_PRICE_MCP_URL="https://mcp.gamegeeker.com/mcp" npx -y steam-low-price-mcp
npm test
```

---

## FAQ

### Is Steam Low Price MCP free? Do I need an API key?

Yes, it is completely free to use with no account registration, login, or API key required. Connect directly to `https://mcp.gamegeeker.com/mcp` and start querying prices immediately.

### Which PC game stores and regional markets are supported?

It compares the official Steam store alongside 11 authorized GameGeeker partner stores (including Kinguin, GAMIVO, Eneba, CDKeys, Green Man Gaming, Humble Bundle, Fanatical, and GOG) across 10 core pricing markets (`US`, `CN`, `HK`, `JP`, `DE`, `FR`, `GB`, `PL`, `NO`, `CA`) plus linked regional markets.

### How do I find a game's Steam AppID?

Open the game's Steam store page — the number after `/app/` in the URL is its AppID (for example, `https://store.steampowered.com/app/1091500/` has AppID `1091500`). Most AI assistants already know popular AppIDs or can look them up for you automatically.

### Which AI clients work without installing Node.js?

Any client that supports remote Streamable HTTP MCP works with zero local install — including Claude Code, OpenCode, Codex, DSH, Trae, Cursor, VS Code / GitHub Copilot, Claude Web & Desktop Connectors, ChatGPT, WorkBuddy, Windsurf, Cherry Studio, Chatbox, and Cline. You only need `npx -y steam-low-price-mcp` if your client only supports local `stdio` servers.

### How often are prices updated?

Price snapshots on [GameGeeker](https://gamegeeker.com) refresh automatically every 2 hours, and every response includes a `price_updated_at` UTC timestamp so you can see exactly when the data was last checked.

### Are the purchase links safe and region-aware?

Yes. Every store link routes through GameGeeker's verified outbound redirect, and store availability restrictions for your region are applied automatically so unavailable regional stores are filtered out.

---

## License & Links

- **Website**: [GameGeeker](https://gamegeeker.com)
- **Privacy Policy**: [https://gamegeeker.com/privacy](https://gamegeeker.com/privacy)
- **Terms of Service**: [https://gamegeeker.com/terms](https://gamegeeker.com/terms)
- **License**: [MIT](./LICENSE)
