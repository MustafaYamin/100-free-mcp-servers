# Looker MCP Server

Looker data platform and analytics integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-looker
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "looker": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-looker"],
      "env": {
        "LOOKER_BASE_URL": "https://your-instance.looker.com",
        "LOOKER_CLIENT_ID": "${LOOKER_CLIENT_ID}",
        "LOOKER_CLIENT_SECRET": "${LOOKER_CLIENT_SECRET}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Looker API credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_dashboards` | List dashboards |
| `get_dashboard` | Get dashboard details |
| `run_query` | Run a query |
| `list_looks` | List saved Looks |
| `get_look` | Get a Look |
| `run_look` | Run a saved Look |

## 💡 Example Usage

> "List all dashboards"

> "Run the 'Monthly Sales' Look"

> "Get dashboard elements"

## 📖 Resources

- [Official MCP Looker Server](https://github.com/modelcontextprotocol/servers/tree/main/src/looker)
- [Looker API](https://docs.looker.com/reference/api-and-integration/api-3-overview)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Looker credentials)
