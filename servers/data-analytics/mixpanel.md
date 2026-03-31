# Mixpanel MCP Server

Mixpanel product analytics platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-mixpanel
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "mixpanel": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-mixpanel"],
      "env": {
        "MIXPANEL_API_KEY": "${MIXPANEL_API_KEY}",
        "MIXPANEL_API_SECRET": "${MIXPANEL_API_SECRET}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Mixpanel API credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_events` | Get event data |
| `get_funnel` | Get funnel analysis |
| `get_retention` | Get retention data |
| `list_events` | List event names |
| `get_users` | Get user data |

## 💡 Example Usage

> "List all tracked events"

> "Show me the signup funnel conversion"

> "Get retention rate for last month"

## 📖 Resources

- [Official MCP Mixpanel Server](https://github.com/modelcontextprotocol/servers/tree/main/src/mixpanel)
- [Mixpanel API](https://developer.mixpanel.com/reference)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Mixpanel credentials)
