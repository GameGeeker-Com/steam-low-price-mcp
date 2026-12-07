# Steam Low Price MCP

[English](./README.md) | 简体中文

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![MCP 传输: Streamable HTTP & stdio](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%7C%20stdio-green.svg)](https://mcp.gamegeeker.com/mcp)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18-brightgreen.svg)](https://nodejs.org/)

实时 **Steam 与 PC 游戏全网比价 MCP 服务**，由 [GameGeeker](https://gamegeeker.com) 提供数据支持。

只需传入 Steam AppID，即可让你的 AI 助手实时查询 **Steam 官方价格** + **11 家授权合作商店**（GAMIVO、Eneba、Kinguin、CDKeys、Green Man Gaming、Humble Bundle、Fanatical、GOG 等）在 **10 大核心定价市场**（`US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA` 及挂靠地区如 `IT -> DE`、`SG -> US`）的实时最低价、折扣力度与官方购买跳转链接。

- **免费免登录、零配置**：无需注册账号，无需申请任何密钥，开箱即用。
- **远程直连零安装（推荐）**：直接填入 Streamable HTTP 端点 `https://mcp.gamegeeker.com/mcp` 即可接入。
- **零依赖本地薄壳**：内置纯 Node.js（`>= 18`）编写的极薄 `stdio <-> Streamable HTTP` 转发客户端（`npx -y steam-low-price-mcp`），兼容仅支持本地 stdio 的桌面客户端。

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

### ChatGPT

1. 打开 **Settings → Apps & Connectors → Advanced settings**，开启 **Developer Mode（开发者模式）**。
2. 进入 **Connectors → Create**（创建自定义连接器）。
3. 填写以下信息：
   - **Name**：`Steam Low Price`
   - **MCP Server URL**：`https://mcp.gamegeeker.com/mcp`
   - **Authentication**：选择 **No Auth**（无需认证）
4. 保存后，在新对话中勾选启用即可直接提问比价。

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

---

## 工具协议参考

本 MCP 服务仅暴露一个只读、幂等工具：**`get_game_price`**。

### `get_game_price`

按 Steam AppID 实时查询 PC 游戏价格：返回所选市场货币下的 **Steam 官方价** 以及最多 **5 家 GameGeeker 授权合作商店报价**，每条报价均附带主站签名的购买跳转链接，并自动遵循调用方所在地区的商店可售规则。

#### 入参说明

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
| :--- | :--- | :---: | :--- | :--- |
| `appid` | `integer`（`>= 1`） | **是** | — | Steam 数字 AppID（例如 `1091500` 对应《赛博朋克 2077》，`292030` 对应《巫师 3：狂猎》）。 |
| `country` | `string` | 否 | 调用方所在地区 | 2 位 ISO 购物国家代码。支持 10 大定价市场（`US`、`CN`、`HK`、`JP`、`DE`、`FR`、`GB`、`PL`、`NO`、`CA`）及挂靠地区（如 `IT -> DE`、`SG -> US`）。 |
| `lang` | `"en" \| "zh"` | 否 | `"en"` | 返回的游戏名称 `name` 与详情页链接 `detail_url` 的语言。 |

#### 真实线上返回样例（`appid: 1091500`, `country: "US"`, `lang: "zh"`）

以下内容实测拉取自 `https://mcp.gamegeeker.com/mcp`（价格、更新时间以及出站链接中的时效签名参数 `exp`/`sig` 均按每次请求实时生成）：

```json
{
  "content": [
    {
      "type": "text",
      "text": "赛博朋克 2077 (US): best $15.50 (-77%) at Kinguin, Steam $17.99; 5 partner offer(s). Details: https://gamegeeker.com/zh/games/cyberpunk-2077-1091500?market=US&utm_source=gg_mcp"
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
    "is_free": false,
    "best_price": {
      "current": 15.5,
      "original": 67.39,
      "discount_pct": 77,
      "formatted": "$15.50",
      "store": "Kinguin",
      "platform": "Steam",
      "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=19790&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=pCsgDJKpuIrThFDFnXjb7X7m8cfoQDHTWDoUBPOMksU"
    },
    "steam_price": {
      "current": 17.99,
      "original": 59.99,
      "discount_pct": 70,
      "formatted": "$17.99",
      "is_on_sale": true,
      "url": "https://gamegeeker.com/api/store/outbound?vendor=steam&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=7MoLnT2JguoIKF1glfIcK3Vm3ifxWHcFBBassrzcT-I"
    },
    "offers": [
      {
        "store": "Kinguin",
        "current": 15.5,
        "original": 67.39,
        "discount_pct": 77,
        "formatted": "$15.50",
        "platform": "Steam",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=19790&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=pCsgDJKpuIrThFDFnXjb7X7m8cfoQDHTWDoUBPOMksU"
      },
      {
        "store": "GAMIVO",
        "current": 15.83,
        "original": 59.99,
        "discount_pct": 74,
        "formatted": "$15.83",
        "platform": "Steam",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=123712&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=DTdEe-klqFI9sbbWzcT1VVIs19T23Tvyp3PmECxwhvQ"
      },
      {
        "store": "Eneba",
        "current": 24.02,
        "original": 59.99,
        "discount_pct": 60,
        "formatted": "$24.02",
        "platform": "GOG",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=189891&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=jwWN5EXitaVc0ZIm6Z5p4MTL7lXepvv2ZrmoBoANaLE"
      },
      {
        "store": "GOG",
        "current": 55.49,
        "original": 59.99,
        "discount_pct": 8,
        "formatted": "$55.49",
        "platform": "DRM-Free",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=110330&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=GMZJIhol23EwwSE8JgCHZlq4Yn-8Ju7RFQOOlI5Y1BI"
      },
      {
        "store": "Humble Bundle",
        "current": 59.99,
        "original": 59.99,
        "discount_pct": 0,
        "formatted": "$59.99",
        "platform": "GOG",
        "url": "https://gamegeeker.com/api/affiliate/outbound?linkId=304&appid=1091500&country=US&locale=zh&source=gg_mcp&placement=mcp_offer&exp=1796715605&sig=mPjoKZRyt_5-XNHl2Ie5av_HRCdbQFNaUqWaxzR5WyI"
      }
    ]
  }
}
```

---

## 示例提问词

接入完成后，可以直接这样问 AI：

- 「帮我查一下《赛博朋克 2077》（AppID `1091500`）在美区现在的 Steam 价和授权商店最低价，给我购买链接。」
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
