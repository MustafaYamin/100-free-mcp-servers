# YouTube MCP Server

YouTube video platform API integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-youtube
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "youtube": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-youtube"],
      "env": {
        "YOUTUBE_API_KEY": "${YOUTUBE_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, YouTube Data API key

### Getting YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Enable YouTube Data API v3
3. Create credentials → API Key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search videos |
| `get_video` | Get video details |
| `get_channel` | Get channel info |
| `list_videos` | List videos by channel |
| `get_comments` | Get video comments |
| `get_playlist` | Get playlist details |

## 💡 Example Usage

> "Search for 'Python tutorial' videos"

> "Get details for video ID abc123"

> "List videos from my channel"

## 📖 Resources

- [Official MCP YouTube Server](https://github.com/modelcontextprotocol/servers/tree/main/src/youtube)
- [YouTube API](https://developers.google.com/youtube/v3)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (YouTube API key)
