# Steam Low Price MCP — AI 助手实时 Steam 游戏比价工具

[English](./README.md) | 简体中文 · [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) [![MCP: Streamable HTTP & stdio](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%7C%20stdio-2da44e.svg)](https://mcp.gamegeeker.com/mcp) [![免费免登录](https://img.shields.io/badge/%E9%89%B4%E6%9D%83-%E5%85%8D%E8%B4%B9%E5%85%8D%E7%99%BB%E5%BD%95-0969da.svg)](https://mcp.gamegeeker.com/mcp)

在你的 AI 助手里直接对比 **Steam 官方价** 与 **11 家正版授权游戏商店** 的实时最低价——完全免费、免登录、免密钥，由 [GameGeeker](https://gamegeeker.com) 提供实时价格数据。支持 **Claude Code**、**Cursor**、**OpenCode**、**Codex**、**DSH**、**Trae**、**ChatGPT**、**WorkBuddy** 等主流客户端。

![Steam Low Price MCP 实时对比《赛博朋克 2077》在 Steam、Kinguin、GAMIVO、Eneba、GOG 与 Humble Bundle 的美区价格](./assets/hero-ai-chat-demo.png)

> 基于 [GameGeeker](https://gamegeeker.com) 实时线上数据展示（《赛博朋克 2077》美区）：包含 Steam 官方价、5 家授权合作商店比价、游戏封面与直达购买链接。

---

## 16 秒安装与查价演示

![16 秒演示接入 Steam Low Price MCP 并实时查询《赛博朋克 2077》Steam 与授权商店最低价](./assets/demo-install-and-use.gif)

> 查看 30fps 高清 MP4 版本：[demo-install-and-use.mp4](./assets/demo-install-and-use.mp4)

<details>
<summary><strong>展开查看 AI 客户端原生真机渲染效果（《赛博朋克 2077》· AppID 1091500 · 美区）</strong></summary>

<br/>

![OpenCode Web 原生渲染《赛博朋克 2077》Steam 封面图、比价表与购买链接实拍](./assets/hero-opencode-zh.png)

*由本机真实 OpenCode Web 仅凭自然提问生成（零额外提示词）——自动展示游戏封面图、全网最低价结论、多家商店比价表与可点击购买链接。*

</details>

---

## 快速接入

### 方式一：远程 MCP 地址（推荐，零安装）

只要你的 AI 客户端支持远程 MCP（Streamable HTTP），直接复制下方地址即可使用，无需安装 Node.js、无需注册账号或申请 API Key：

```text
https://mcp.gamegeeker.com/mcp
```

### 方式二：通过 `npx` 启动本地 stdio 转发

适用于仅支持本地 `stdio` 启动命令的客户端（本地需 **Node.js >= 18**，零外部依赖）：

```json
{
  "command": "npx",
  "args": ["-y", "steam-low-price-mcp"]
}
```

---

## 主流 AI 客户端接入教程

### Claude Code

**方式一：远程 URL 零安装，全局永久生效（推荐）**

```bash
claude mcp add -s user --transport http steam-low-price https://mcp.gamegeeker.com/mcp
```

**方式二：本地 stdio（`npx`），全局永久生效**

```bash
claude mcp add -s user steam-low-price -- npx -y steam-low-price-mcp
```

> 加上 `-s user` 一次添加即**全局永久生效**；去掉 `-s user` 则仅对当前项目目录生效。执行 `claude mcp list` 即可验证。

<details>
<summary><strong>▶ 展开查看 Claude Code 10 秒安装与查价动图</strong></summary>

<br/>

![Claude Code CLI 一行添加 Steam Low Price MCP 并查询《赛博朋克 2077》实时最低价](./assets/demo-claude-code.gif)

30fps 高清视频：[demo-claude-code.mp4](./assets/demo-claude-code.mp4)

</details>

---

### OpenCode

> OpenCode CLI 与 **OpenCode 桌面端 / Web** 共用 `~/.config/opencode/opencode.json`（或 `opencode.jsonc`），一次添加后两端均永久生效。

**方式一：远程 URL 零安装（CLI 一键添加或写配置文件，推荐永久生效）**

```bash
opencode mcp add steam-low-price --url https://mcp.gamegeeker.com/mcp
```

或手动写入 `~/.config/opencode/opencode.json`（或项目根目录 `opencode.json`）：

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

**方式二：本地 stdio（`npx`）**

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

配置后执行 `opencode mcp list` 确认状态为 `connected`。

<details>
<summary><strong>▶ 展开查看 OpenCode 10 秒安装动图与真机实拍截图</strong></summary>

<br/>

![OpenCode CLI 一行添加 Steam Low Price MCP 并查询《赛博朋克 2077》美区最低价](./assets/demo-opencode.gif)

30fps 高清视频：[demo-opencode.mp4](./assets/demo-opencode.mp4)

**OpenCode Web 真机原生输出实拍**（自然提问、零美化）：

![OpenCode Web 真机原生渲染《赛博朋克 2077》封面图、多商店比价表与购买链接](./assets/hero-opencode-zh.png)

</details>

---

### Codex（CLI / 桌面客户端 / IDE 插件）

> Codex CLI 与 **Codex 桌面客户端 / IDE 插件** 共用 `~/.codex/config.toml`，CLI 添加一次即全局永久生效；也可以直接在桌面端 **Settings → MCP servers → Add** 界面填入远程 URL 保存。

**方式一：远程 URL 零安装（CLI 一键添加或写 `~/.codex/config.toml`，推荐永久生效）**

```bash
codex mcp add steam-low-price --url https://mcp.gamegeeker.com/mcp
```

该命令会自动在 `~/.codex/config.toml` 写入：

```toml
[mcp_servers.steam-low-price]
url = "https://mcp.gamegeeker.com/mcp"
```

**方式二：本地 stdio（`npx`）**

```bash
codex mcp add steam-low-price -- npx -y steam-low-price-mcp
```

执行 `codex mcp list` 验证状态为 `enabled`。

<details>
<summary><strong>▶ 展开查看 Codex CLI 10 秒安装与查价动图</strong></summary>

<br/>

![OpenAI Codex CLI 添加 Steam Low Price MCP 并查询《赛博朋克 2077》美区比价](./assets/demo-codex.gif)

30fps 高清视频：[demo-codex.mp4](./assets/demo-codex.mp4)

</details>

---

### DSH（DSH Web / DSH Desktop / TUI）

DSH（DeepSeek Harness）通过官方插件 `@deepseek-ai/dsh-mcp-client` 原生支持远程 `streamable-http`。

**方式一：写入 profile 配置永久生效（推荐）**

直接将以下配置追加到对应 profile 的用户配置文件（如原文件仅为占位空数组 `[]`，直接替换为下方数组即可）：

- **DSH Web**：`~/.dsh/profiles/web/cordis.patch.yml`
- **DSH 桌面端**：`~/.dsh/profiles/desktop/cordis.patch.yml`
- **DSH TUI**：`~/.dsh/profiles/tui/cordis.patch.yml`

```yaml
- insert:
    - id: mcp-steam-low-price
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: steam-low-price
        transport: streamable-http
        url: https://mcp.gamegeeker.com/mcp
```

重启后永久生效，模型侧工具名自动注册为 `mcp__steam-low-price__get_game_price`。

> **单次临时试用**：命令行 `--patch` 仅对当次启动生效（例如 `dsh tui --patch ./steam-low-price-mcp.yml`），长期使用推荐写入上述 `cordis.patch.yml`。

**方式二：本地 stdio（`npx`）**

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
<summary><strong>▶ 展开查看 DSH 10 秒配置与查价动图</strong></summary>

<br/>

![DSH DeepSeek Harness 配置 Steam Low Price MCP 并实时查询《赛博朋克 2077》全网比价](./assets/demo-dsh.gif)

30fps 高清视频：[demo-dsh.mp4](./assets/demo-dsh.mp4)

</details>

---

### Trae / Trae SOLO

1. 打开 **AI 侧边栏 → 设置齿轮 → MCP → 手动添加**。
2. 粘贴下方标准 JSON 保存即可永久生效：

**方式一：远程 URL 零安装（推荐）**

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

**方式二：本地 stdio（`npx`）**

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

1. 打开 **Settings → Apps & Connectors → Advanced settings**，开启 **Developer Mode（开发者模式）**。
2. 进入 **Connectors → Create**（创建自定义连接器）。
3. 填写：
   - **Name**：`Steam Low Price`
   - **MCP Server URL**：`https://mcp.gamegeeker.com/mcp`
   - **Authentication**：选择 **No Auth**（无需认证）
4. 保存后，在新对话中勾选启用即可提问比价。

---

### WorkBuddy

WorkBuddy 桌面端内置了用户自定义 MCP 面板并支持远程 `streamable-http`：

1. 打开 **WorkBuddy AI** 客户端，进入 **MCP / 连接器** 设置面板。
2. 点击 **添加自定义 MCP**。
3. 填写：
   - **名称**：`steam-low-price`
   - **传输类型**：`Streamable HTTP`
   - **服务端 URL**：`https://mcp.gamegeeker.com/mcp`
4. 认证项留空，保存并启用后即可在对话中直接调用查价。

---

### Cursor

在项目根目录 `.cursor/mcp.json` 或全局 `~/.cursor/mcp.json` 中添加：

**方式一：远程 URL 零安装（推荐）**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "url": "https://mcp.gamegeeker.com/mcp"
    }
  }
}
```

**方式二：本地 stdio（`npx`）**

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

在工作区 `.vscode/mcp.json` 中添加（或通过命令面板运行 **MCP: Add Server**）：

**方式一：远程 URL 零安装（推荐）**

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

**方式二：本地 stdio（`npx`）**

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

**方式一：远程连接器 Connectors（Claude Web & Desktop 均适用，推荐）**

1. 打开 **Settings → Connectors**（设置 → 连接器）。
2. 点击 **Add custom connector**（添加自定义连接器）。
3. 填写 **Name**：`Steam Low Price`、**Remote MCP server URL**：`https://mcp.gamegeeker.com/mcp`。
4. 认证项留空，保存后即可在对话中启用。

