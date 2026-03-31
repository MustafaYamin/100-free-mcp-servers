# WhatsApp MCP Server

WhatsApp Business API integration for messaging.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-whatsapp
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "whatsapp": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-whatsapp"],
      "env": {
        "WHATSAPP_PHONE_NUMBER": "${WHATSAPP_PHONE_NUMBER}",
        "WHATSAPP_TOKEN": "${WHATSAPP_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, WhatsApp Business API credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `send_message` | Send a message |
| `send_template` | Send template message |
| `get_messages` | Get recent messages |
| `list_contacts` | List contacts |

## 💡 Example Usage

> "Send 'Your order is ready!' to +1234567890"

> "Send the shipping confirmation template"

## 📖 Resources

- [Official MCP WhatsApp Server](https://github.com/modelcontextprotocol/servers/tree/main/src/whatsapp)
- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (WhatsApp credentials)
