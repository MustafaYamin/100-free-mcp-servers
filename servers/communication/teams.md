# Microsoft Teams MCP Server

Microsoft Teams integration for messaging and meetings.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-teams
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "teams": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-teams"],
      "env": {
        "TEAMS_WEBHOOK_URL": "${TEAMS_WEBHOOK_URL}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Teams webhook URL or OAuth

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `send_message` | Send message to channel |
| `list_channels` | List team channels |
| `list_teams` | List teams |
| `schedule_meeting` | Schedule a meeting |

## 💡 Example Usage

> "Send 'Meeting in 5 min' to General channel"

> "List all teams I'm a member of"

## 📖 Resources

- [Official MCP Teams Server](https://github.com/modelcontextprotocol/servers/tree/main/src/teams)
- [Teams Incoming Webhook](https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Teams webhook)