**方式二：本地 stdio 配置（`claude_desktop_config.json`）**

- macOS：`~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows：`%APPDATA%\Claude\claude_desktop_config.json`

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

保存后重启 Claude Desktop 生效。

---

### Windsurf

编辑 `~/.codeium/windsurf/mcp_config.json`：

**方式一：远程 URL 零安装（推荐）**

```json
{
  "mcpServers": {
    "steam-low-price": {
      "serverUrl": "https://mcp.gamegeeker.com/mcp"
    }
  }
}
```

**方式二：本地 stdio（`npx`）**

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

1. 打开 **设置 → MCP 服务器 → 添加服务器**。
2. **远程 URL（推荐）**：类型选 `Streamable HTTP`，URL 填 `https://mcp.gamegeeker.com/mcp`。
3. **本地 stdio（`npx`）**：类型选 `STDIO`，命令填 `npx`，参数填 `-y`、`steam-low-price-mcp`。

---

### Chatbox

1. 打开 **设置 → MCP → 添加服务器**。
2. **远程 URL（推荐）**：传输类型选 `HTTP` / `Streamable HTTP`，URL 填 `https://mcp.gamegeeker.com/mcp`。
3. **本地 stdio（`npx`）**：传输类型选 `STDIO`，启动命令填 `npx -y steam-low-price-mcp`。

