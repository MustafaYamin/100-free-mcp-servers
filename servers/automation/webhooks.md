# Webhooks MCP Server

Webhook receiver and handler for event-driven automation.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-webhooks
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "webhooks": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-webhooks"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `create_webhook` | Create webhook endpoint |
| `list_webhooks` | List all webhooks |
| `delete_webhook` | Delete webhook |
| `get_events` | Get webhook events |

## 💡 Example Usage

> "Create a new webhook endpoint"

> "List recent webhook events"

## 📖 Resources

- [Official MCP Webhooks Server](https://github.com/modelcontextprotocol/servers/tree/main/src/webhooks)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** No
