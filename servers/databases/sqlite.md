# SQLite MCP Server

Lightweight SQL database operations for local development.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-sqlite
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "sqlite": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sqlite"],
      "env": {
        "SQLITE_DB_PATH": "./database.db"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication. Just path to database file.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute SELECT queries |
| `execute` | Execute DDL/DML statements |
| `list_tables` | List all tables |
| `describe_table` | Show table schema |
| `create_database` | Create new database file |

## 💡 Example Usage

> "Create a users table with id, name, email"

> "Insert sample data into the users table"

> "Select all users ordered by name"

## 📖 Resources

- [Official MCP SQLite Server](https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite)
- [SQLite Documentation](https://www.sqlite.org/docs.html)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** No
