# Zoom MCP Server

Zoom video conferencing and meeting management.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-zoom
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "zoom": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-zoom"],
      "env": {
        "ZOOM_CLIENT_ID": "${ZOOM_CLIENT_ID}",
        "ZOOM_CLIENT_SECRET": "${ZOOM_CLIENT_SECRET}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Zoom OAuth credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_meetings` | List scheduled meetings |
| `create_meeting` | Schedule a meeting |
| `get_meeting` | Get meeting details |
| `delete_meeting` | Delete a meeting |
| `list_users` | List account users |
| `get_recording` | Get meeting recording |

## 💡 Example Usage

> "Schedule a meeting for tomorrow at 2 PM"

> "List all my upcoming meetings"

> "Get the join link for meeting 123456"

## 📖 Resources

- [Official MCP Zoom Server](https://github.com/modelcontextprotocol/servers/tree/main/src/zoom)
- [Zoom API Documentation](https://marketplace.zoom.us/docs/api-reference/)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Zoom OAuth)
