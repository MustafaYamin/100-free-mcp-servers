# n8n MCP Server

Node-based workflow automation platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-n8n
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "n8n": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-n8n"],
      "env": {
        "N8N_API_KEY": "${N8N_API_KEY}",
        "N8N_BASE_URL": "https://n8n.yourdomain.com"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, n8n API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_workflows` | List workflows |
| `trigger_workflow` | Trigger workflow |
| `get_workflow_execution` | Get execution details |

## 💡 Example Usage

> "List all workflows"

> "Trigger the 'Send Newsletter' workflow"

## 📖 Resources

- [Official MCP n8n Server](https://github.com/modelcontextprotocol/servers/tree/main/src/n8n)
- [n8n Documentation](https://docs.n8n.io/)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** Yes (n8n API key)
