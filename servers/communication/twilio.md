# Twilio MCP Server

Twilio communication API for SMS, voice, and video.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-twilio
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "twilio": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-twilio"],
      "env": {
        "TWILIO_ACCOUNT_SID": "${TWILIO_ACCOUNT_SID}",
        "TWILIO_AUTH_TOKEN": "${TWILIO_AUTH_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Twilio credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `send_sms` | Send SMS message |
| `make_call` | Make a phone call |
| `list_messages` | List messages |
| `list_calls` | List calls |
| `get_call` | Get call details |

## 💡 Example Usage

> "Send SMS to +1234567890: 'Appointment reminder'"

> "Make a call to +0987654321"

> "List recent messages"

## 📖 Resources

- [Official MCP Twilio Server](https://github.com/modelcontextprotocol/servers/tree/main/src/twilio)
- [Twilio Documentation](https://www.twilio.com/docs)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Twilio credentials)
