# SendGrid MCP Server

SendGrid email delivery and marketing platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-sendgrid
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "sendgrid": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sendgrid"],
      "env": {
        "SENDGRID_API_KEY": "${SENDGRID_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, SendGrid API key

### Getting SendGrid API Key

1. Go to [SendGrid Settings](https://app.sendgrid.com/settings/api_keys)
2. Create API key with Full Access or Mail Send permissions

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `send_email` | Send an email |
| `send_template` | Send using template |
| `list_templates` | List email templates |
| `get_stats` | Get email statistics |

## 💡 Example Usage

> "Send email to user@example.com with subject 'Welcome!'"

> "Send the welcome template to new@user.com"

> "Show me last week's email stats"

## 📖 Resources

- [Official MCP SendGrid Server](https://github.com/modelcontextprotocol/servers/tree/main/src/sendgrid)
- [SendGrid Documentation](https://docs.sendgrid.com/)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (SendGrid API key)
