# Snyk MCP Server

Snyk security vulnerability scanning for code and dependencies.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-snyk
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "snyk": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-snyk"],
      "env": {
        "SNYK_TOKEN": "${SNYK_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Snyk API token

### Getting Snyk Token

1. Go to [Snyk Settings](https://app.snyk.io/account)
2. Copy your API token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_projects` | List projects |
| `get_project` | Get project details |
| `get_issues` | List vulnerabilities |
| `get_dependencies` | List dependencies |
| `run_test` | Run a security test |
| `get_licenses` | List license issues |

## 💡 Example Usage

> "List all my projects"

> "Show vulnerabilities in my-app"

> "Run a security test on package.json"

## 📖 Resources

- [Official MCP Snyk Server](https://github.com/modelcontextprotocol/servers/tree/main/src/snyk)
- [Snyk API](https://docs.snyk.io/snyk-api/)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (Snyk token)
