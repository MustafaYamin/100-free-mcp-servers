# Datadog MCP Server

Datadog monitoring and security platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-datadog
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "datadog": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-datadog"],
      "env": {
        "DATADOG_API_KEY": "${DATADOG_API_KEY}",
        "DATADOG_APP_KEY": "${DATADOG_APP_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Datadog API and App keys

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_dashboards` | List dashboards |
| `get_metric` | Get metric data |
| `query_metrics` | Query metrics |
| `list_monitors` | List monitors |
| `get_monitor` | Get monitor details |
| `list_logs` | Search logs |
| `list_traces` | Search traces |

## 💡 Example Usage

> "List all monitors"

> "Query CPU usage for last hour"

> "Search logs for 'error'"

## 📖 Resources

- [Official MCP Datadog Server](https://github.com/modelcontextprotocol/servers/tree/main/src/datadog)
- [Datadog API](https://docs.datadoghq.com/api/)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Datadog credentials)
