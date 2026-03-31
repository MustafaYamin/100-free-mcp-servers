# Prometheus MCP Server

Prometheus metrics collection and alerting system.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-prometheus
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "prometheus": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-prometheus"],
      "env": {
        "PROMETHEUS_URL": "http://localhost:9090"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication for local instances.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute PromQL query |
| `query_range` | Range query |
| `list_metrics` | List available metrics |
| `get_targets` | List scrape targets |
| `get_alerts` | List alerts |
| `get_rules` | List recording/alert rules |

## 💡 Example Usage

> "List all available metrics"

> "Query: rate(http_requests_total[5m])"

> "Show me current alerts"

## 📖 Resources

- [Official MCP Prometheus Server](https://github.com/modelcontextprotocol/servers/tree/main/src/prometheus)
- [Prometheus Documentation](https://prometheus.io/docs/)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** No
