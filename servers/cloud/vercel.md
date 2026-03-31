# Vercel MCP Server

Vercel deployment and hosting platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-vercel
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "vercel": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-vercel"],
      "env": {
        "VERCEL_TOKEN": "${VERCEL_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Vercel token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_projects` | List all projects |
| `get_project` | Get project details |
| `create_project` | Create a project |
| `list_deployments` | List deployments |
| `get_deployment` | Get deployment details |
| `delete_deployment` | Delete a deployment |

## 💡 Example Usage

> "List all my Vercel projects"

> "Deploy the latest commit to production"

> "Show me recent deployments"

## 📖 Resources

- [Official MCP Vercel Server](https://github.com/modelcontextprotocol/servers/tree/main/src/vercel)
- [Vercel API](https://vercel.com/docs/rest-api)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Vercel token)
