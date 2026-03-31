# Heroku MCP Server

Heroku cloud application platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-heroku
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "heroku": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-heroku"],
      "env": {
        "HEROKU_API_KEY": "${HEROKU_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Heroku API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_apps` | List all apps |
| `get_app` | Get app details |
| `create_app` | Create a new app |
| `delete_app` | Delete an app |
| `list_dynos` | List dynos |
| `restart_dyno` | Restart a dyno |
| `list_addons` | List add-ons |

## 💡 Example Usage

> "List all my Heroku apps"

> "Restart the web dyno for my-app"

> "Show me installed add-ons"

## 📖 Resources

- [Official MCP Heroku Server](https://github.com/modelcontextprotocol/servers/tree/main/src/heroku)
- [Heroku API](https://devcenter.heroku.com/articles/platform-api-reference)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Heroku API key)
