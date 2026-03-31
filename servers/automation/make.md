# Make (Integromat) MCP Server

Make visual automation platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-make
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "make": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-make"],
      "env": {
        "MAKE_API_KEY": "${MAKE_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Make API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_scenarios` | List scenarios |
| `trigger_scenario` | Trigger a scenario |
| `get_scenario_runs` | Get scenario run history |

## 💡 Example Usage

> "List all my scenarios"

> "Run the 'Process Orders' scenario"

## 📖 Resources

- [Official MCP Make Server](https://github.com/modelcontextprotocol/servers/tree/main/src/make)
- [Make API](https://www.make.com/en/api-documentation)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** Yes (Make API key)
