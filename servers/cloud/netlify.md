# Netlify MCP Server

Netlify web hosting and serverless functions platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-netlify
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "netlify": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-netlify"],
      "env": {
        "NETLIFY_TOKEN": "${NETLIFY_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Netlify personal access token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_sites` | List all sites |
| `get_site` | Get site details |
| `create_site` | Create a new site |
| `delete_site` | Delete a site |
| `list_deploys` | List deployments |
| `create_deploy` | Create a deployment |
| `restore_deploy` | Restore a deploy |

## 💡 Example Usage

> "List all my Netlify sites"

> "Deploy the dist folder to my-site"

> "Show me recent deployments"

## 📖 Resources

- [Official MCP Netlify Server](https://github.com/modelcontextprotocol/servers/tree/main/src/netlify)
- [Netlify API](https://docs.netlify.com/api/get-started/)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Netlify token)
