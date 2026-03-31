# Pexels MCP Server

Pexels free stock photos and videos platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-pexels
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "pexels": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-pexels"],
      "env": {
        "PEXELS_API_KEY": "${PEXELS_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Pexels API key

### Getting Pexels API Key

1. Go to [Pexels API](https://www.pexels.com/api/)
2. Sign up and create an API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search_photos` | Search photos |
| `get_photo` | Get photo details |
| `search_videos` | Search videos |
| `get_video` | Get video details |
| `curated` | Get curated photos |
| `trending` | Get trending photos |

## 💡 Example Usage

> "Search for 'office' photos"

> "Show me trending images"

> "Search for 'technology' videos"

## 📖 Resources

- [Official MCP Pexels Server](https://github.com/modelcontextprotocol/servers/tree/main/src/pexels)
- [Pexels API](https://www.pexels.com/api/documentation/)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Pexels API key)
