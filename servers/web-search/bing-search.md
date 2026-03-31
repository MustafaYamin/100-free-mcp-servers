# Bing Search MCP Server

Microsoft Bing Search API integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-bing-search
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "bing-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-bing-search"],
      "env": {
        "BING_API_KEY": "${BING_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Bing API Key

### Getting Bing API Key

1. Go to [Azure Portal](https://portal.azure.com/)
2. Create a Bing Search resource
3. Copy the API key from Keys endpoint

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Perform Bing web search |
| `news_search` | Search news articles |
| `image_search` | Search images |
| `video_search` | Search videos |

## 💡 Example Usage

> "Search for 'latest AI developments'"

> "Find news about tech layoffs"

## 📖 Resources

- [Official MCP Bing Search Server](https://github.com/modelcontextprotocol/servers/tree/main/src/bing-search)
- [Bing Search API](https://www.microsoft.com/en-us/bing/apis/bing-web-search-api)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** Yes (Bing API Key)
