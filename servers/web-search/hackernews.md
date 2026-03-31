# Hacker News MCP Server

Hacker News API for stories, comments, and user data.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-hackernews
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "hackernews": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-hackernews"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `top_stories` | Get top stories |
| `new_stories` | Get new stories |
| `best_stories` | Get best stories |
| `get_story` | Get story details |
| `get_comments` | Get story comments |
| `get_user` | Get user profile |

## 💡 Example Usage

> "Show me the top 10 stories on Hacker News"

> "Get details about story ID 12345"

> "Show me the comments on the latest AI post"

## 📖 Resources

- [Official MCP Hacker News Server](https://github.com/modelcontextprotocol/servers/tree/main/src/hackernews)
- [Hacker News API](https://github.com/HackerNews/API)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** No
