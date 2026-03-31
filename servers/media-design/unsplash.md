# Unsplash MCP Server

Unsplash free high-quality stock photos API.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-unsplash
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "unsplash": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-unsplash"],
      "env": {
        "UNSPLASH_ACCESS_KEY": "${UNSPLASH_ACCESS_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Unsplash API key

### Getting Unsplash API Key

1. Go to [Unsplash Developers](https://unsplash.com/developers)
2. Register as a developer
3. Create a new application
4. Copy the Access Key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search photos |
| `get_photo` | Get photo details |
| `get_random` | Get random photo |
| `list_collections` | List collections |
| `get_user` | Get user profile |

## 💡 Example Usage

> "Search for 'nature' photos"

> "Get a random photo for my background"

> "Show me photos by user 'johndoe'"

## 📖 Resources

- [Official MCP Unsplash Server](https://github.com/modelcontextprotocol/servers/tree/main/src/unsplash)
- [Unsplash API](https://unsplash.com/documentation)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Unsplash API key)
