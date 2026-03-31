# Metabase MCP Server

Metabase open-source business intelligence platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-metabase
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "metabase": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-metabase"],
      "env": {
        "METABASE_URL": "https://metabase.yourcompany.com",
        "METABASE_API_KEY": "${METABASE_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Metabase API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_databases` | List connected databases |
| `list_tables` | List tables in database |
| `run_query` | Run a native query |
| `get_question` | Get saved question |
| `list_questions` | List questions |
| `run_question` | Run a saved question |

## 💡 Example Usage

> "List all connected databases"

> "Run question 'Monthly Revenue'"

> "Execute SQL: SELECT * FROM users LIMIT 10"

## 📖 Resources

- [Official MCP Metabase Server](https://github.com/modelcontextprotocol/servers/tree/main/src/metabase)
- [Metabase API](https://www.metabase.com/docs/latest/api/)

---

**Category:** Data & Analytics  
**Status:** ✅ Active  
**Requires Auth:** Yes (Metabase credentials)
