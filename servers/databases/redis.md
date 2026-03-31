# Redis MCP Server

Redis in-memory data store operations.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-redis
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "redis": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-redis"],
      "env": {
        "REDIS_URL": "redis://localhost:6379"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Redis connection URL

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get` | Get value by key |
| `set` | Set key-value pair |
| `del` | Delete key |
| `keys` | List keys by pattern |
| `ttl` | Get key expiration |
| `expire` | Set key expiration |
| `incr` | Increment value |
| `decr` | Decrement value |
| `hget` | Get hash field |
| `hset` | Set hash field |
| `lpush` | Push to list |
| `rpop` | Pop from list |
| `sadd` | Add to set |
| `smembers` | Get set members |

## 💡 Example Usage

> "Set 'username' to 'john_doe'"

> "Get the value of 'session:abc123'"

> "Increment the 'page_views' counter"

## 📖 Resources

- [Official MCP Redis Server](https://github.com/modelcontextprotocol/servers/tree/main/src/redis)
- [Redis Documentation](https://redis.io/docs/)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (Redis URL)
