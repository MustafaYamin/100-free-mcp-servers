# Grafana MCP Server

Grafana monitoring and observability platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-grafana
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "grafana": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-grafana"],
      "env": {
        "GRAFANA_URL": "https://grafana.yourcompany.com",
        "GRAFANA_API_KEY": "${GRAFANA_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Grafana API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_dashboards` | List dashboards |
| `get_dashboard` | Get dashboard |
| `get_panel_data` | Get panel data |
| `list_datasources` | List data sources |
| `query_datasource` | Query a datasource |
| `list_alerts` | List alerts |

## 💡 Example Usage

> "List all dashboards"

> "Get the System Metrics dashboard"

> "Query CPU usage from last hour"

## 📖 Resources

- [Official MCP Grafana Server](https://github.com/modelcontextprotocol/servers/tree/main/src/grafana)
- [Grafana API](https://grafana.com/docs/grafana/latest/developers/http_api/)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Grafana API key)
