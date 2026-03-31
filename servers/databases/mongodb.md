# MongoDB MCP Server

MongoDB NoSQL database operations and aggregations.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-mongodb
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "mongodb": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-mongodb"],
      "env": {
        "MONGODB_URI": "mongodb://localhost:27017/mydb"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, MongoDB connection URI

### Connection String Format

```
mongodb://[username:password@]host[:port]/database[?options]
```

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `find` | Query documents |
| `insert` | Insert documents |
| `update` | Update documents |
| `delete` | Delete documents |
| `aggregate` | Run aggregation pipeline |
| `list_collections` | List all collections |
| `get_collection_info` | Get collection details |

## 💡 Example Usage

> "Find all users with age > 25"

> "Insert a new product document"

> "Run aggregation to get total sales per category"

## 📖 Resources

- [Official MCP MongoDB Server](https://github.com/modelcontextprotocol/servers/tree/main/src/mongodb)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (MongoDB URI)
