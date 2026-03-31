# SonarQube MCP Server

SonarQube code quality and security analysis.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-sonarqube
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "sonarqube": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sonarqube"],
      "env": {
        "SONAR_HOST_URL": "https://sonar.yourcompany.com",
        "SONAR_TOKEN": "${SONAR_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, SonarQube token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_projects` | List projects |
| `get_project` | Get project details |
| `get_measures` | Get code measures |
| `get_issues` | List code issues |
| `get_hotspots` | List security hotspots |
| `get_quality_gates` | Get quality gates |

## 💡 Example Usage

> "List all analyzed projects"

> "Show code quality issues in my-app"

> "Get security hotspots"

## 📖 Resources

- [Official MCP SonarQube Server](https://github.com/modelcontextprotocol/servers/tree/main/src/sonarqube)
- [SonarQube API](https://sonarqube.org/web_api)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (SonarQube token)
