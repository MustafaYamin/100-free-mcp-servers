# MySQL MCP Server

MySQL database operations and management.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-mysql
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "mysql": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-mysql"],
      "env": {
        "MYSQL_HOST": "localhost",
        "MYSQL_PORT": "3306",
        "MYSQL_USER": "root",
        "MYSQL_PASSWORD": "${MYSQL_PASSWORD}",
        "MYSQL_DATABASE": "mydb"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, MySQL credentials

### Connection Options

| Variable | Required | Description |
|----------|----------|-------------|
| `MYSQL_HOST` | ✅ | MySQL server host |
| `MYSQL_PORT` | ✅ | MySQL port (default: 3306) |
| `MYSQL_USER` | ✅ | MySQL username |
| `MYSQL_PASSWORD` | ✅ | MySQL password |
| `MYSQL_DATABASE` | ✅ | Default database |

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute SELECT queries |
| `execute` | Execute INSERT, UPDATE, DELETE |
| `list_tables` | List all tables |
| `describe_table` | Show table schema |
| `list_databases` | List all databases |

## 💡 Example Usage

> "Show me all tables in the database"

> "Select all users created this month"

> "Insert a new record into the orders table"

## 📖 Resources

- [Official MCP MySQL Server](https://github.com/modelcontextprotocol/servers/tree/main/src/mysql)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (MySQL credentials)