---

### Cline

在 Cline 面板中打开 **MCP Servers → Configure MCP Servers**（`cline_mcp_settings.json`）：

**方式一：远程 URL 零安装（推荐）**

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

**方式二：本地 stdio（`npx`）**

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

### 豆包（Doubao）支持说明

> 当前 **豆包桌面端** 尚未开放通用的自定义远程 Streamable HTTP MCP URL 添加入口（仅支持官方内置的特定本地技能）。如果你需要直接接入 `https://mcp.gamegeeker.com/mcp` 的国产桌面 AI 客户端，推荐优先使用上方的 **WorkBuddy** 或 **Cherry Studio**。

---

## 价格口径与市场覆盖

- **覆盖商店**：**Steam 官方商店** + **11 家授权合作 PC 游戏商店**（涵盖 Kinguin、GAMIVO、Eneba、CDKeys、Green Man Gaming、Humble Bundle、Fanatical、GOG 等）。
- **覆盖市场**：支持 **10 大核心定价市场**（`US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA`）原币种展示，并支持常见挂靠国家/地区查询（如意大利、新加坡等自动匹配对应区域币种）。
- **区域合规与可售过滤**：自动遵循调用方所在地区的商店可售规则，过滤当前地区不可用渠道，每条报价均标明激活平台（Steam、GOG、无 DRM 等）、折扣力度与直达购买链接。
- **数据时效**：由 [GameGeeker](https://gamegeeker.com) 全站价格快照提供支持，每 2 小时自动刷新。

---

## 工具参考：`get_game_price`

本 MCP 服务仅暴露一个只读、幂等工具：**`get_game_price`**。

### 入参说明

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :---: | :--- | :--- |
| `appid` | `integer`（`>= 1`） | **是** | — | Steam 数字 AppID（例如 `1091500` 对应《赛博朋克 2077》，`292030` 对应《巫师 3：狂猎》）。 |
| `country` | `string` | 否 | 调用方所在地区 | 2 位 ISO 国家/地区代码（`US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA` 及挂靠地区）。 |
| `lang` | `"en" \| "zh"` | 否 | `"en"` | 返回的游戏名称与 GameGeeker 详情页链接语言。 |

### 真实线上返回样例（`appid: 1091500`, `country: "US"`, `lang: "zh"`）

以下内容实测拉取自 `https://mcp.gamegeeker.com/mcp`（`content[0].text` 与 `structuredContent` 返回同一份完整 JSON，确保所有客户端都能拿到游戏封面图、各店报价与购买链接）：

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
    "name": "赛博朋克 2077",
    "slug": "cyberpunk-2077-1091500",
    "market": "US",
    "currency": "USD",
    "price_updated_at": "2026-12-07T04:10:15.481Z",
    "detail_url": "https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp",
    "cover_image": "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
    "is_free": false,
    "best_price": {
      "current": 15.5,
      "original": 67.39,
      "discount_pct": 77,
      "formatted": "$15.50",
      "store": "Kinguin",
      "platform": "Steam",
      "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=19790&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=TYFeFfafc6IQSBMO0jZI0shWIZMNfe-E303bkMgn_kM"
    },
    "steam_price": {
      "current": 17.99,
      "original": 59.99,
      "discount_pct": 70,
      "formatted": "$17.99",
      "is_on_sale": true,
      "url": "https://gamegeeker.com/api/store/outbound?vendor=steam&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=GFYW45F_wFRq8g9blfzfdDCA-G78nzNU7h2tVg5KIWA"
    },
    "offers": [
      {
        "store": "Kinguin",
        "current": 15.5,
        "original": 67.39,
        "discount_pct": 77,
        "formatted": "$15.50",
        "platform": "Steam",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=19790&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=TYFeFfafc6IQSBMO0jZI0shWIZMNfe-E303bkMgn_kM"
      },
      {
        "store": "GAMIVO",
        "current": 15.83,
        "original": 59.99,
        "discount_pct": 74,
        "formatted": "$15.83",
        "platform": "Steam",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=123712&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=GlUCe1rsaCB6G7nfZRrmjh0Lub8d-ALkMyy1iAH9n4Q"
      },
      {
        "store": "Eneba",
        "current": 24.02,
        "original": 59.99,
        "discount_pct": 60,
        "formatted": "$24.02",
        "platform": "GOG",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=189891&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=8ZdITsRKNxmOBt1UFD3oWs2DYCT-LQMOnvsIxF4GdZw"
      },
      {
        "store": "GOG",
        "current": 55.49,
        "original": 59.99,
        "discount_pct": 8,
        "formatted": "$55.49",
        "platform": "DRM-Free",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=110330&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=Y_WDM8WDqtT5VsUyorm8ilSWo-7kp8S67kOcxOl2RhI"
      },
      {
        "store": "Humble Bundle",
        "current": 59.99,
        "original": 59.99,
        "discount_pct": 0,
        "formatted": "$59.99",
        "platform": "GOG",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=304&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796723620&sig=o5dodxpAfx-d9H6o1wiz4cjWdIVelDEGqV4Ji6tU1aQ"
      }
    ]
  }
}
```

### 示例提问词

- 「帮我查一下《赛博朋克 2077》（AppID `1091500`）在美区现在的 Steam 价和授权商店最低价，给我购买链接。」
- 「对比一下《艾尔登法环》（`1245620`）在国区（CN）、美区（US）和日区（JP）哪个最划算？」
- 「《博德之门 3》（`1086940`）现在在打折吗？Steam 和第三方授权店分别多少钱？」

### CLI 参数与本地测试

```bash
npx -y steam-low-price-mcp --help
npx -y steam-low-price-mcp --version
STEAM_LOW_PRICE_MCP_URL="https://mcp.gamegeeker.com/mcp" npx -y steam-low-price-mcp
npm test
```

---

## 常见问题

### 这个 MCP 服务免费吗？需要注册账号或申请 API Key 吗？

完全免费，免登录、免 API Key。直接把 `https://mcp.gamegeeker.com/mcp` 配进 AI 客户端即可立刻开始查价。

