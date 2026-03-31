# Auth0 MCP Server

Auth0 authentication and authorization platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-auth0
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "auth0": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-auth0"],
      "env": {
        "AUTH0_DOMAIN": "${AUTH0_DOMAIN}",
        "AUTH0_CLIENT_ID": "${AUTH0_CLIENT_ID}",
        "AUTH0_CLIENT_SECRET": "${AUTH0_CLIENT_SECRET}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Auth0 application credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_users` | List users |
| `get_user` | Get user details |
| `create_user` | Create a user |
| `update_user` | Update user |
| `delete_user` | Delete a user |
| `list_clients` | List applications |
| `list_logs` | Get auth logs |

## 💡 Example Usage

> "List all users"

> "Get details for user_123"

> "Show recent login logs"

## 📖 Resources

- [Official MCP Auth0 Server](https://github.com/modelcontextprotocol/servers/tree/main/src/auth0)
- [Auth0 Management API](https://auth0.com/docs/api/management/v2)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (Auth0 credentials)
