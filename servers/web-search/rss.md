# RSS Feed MCP Server

RSS and Atom feed reader for staying updated with websites.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-rss
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "rss": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-rss"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `subscribe` | Subscribe to a feed |
| `list_feeds` | List subscribed feeds |
| `get_entries` | Get feed entries |
| `refresh` | Refresh feed entries |
| `unsubscribe` | Unsubscribe from feed |

## 💡 Example Usage

> "Subscribe to https://techcrunch.com/feed/"

> "Show me the latest entries from my feeds"

> "Get recent posts from Hacker News feed"

## 📖 Resources

- [Official MCP RSS Server](https://github.com/modelcontextprotocol/servers/tree/main/src/rss)
- [RSS Specification](https://www.rssboard.org/rss-specification)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** No
