# Google Analytics MCP Server

Google Analytics 4 (GA4) web analytics integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-ga4
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "ga4": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-ga4"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "${GOOGLE_CLOUD_PROJECT}",
        "GOOGLE_APPLICATION_CREDENTIALS": "${GOOGLE_APPLICATION_CREDENTIALS}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Google Cloud credentials with GA4 access

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_accounts` | List GA4 accounts |
| `list_properties` | List properties |
| `get_report` | Get analytics report |
| `get_realtime` | Get realtime data |
| `list_dimensions` | List available dimensions |
| `list_metrics` | List available metrics |

## 💡 Example Usage

> "List all my GA4 properties"

> "Get page views for last 7 days"

> "Show me realtime active users"

## 📖 Resources

- [Official MCP GA4 Server](https://github.com/modelcontextprotocol/servers/tree/main/src/ga4)
- [Google Analytics API](https://developers.google.com/analytics/devguides/reporting/data/v1)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Google credentials)
