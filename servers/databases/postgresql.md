# PostgreSQL MCP Server

PostgreSQL database queries and management operations.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-postgres
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "DATABASE_URL": "postgresql://user:password@localhost:5432/database"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "DATABASE_URL": "postgresql://user:password@localhost:5432/database"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, via PostgreSQL connection string

### Connection String Format

```
postgresql://[user][:password]@[host][:port]/[database][?params]
```

### Examples

```bash
# Local development
postgresql://postgres:password@localhost:5432/mydb

# With SSL
postgresql://user:pass@db.example.com:5432/prod?ssl=true

# With schema
postgresql://user:pass@localhost:5432/mydb?schema=public

# Connection pool settings
postgresql://user:pass@localhost:5432/mydb?max=10&idleTimeoutMillis=30000
```

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute a SELECT query |
| `execute` | Execute INSERT, UPDATE, DELETE, or DDL statements |
| `list_tables` | List all tables in the database |
| `describe_table` | Show table schema and columns |
| `list_databases` | List all databases (requires superuser) |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `postgres://` | Access database tables via URI |

## 💡 Example Usage

### List tables
> "Show me all tables in the database"

### Describe a table
> "What are the columns in the 'users' table?"

### Query data
> "Select all users created in the last 30 days"

> "Show me the top 10 products by sales"

### Insert data
> "Insert a new user with name 'John' and email 'john@example.com'"

### Update data
> "Update the status to 'active' for all users who verified their email"

### Delete data
> "Delete all sessions older than 7 days"

### Complex queries
> "Join orders with customers and show total spent per customer"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |

## ⚠️ Troubleshooting

### "Connection refused" error
- Ensure PostgreSQL is running: `sudo systemctl status postgresql`
- Check the host and port in your connection string
- Verify PostgreSQL is listening on the specified interface

### "Authentication failed" error
- Verify username and password are correct
- Check `pg_hba.conf` for authentication rules
- Ensure the user exists: `\du` in psql

### "Database does not exist" error
- Verify the database name is correct
- List databases: `\l` in psql
- Create if needed: `CREATE DATABASE mydb;`

### "Relation does not exist" error
- Check the table name and schema
- List tables: `\dt` in psql
- Verify you're connected to the correct database

### SSL/TLS errors
- Add `?ssl=true` to connection string for SSL
- Or `?sslmode=require` for strict SSL
- For local dev: `?sslmode=disable`

## 🔒 Security Best Practices

1. **Use environment variables** - Never commit connection strings to Git
2. **Create read-only users** for AI assistants when possible:
   ```sql
   CREATE USER mcp_readonly WITH PASSWORD 'secure_password';
   GRANT SELECT ON ALL TABLES IN SCHEMA public TO mcp_readonly;
   ```
3. **Use connection pooling** for production
4. **Enable SSL** for remote connections
5. **Restrict network access** with firewall rules

## 📖 Resources

- [Official MCP PostgreSQL Server](https://github.com/modelcontextprotocol/servers/tree/main/src/postgres)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Connection URI Format](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING)
- [pgAdmin - GUI for PostgreSQL](https://www.pgadmin.org/)

## 📝 Notes

- Queries are executed with the permissions of the connection user
- Consider using a dedicated MCP user with limited permissions
- Large result sets may be truncated
- Prepared statements are used to prevent SQL injection

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (Database credentials)
