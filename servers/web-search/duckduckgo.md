# DuckDuckGo MCP Server

Anonymous, privacy-focused web search.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-duckduckgo
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "duckduckgo": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-duckduckgo"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Perform DuckDuckGo search |
| `instant_answer` | Get instant answers |

## 💡 Example Usage

> "Search for 'privacy-focused browsers'"

> "What is the capital of France?"

## 📖 Resources

- [Official MCP DuckDuckGo Server](https://github.com/modelcontextprotocol/servers/tree/main/src/duckduckgo)
- [DuckDuckGo](https://duckduckgo.com/)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** No
