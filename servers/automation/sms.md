# SMS MCP Server

SMS messaging automation via various providers.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-sms
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "sms": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sms"],
      "env": {
        "SMS_PROVIDER": "twilio",
        "TWILIO_ACCOUNT_SID": "${TWILIO_ACCOUNT_SID}",
        "TWILIO_AUTH_TOKEN": "${TWILIO_AUTH_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, SMS provider credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `send_sms` | Send SMS message |
| `list_messages` | List messages |
| `get_message` | Get message details |

## 💡 Example Usage

> "Send SMS to +1234567890: 'Your code is 123456'"

> "List recent messages"

## 📖 Resources

- [Official MCP SMS Server](https://github.com/modelcontextprotocol/servers/tree/main/src/sms)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** Yes (SMS provider credentials)
