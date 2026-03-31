# Postman MCP Server

Postman API integration for API testing, collections, and environments.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-postman
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "postman": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postman"],
      "env": {
        "POSTMAN_API_KEY": "${POSTMAN_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Postman API Key

### Getting Postman API Key

1. Go to **Settings** → **API Keys** in Postman
2. Click **Generate API Key**
3. Copy and save the key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_collections` | List all collections |
| `get_collection` | Get collection details |
| `create_collection` | Create a new collection |
| `get_request` | Get request details |
| `send_request` | Send an API request |
| `list_environments` | List environments |
| `get_environment` | Get environment details |
| `create_environment` | Create environment |
| `update_environment` | Update environment |

## 💡 Example Usage

### Collections
> "List all my Postman collections"

> "Create a new collection called 'API Tests'"

### Send requests
> "Send a GET request to https://api.example.com/users"

> "POST to /login with email and password"

### Environments
> "Show me all environments"

> "Create a staging environment with base URL"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `POSTMAN_API_KEY` | ✅ | Postman API Key |

## ⚠️ Troubleshooting

### "Invalid API Key"
- Verify key is correct
- Ensure key hasn't been revoked

### "Collection not found"
- Check collection ID
- Verify you have access to the collection

## 📖 Resources

- [Official MCP Postman Server](https://github.com/modelcontextprotocol/servers/tree/main/src/postman)
- [Postman API Docs](https://www.postman.com/postman/workspace/postman-public-workspace/documentation/12959542-c8142d51-e97c-46b6-bd77-510d61a4a0b5)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** Yes (Postman API Key)
