# Tableau MCP Server

Tableau data visualization and business intelligence.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-tableau
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "tableau": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-tableau"],
      "env": {
        "TABLEAU_SERVER": "https://tableau.yourcompany.com",
        "TABLEAU_TOKEN": "${TABLEAU_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Tableau personal access token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_workbooks` | List workbooks |
| `list_views` | List views |
| `get_view_data` | Get view data |
| `get_view_image` | Get view as image |
| `list_datasources` | List data sources |

## 💡 Example Usage

> "List all workbooks"

> "Get the Sales Dashboard view data"

> "Download the revenue chart as image"

## 📖 Resources

- [Official MCP Tableau Server](https://github.com/modelcontextprotocol/servers/tree/main/src/tableau)
- [Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Tableau token)
