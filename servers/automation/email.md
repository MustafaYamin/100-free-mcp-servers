# Email MCP Server

Email sending and receiving automation.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-email
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "email": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-email"],
      "env": {
        "SMTP_HOST": "smtp.gmail.com",
        "SMTP_PORT": "587",
        "SMTP_USER": "your@email.com",
        "SMTP_PASSWORD": "${SMTP_PASSWORD}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, SMTP credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `send_email` | Send an email |
| `list_emails` | List received emails |
| `get_email` | Get email details |
| `delete_email` | Delete an email |

## 💡 Example Usage

> "Send an email to team@example.com with subject 'Meeting'"

> "Show me unread emails"

## 📖 Resources

- [Official MCP Email Server](https://github.com/modelcontextprotocol/servers/tree/main/src/email)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** Yes (SMTP credentials)
