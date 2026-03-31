# Bitwarden MCP Server

Bitwarden open-source password manager integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-bitwarden
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "bitwarden": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-bitwarden"],
      "env": {
        "BITWARDEN_API_KEY": "${BITWARDEN_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Bitwarden API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_items` | List vault items |
| `get_item` | Get item details |
| `get_password` | Get password |
| `create_item` | Create new item |
| `update_item` | Update an item |
| `delete_item` | Delete an item |
| `list_folders` | List folders |

## 💡 Example Usage

> "List all my passwords"

> "Get the login for github.com"

> "Create a new secure password for my-app"

## 📖 Resources

- [Official MCP Bitwarden Server](https://github.com/modelcontextprotocol/servers/tree/main/src/bitwarden)
- [Bitwarden API](https://bitwarden.com/help/api/)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (Bitwarden API key)
