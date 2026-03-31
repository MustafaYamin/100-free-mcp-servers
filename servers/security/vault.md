# HashiCorp Vault MCP Server

HashiCorp Vault secrets management integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-vault
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "vault": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-vault"],
      "env": {
        "VAULT_ADDR": "https://vault.yourcompany.com:8200",
        "VAULT_TOKEN": "${VAULT_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Vault token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_secrets` | List secrets in path |
| `get_secret` | Get secret value |
| `create_secret` | Create a secret |
| `update_secret` | Update a secret |
| `delete_secret` | Delete a secret |
| `list_engines` | List secret engines |
| `get_lease` | Get lease info |
| `revoke_lease` | Revoke a lease |

## 💡 Example Usage

> "List secrets in secret/my-app"

> "Get the database password"

> "Create a new API key secret"

## 📖 Resources

- [Official MCP Vault Server](https://github.com/modelcontextprotocol/servers/tree/main/src/vault)
- [Vault Documentation](https://www.vaultproject.io/docs)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (Vault token)