### 支持哪些游戏商店和国家/地区货币？

实时对比 Steam 官方价和 11 家 GameGeeker 授权合作商店（Kinguin、GAMIVO、Eneba、CDKeys、Green Man Gaming、Humble Bundle、Fanatical、GOG 等），覆盖 `US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA` 10 大定价市场及常见挂靠国家/地区。

### 怎么查找一款游戏的 Steam AppID？

打开游戏的 Steam 商店页面，网址中 `/app/` 后面的数字就是 AppID（例如 `https://store.steampowered.com/app/1091500/` 的 AppID 为 `1091500`）。常见热门游戏直接说游戏名，AI 助手通常也能自动补全 AppID。

### 哪些客户端可以免安装直连？什么时候需要用 `npx`？

支持远程 Streamable HTTP 的客户端（Claude Code、OpenCode、Codex、DSH、Trae、Cursor、VS Code、Claude Web/Desktop 连接器、ChatGPT、WorkBuddy、Windsurf、Cherry Studio、Chatbox、Cline）均可免安装直接填远程 URL；仅在客户端不支持远程 HTTP、只支持本地 `stdio` 启动命令时，才需要使用 `npx -y steam-low-price-mcp`。

### 价格数据多久更新一次？

底层价格数据由 [GameGeeker](https://gamegeeker.com) 每 2 小时自动刷新一次，每次返回都会附带 `price_updated_at` 更新时间，方便确认报价新鲜度。

### 返回的购买链接安全吗？为什么不同地区看到的商店会不同？

所有报价均来自 GameGeeker 合作的授权渠道并通过官方跳转链接访问；系统还会自动按调用方所在地区过滤不可用商店，确保展示的都是当前地区可正常访问的报价。

---

## 隐私条款与开源协议

- **数据来源**：[GameGeeker](https://gamegeeker.com)
- **隐私政策**：[https://gamegeeker.com/privacy](https://gamegeeker.com/privacy)
- **服务条款**：[https://gamegeeker.com/terms](https://gamegeeker.com/terms)
- **开源协议**：[MIT](./LICENSE)
