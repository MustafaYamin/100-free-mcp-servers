# Snowflake MCP Server

Snowflake cloud data warehouse operations.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-snowflake
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "snowflake": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-snowflake"],
      "env": {
        "SNOWFLAKE_ACCOUNT": "your-account",
        "SNOWFLAKE_USER": "your-user",
        "SNOWFLAKE_PASSWORD": "${SNOWFLAKE_PASSWORD}",
        "SNOWFLAKE_DATABASE": "your-db",
        "SNOWFLAKE_WAREHOUSE": "your-warehouse"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Snowflake credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute SELECT queries |
| `execute` | Execute DDL/DML |
| `list_tables` | List tables |
| `describe_table` | Show table schema |
| `list_databases` | List databases |
| `list_warehouses` | List warehouses |

## 💡 Example Usage

> "Query sales data from last quarter"

> "List all tables in the PUBLIC schema"

## 📖 Resources

- [Official MCP Snowflake Server](https://github.com/modelcontextprotocol/servers/tree/main/src/snowflake)
- [Snowflake Documentation](https://docs.snowflake.com/)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (Snowflake credentials)
