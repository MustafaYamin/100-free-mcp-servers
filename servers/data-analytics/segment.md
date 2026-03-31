# Segment MCP Server

Segment customer data infrastructure integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-segment
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "segment": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-segment"],
      "env": {
        "SEGMENT_API_KEY": "${SEGMENT_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Segment API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_sources` | List data sources |
| `list_destinations` | List destinations |
| `get_user` | Get user profile |
| `identify_user` | Identify a user |
| `track_event` | Track an event |

## 💡 Example Usage

> "List all my data sources"

> "Get user profile for user_123"

> "Track a purchase event"

## 📖 Resources

- [Official MCP Segment Server](https://github.com/modelcontextprotocol/servers/tree/main/src/segment)
- [Segment API](https://segment.com/docs/api/)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Segment API key)
