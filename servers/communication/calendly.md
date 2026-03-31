# Calendly MCP Server

Calendly meeting scheduling automation.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-calendly
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "calendly": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-calendly"],
      "env": {
        "CALENDLY_API_KEY": "${CALENDLY_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Calendly API key

### Getting Calendly API Key

1. Go to [Calendly Integrations](https://calendly.com/integrations)
2. Generate API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_event_types` | List event types |
| `list_scheduled_events` | List scheduled events |
| `get_event_details` | Get event details |
| `cancel_event` | Cancel an event |

## 💡 Example Usage

> "List all my event types"

> "Show me tomorrow's scheduled meetings"

> "Cancel the meeting with John"

## 📖 Resources

- [Official MCP Calendly Server](https://github.com/modelcontextprotocol/servers/tree/main/src/calendly)
- [Calendly API](https://developer.calendly.com/)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Calendly API key)
