# Cron MCP Server

Scheduled task management and automation.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-cron
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "cron": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-cron"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `create_job` | Create cron job |
| `list_jobs` | List all jobs |
| `delete_job` | Delete a job |
| `run_job` | Run job manually |

## 💡 Example Usage

> "Create a job to run every day at 9 AM"

> "List all scheduled jobs"

## 📖 Resources

- [Official MCP Cron Server](https://github.com/modelcontextprotocol/servers/tree/main/src/cron)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** No
