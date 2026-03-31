# Reddit MCP Server

Reddit API for subreddits, posts, and comments.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-reddit
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "reddit": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-reddit"],
      "env": {
        "REDDIT_CLIENT_ID": "${REDDIT_CLIENT_ID}",
        "REDDIT_CLIENT_SECRET": "${REDDIT_CLIENT_SECRET}",
        "REDDIT_USERNAME": "${REDDIT_USERNAME}",
        "REDDIT_PASSWORD": "${REDDIT_PASSWORD}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Reddit API credentials

### Getting Reddit API Credentials

1. Go to [Reddit Apps](https://www.reddit.com/prefs/apps)
2. Click "create another app..."
3. Fill in name, select "script"
4. Copy client ID and secret

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `hot` | Get hot posts |
| `new` | Get new posts |
| `top` | Get top posts |
| `get_post` | Get post details |
| `get_comments` | Get post comments |
| `search` | Search Reddit |
| `subreddit` | Get subreddit info |

## 💡 Example Usage

> "Show me hot posts from r/technology"

> "Search for 'machine learning' posts"

> "Get comments on the top post today"

## 📖 Resources

- [Official MCP Reddit Server](https://github.com/modelcontextprotocol/servers/tree/main/src/reddit)
- [Reddit API](https://www.reddit.com/dev/api/)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** Yes (Reddit API credentials)
