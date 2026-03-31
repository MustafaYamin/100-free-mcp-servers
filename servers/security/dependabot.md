# Dependabot MCP Server

GitHub Dependabot automated dependency updates.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-dependabot
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "dependabot": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-dependabot"],
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, GitHub token with repo access

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_alerts` | List dependency alerts |
| `get_alert` | Get alert details |
| `dismiss_alert` | Dismiss an alert |
| `create_pr` | Create update PR |
| `list_prs` | List Dependabot PRs |

## 💡 Example Usage

> "List all security alerts in my-repo"

> "Show details for alert #123"

> "Create a PR to update lodash"

## 📖 Resources

- [Official MCP Dependabot Server](https://github.com/modelcontextprotocol/servers/tree/main/src/dependabot)
- [Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (GitHub token)
