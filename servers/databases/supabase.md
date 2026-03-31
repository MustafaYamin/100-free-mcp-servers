# Supabase MCP Server

Supabase backend-as-a-service integration (PostgreSQL + Realtime + Auth).

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-supabase
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-supabase"],
      "env": {
        "SUPABASE_URL": "https://your-project.supabase.co",
        "SUPABASE_KEY": "${SUPABASE_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Supabase URL and API key

### Getting Credentials

1. Go to your Supabase project **Settings** → **API**
2. Copy the **Project URL**
3. Copy the **anon public** or **service_role** key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute SQL queries |
| `insert` | Insert records |
| `update` | Update records |
| `delete` | Delete records |
| `list_tables` | List all tables |
| `get_schema` | Get table schema |

## 💡 Example Usage

> "List all tables in my Supabase project"

> "Query users where status is 'active'"

> "Insert a new record into the posts table"

## 📖 Resources

- [Official MCP Supabase Server](https://github.com/modelcontextprotocol/servers/tree/main/src/supabase)
- [Supabase Documentation](https://supabase.com/docs)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (Supabase credentials)
