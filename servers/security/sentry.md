# Sentry MCP Server

Sentry error tracking and application monitoring.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-sentry
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "sentry": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sentry"],
      "env": {
        "SENTRY_API_KEY": "${SENTRY_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Sentry API key

### Getting Sentry API Key

1. Go to [Sentry Settings](https://sentry.io/settings/)
2. Navigate to API Keys
3. Create a new token with required scopes

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_projects` | List projects |
| `list_issues` | List issues/errors |
| `get_issue` | Get issue details |
| `get_event` | Get event details |
| `list_releases` | List releases |
| `get_stats` | Get error statistics |

## 💡 Example Usage

> "List all my projects"

> "Show recent errors in my-app"

> "Get details for issue ABC-123"

## 📖 Resources

- [Official MCP Sentry Server](https://github.com/modelcontextprotocol/servers/tree/main/src/sentry)
- [Sentry API](https://docs.sentry.io/api/)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (Sentry API key)
