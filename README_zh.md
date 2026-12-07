# Steam Low Price MCP

[English](./README.md) | 简体中文

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![MCP 传输: Streamable HTTP & stdio](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%7C%20stdio-green.svg)](https://mcp.gamegeeker.com/mcp)
[![覆盖范围: Steam + 11 家商店 · 10 大市场](https://img.shields.io/badge/%E8%A6%86%E7%9B%96-Steam%20%2B%2011%20%E5%AE%B6%E5%95%86%E5%BA%97%20%C2%B7%2010%20%E5%A4%A7%E5%B8%82%E5%9C%BA-8250df.svg)](https://gamegeeker.com)
[![鉴权: 免费免登录](https://img.shields.io/badge/%E9%89%B4%E6%9D%83-%E5%85%8D%E8%B4%B9%E5%85%8D%E7%99%BB%E5%BD%95-0969da.svg)](https://mcp.gamegeeker.com/mcp)
[![支持客户端: Claude Code · OpenCode · Codex · DSH · Cursor · ChatGPT · WorkBuddy](https://img.shields.io/badge/%E5%AE%A2%E6%88%B7%E7%AB%AF-Claude%20Code%20%7C%20OpenCode%20%7C%20Codex%20%7C%20DSH%20%7C%20Cursor%20%7C%20ChatGPT%20%7C%20WorkBuddy-0f172a.svg)](#全主流-ai-客户端集成教程复制即用)

实时 **Steam 与 PC 游戏全网比价 MCP 服务**，由 [GameGeeker](https://gamegeeker.com) 提供数据支持。

只需传入 Steam AppID，即可让你的 AI 助手实时获取 **游戏横版封面图（`cover_image`）**、**Steam 官方价格** + **11 家授权合作商店**（Kinguin、GAMIVO、Eneba、CDKeys、Green Man Gaming、Humble Bundle、Fanatical、GOG 等）在 **10 大核心定价市场**（`US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA` 及挂靠地区如 `IT -> DE`、`SG -> US`）的实时最低价、折扣力度与官方购买跳转链接。

- **免费免登录、零配置**：无需注册账号，无需申请任何密钥，开箱即用。
- **远程直连零安装（推荐）**：直接填入 Streamable HTTP 端点 `https://mcp.gamegeeker.com/mcp` 即可接入。
- **图文排版开箱即用**：返回字段自带 `cover_image` 与各店签名购买链接，工具描述内置 Markdown 封面图/比价表与终端表格排版引导。
- **零依赖本地薄壳**：内置纯 Node.js（`>= 18`）极薄 `stdio <-> Streamable HTTP` 转发客户端（`npx -y steam-low-price-mcp`），兼容仅支持本地 stdio 的桌面客户端。

---

## 效果预览

### AI 对话效果预览

![Steam Low Price MCP AI 对话效果演示](./assets/hero-ai-chat-demo.png)

> 基于 `https://mcp.gamegeeker.com/mcp` 真实线上实时返回数据渲染（《赛博朋克 2077》· AppID `1091500` · 美区），展示 Steam 官方价、5 家授权合作商店比价、Steam 横版封面图与主站签名购买链接。

### 16 秒完整流程演示（一行接入 → 提问查价 → 封面图 + 多商店比价表与购买链接）

![Steam Low Price MCP 16 秒流畅演示](./assets/demo-install-and-use.gif)

> 查看 30fps 高清 MP4 版本：[demo-install-and-use.mp4](./assets/demo-install-and-use.mp4)

### AI 客户端 Markdown 渲染效果示例

在支持 Markdown 的 AI 对话客户端中调用 `get_game_price`，模型会自动结合 `cover_image` 渲染封面图、最低价结论、比价表与可点击购买链接：

<details>
<summary><strong>点击展开查看真实 Markdown 渲染效果（赛博朋克 2077 · AppID 1091500 · US）</strong></summary>

<br/>

![赛博朋克 2077](https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg)

**赛博朋克 2077（US 区 · USD）** — 全网最低 **$15.50（-77%）** 于 **Kinguin**（Steam 激活），比 Steam 官价（**$17.99**，-70%）再省 **$2.49**。

| 商店 | 现价 | 原价 | 折扣 | 平台 | 购买链接 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Kinguin** *（全网最低）* | **$15.50** | ~~$67.39~~ | **-77%** | Steam | [前往 Kinguin 购买](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **GAMIVO** | **$15.83** | ~~$59.99~~ | **-74%** | Steam | [前往 GAMIVO 购买](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **Steam** *（官方）* | **$17.99** | ~~$59.99~~ | **-70%** | Steam | [前往 Steam 购买](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **Eneba** | **$24.02** | ~~$59.99~~ | **-60%** | GOG | [前往 Eneba 购买](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **GOG** | **$55.49** | ~~$59.99~~ | **-8%** | DRM-Free | [前往 GOG 购买](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |
| **Humble Bundle** | **$59.99** | $59.99 | — | GOG | [前往 Humble 购买](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp) |

*（注：实际每次 MCP 调用都会为每家商店实时签发 24 小时有效的直跳购买链接 `https://gamegeeker.com/api/affiliate/outbound?...` 与 `/api/store/outbound?...`。）*

完整历史价格曲线与跨区对比：[在 GameGeeker 查看《赛博朋克 2077》](https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp)

</details>

---

## 快速接入：两种方式任选

### 方式一：直接填远程 URL，零安装（推荐）

只要你的 AI 客户端支持远程 MCP（Streamable HTTP），直接复制下方地址即可使用，无需安装 Node.js 或任何本地包：

```text
https://mcp.gamegeeker.com/mcp
```

- **传输协议**：Streamable HTTP
- **鉴权方式**：无（免费免登录直接调用）

### 方式二：通过 `npx` 启动本地 stdio 转发壳

适用于仅支持本地 `stdio` 启动命令的客户端（本地需 **Node.js >= 18**）：

```json
{
  "command": "npx",
  "args": ["-y", "steam-low-price-mcp"]
}
```

---

## 全主流 AI 客户端集成教程（复制即用）

### Claude Code

**方式一：远程 URL 零安装（推荐）**

```bash
claude mcp add --transport http steam-low-price https://mcp.gamegeeker.com/mcp
```

**方式二：本地 stdio（`npx`）**

```bash
claude mcp add steam-low-price -- npx -y steam-low-price-mcp
```

执行 `claude mcp list` 即可验证是否生效。

<details>
<summary><strong>▶ 展开查看 Claude Code 10 秒安装与查价动图</strong></summary>

<br/>

![Claude Code 教程演示](./assets/demo-claude-code.gif)

30fps 高清视频：[demo-claude-code.mp4](./assets/demo-claude-code.mp4)

</details>

---

### OpenCode

**方式一：远程 URL 零安装（CLI 一键添加或写配置文件，推荐）**

执行一条命令即可自动写入全局配置：

```bash
opencode mcp add steam-low-price --url https://mcp.gamegeeker.com/mcp
```

或手动添加到项目 `opencode.json` / 全局 `~/.config/opencode/opencode.json`（或 `opencode.jsonc`）：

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

配置后执行 `opencode mcp list` 即可确认状态为 `connected`。

<details>
<summary><strong>▶ 展开查看 OpenCode 10 秒安装动图与真机实拍截图</strong></summary>

<br/>

![OpenCode 教程演示](./assets/demo-opencode.gif)

30fps 高清视频：[demo-opencode.mp4](./assets/demo-opencode.mp4)

**OpenCode Web 真机原生输出实拍**（自然提问、零美化）：

![OpenCode Web 真机实拍截图](./assets/hero-opencode-zh.png)

</details>

---

### Codex（OpenAI Codex CLI）

**方式一：远程 URL 零安装（CLI 一键添加或写 `~/.codex/config.toml`，推荐）**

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

执行 `codex mcp list` 即可验证状态为 `enabled`。

<details>
<summary><strong>▶ 展开查看 Codex CLI 10 秒安装与查价动图</strong></summary>

<br/>

![Codex CLI 教程演示](./assets/demo-codex.gif)

30fps 高清视频：[demo-codex.mp4](./assets/demo-codex.mp4)

</details>

---

### DSH Code（DeepSeek Harness）

DSH 通过官方插件 `@deepseek-ai/dsh-mcp-client` 原生支持远程 `streamable-http`。

**方式一：通过 `--patch` YAML 挂载远程 Streamable HTTP（推荐）**

新建 `steam-low-price-mcp.yml`：

```yaml
- insert:
    - id: mcp-steam-low-price
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: steam-low-price
        transport: streamable-http
        url: https://mcp.gamegeeker.com/mcp
```

启动时加载该叠加配置（或直接写入对应 profile 的用户 patch 文件）：

```bash
dsh tui --patch ./steam-low-price-mcp.yml
```

接入后模型侧工具名自动注册为 `mcp__steam-low-price__get_game_price`。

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
<summary><strong>▶ 展开查看 DSH Code 10 秒配置与查价动图</strong></summary>

<br/>

![DSH Code 教程演示](./assets/demo-dsh.gif)

30fps 高清视频：[demo-dsh.mp4](./assets/demo-dsh.mp4)

</details>

---

### ChatGPT

1. 打开 **Settings → Apps & Connectors → Advanced settings**，开启 **Developer Mode（开发者模式）**。
2. 进入 **Connectors → Create**（创建自定义连接器）。
3. 填写以下信息：
   - **Name**：`Steam Low Price`
   - **MCP Server URL**：`https://mcp.gamegeeker.com/mcp`
   - **Authentication**：选择 **No Auth**（无需认证）
4. 保存后，在新对话中勾选启用即可直接提问比价。

---

### WorkBuddy（沃克巴迪）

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
3. 填写以下信息：
   - **Name**：`Steam Low Price`
   - **Remote MCP server URL**：`https://mcp.gamegeeker.com/mcp`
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
2. **方式一：远程 URL（推荐）**
   - **类型**：`Streamable HTTP`
   - **URL**：`https://mcp.gamegeeker.com/mcp`
3. **方式二：本地 stdio（`npx`）**
   - **类型**：`STDIO`
   - **命令**：`npx`
   - **参数**：`-y`、`steam-low-price-mcp`

---

### Chatbox

1. 打开 **设置 → MCP → 添加服务器**。
2. **方式一：远程 URL（推荐）**
   - **传输类型**：`HTTP` / `Streamable HTTP`
   - **URL**：`https://mcp.gamegeeker.com/mcp`
3. **方式二：本地 stdio（`npx`）**
   - **传输类型**：`STDIO`
   - **启动命令**：`npx -y steam-low-price-mcp`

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

> 当前 **豆包桌面端** 尚未开放通用的自定义远程 Streamable HTTP MCP URL 添加入口（仅支持官方内置的特定本地技能）。如果你需要直接接入 `https://mcp.gamegeeker.com/mcp` 的国产桌面 AI 客户端，推荐优先使用上方的 **WorkBuddy（沃克巴迪）** 或 **Cherry Studio**。

---

## 工具协议参考

本 MCP 服务仅暴露一个只读、幂等工具：**`get_game_price`**。

### `get_game_price`

按 Steam AppID 实时查询 PC 游戏价格：返回游戏横版封面图 `cover_image`、所选市场货币下的 **Steam 官方价** 以及最多 **5 家 GameGeeker 授权合作商店报价**，每条报价均附带主站签名的购买跳转链接，并自动遵循调用方所在地区的商店可售规则。

#### 入参说明

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :---: | :--- | :--- |
| `appid` | `integer`（`>= 1`） | **是** | — | Steam 数字 AppID（例如 `1091500` 对应《赛博朋克 2077》，`292030` 对应《巫师 3：狂猎》）。 |
| `country` | `string` | 否 | 调用方所在地区 | 2 位 ISO 购物国家代码。支持 10 大定价市场（`US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA`）及挂靠地区（如 `IT -> DE`、`SG -> US`）。 |
| `lang` | `"en" \| "zh"` | 否 | `"en"` | 返回的游戏名称 `name` 与详情页链接 `detail_url` 的语言。 |

#### 真实线上返回样例（`appid: 1091500`, `country: "US"`, `lang: "zh"`）

以下内容实测拉取自 `https://mcp.gamegeeker.com/mcp`（`content[0].text` 直接返回与 `structuredContent` 完全一致的完整格式化 JSON，确保仅读取 `content[]` 的客户端与读取 `structuredContent` 的客户端均可拿到 `cover_image`、全部商店报价与主站签名购买链接；价格、更新时间及 `exp`/`sig` 均按每次请求实时生成）：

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

---

## 示例提问词

接入完成后，可以直接这样问 AI：

- 「帮我查一下《赛博朋克 2077》（AppID `1091500`）在美区现在的 Steam 价和授权商店最低价，展示封面图并给出购买链接。」
- 「对比一下《艾尔登法环》（`1245620`）在国区（CN）、美区（US）和日区（JP）哪个最划算？」
- 「《博德之门 3》（`1086940`）现在在打折吗？Steam 和第三方授权店分别多少钱？」
- *"Check the cheapest PC price for Cyberpunk 2077 (Steam AppID 1091500) in the US and compare it with Steam."*

---

## CLI 参数与本地测试

```bash
# 查看帮助与版本号
npx -y steam-low-price-mcp --help
npx -y steam-low-price-mcp --version

# 如需指定上游端点（默认为 https://mcp.gamegeeker.com/mcp）
STEAM_LOW_PRICE_MCP_URL="https://mcp.gamegeeker.com/mcp" npx -y steam-low-price-mcp

# 运行本地 Mock 单测与线上端到端测试
npm test
```

---

## 合规与隐私

- **数据来源**：[GameGeeker](https://gamegeeker.com)
- **隐私政策**：[https://gamegeeker.com/privacy](https://gamegeeker.com/privacy)
- **服务条款**：[https://gamegeeker.com/terms](https://gamegeeker.com/terms)
- **开源协议**：[MIT](./LICENSE)
