# Giphy MCP Server

Giphy GIF search and sharing platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-giphy
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "giphy": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-giphy"],
      "env": {
        "GIPHY_API_KEY": "${GIPHY_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Giphy API key

### Getting Giphy API Key

1. Go to [Giphy Developers](https://developers.giphy.com/)
2. Create an account
3. Create a new app
4. Copy the API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search GIFs |
| `get_gif` | Get GIF by ID |
| `random` | Get random GIF |
| `trending` | Get trending GIFs |
| `translate` | Translate text to GIF |

## 💡 Example Usage

> "Search for 'happy dance' GIFs"

> "Get a random reaction GIF"

> "Show me trending GIFs"

## 📖 Resources

- [Official MCP Giphy Server](https://github.com/modelcontextprotocol/servers/tree/main/src/giphy)
- [Giphy API](https://developers.giphy.com/docs/api/)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Giphy API key)
