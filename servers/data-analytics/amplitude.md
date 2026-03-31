# Amplitude MCP Server

Amplitude digital analytics and optimization platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-amplitude
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "amplitude": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-amplitude"],
      "env": {
        "AMPLITUDE_API_KEY": "${AMPLITUDE_API_KEY}",
        "AMPLITUDE_SECRET_KEY": "${AMPLITUDE_SECRET_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Amplitude API credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_events` | Get event data |
| `get_chart` | Get chart data |
| `get_users` | Get user segments |
| `get_behavior` | Get behavior analysis |

## 💡 Example Usage

> "Get events from last week"

> "Show me the revenue chart data"

> "Get user segments by activity"

## 📖 Resources

- [Official MCP Amplitude Server](https://github.com/modelcontextprotocol/servers/tree/main/src/amplitude)
- [Amplitude API](https://developers.amplitude.com/docs/http-api-v2)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Amplitude credentials)
