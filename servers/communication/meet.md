# Google Meet MCP Server

Google Meet video conferencing integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-meet
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "meet": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-meet"],
      "env": {
        "GOOGLE_CREDENTIALS": "${GOOGLE_CREDENTIALS}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Google OAuth credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `create_meeting` | Create a meeting |
| `list_meetings` | List scheduled meetings |
| `get_meeting` | Get meeting details |

## 💡 Example Usage

> "Create a Google Meet for 3 PM today"

> "List my meetings for this week"

## 📖 Resources

- [Official MCP Meet Server](https://github.com/modelcontextprotocol/servers/tree/main/src/meet)
- [Google Calendar API](https://developers.google.com/calendar/api)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Google OAuth)
