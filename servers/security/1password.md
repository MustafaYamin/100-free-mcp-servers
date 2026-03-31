# 1Password MCP Server

1Password password manager integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-1password
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "1password": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-1password"],
      "env": {
        "OP_SERVICE_ACCOUNT_TOKEN": "${OP_SERVICE_ACCOUNT_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, 1Password service account token

### Getting 1Password Token

1. Go to [1Password Admin Console](https://my.1password.com/)
2. Navigate to Service Accounts
3. Create a new service account
4. Copy the token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_item` | Get vault item |
| `get_password` | Get password for item |
| `list_items` | List items in vault |
| `list_vaults` | List vaults |
| `create_item` | Create new item |
| `update_item` | Update an item |
| `delete_item` | Delete an item |

## 💡 Example Usage

> "List all vaults"

> "Get the password for my-email account"

> "Create a new login item for example.com"

## 📖 Resources

- [Official MCP 1Password Server](https://github.com/modelcontextprotocol/servers/tree/main/src/1password)
- [1Password Service Accounts](https://developer.1password.com/docs/service-accounts/)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (1Password token)
