# Okta MCP Server

Okta identity and access management platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-okta
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "okta": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-okta"],
      "env": {
        "OKTA_ORG_URL": "https://your-org.okta.com",
        "OKTA_API_TOKEN": "${OKTA_API_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Okta API token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_users` | List users |
| `get_user` | Get user details |
| `create_user` | Create a user |
| `update_user` | Update user |
| `deactivate_user` | Deactivate user |
| `list_groups` | List groups |
| `list_apps` | List applications |

## 💡 Example Usage

> "List all users in my org"

> "Get details for john@example.com"

> "List all configured applications"

## 📖 Resources

- [Official MCP Okta Server](https://github.com/modelcontextprotocol/servers/tree/main/src/okta)
- [Okta API](https://developer.okta.com/docs/reference/)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (Okta API token)
