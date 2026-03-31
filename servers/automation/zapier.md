# Zapier MCP Server

Zapier workflow automation platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-zapier
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "zapier": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-zapier"],
      "env": {
        "ZAPIER_API_KEY": "${ZAPIER_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Zapier API key

### Getting Zapier API Key

1. Go to [Zapier App](https://zapier.com/app/developer-platform)
2. Create an API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_zaps` | List all zaps |
| `trigger_zap` | Trigger a zap |
| `get_zap_history` | Get zap execution history |

## 💡 Example Usage

> "List all my active zaps"

> "Trigger the 'New Lead' zap"

## 📖 Resources

- [Official MCP Zapier Server](https://github.com/modelcontextprotocol/servers/tree/main/src/zapier)
- [Zapier API](https://zapier.com/developer/platform/)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** Yes (Zapier API key)
