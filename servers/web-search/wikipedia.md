# Wikipedia MCP Server

Wikipedia API for article lookup and search.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-wikipedia
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "wikipedia": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-wikipedia"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search Wikipedia articles |
| `get_article` | Get full article content |
| `get_summary` | Get article summary |
| `get_random` | Get random article |

## 💡 Example Usage

> "Search for articles about 'Machine Learning'"

> "Get the full article on 'World War II'"

> "Give me a summary of 'Quantum Computing'"

## 📖 Resources

- [Official MCP Wikipedia Server](https://github.com/modelcontextprotocol/servers/tree/main/src/wikipedia)
- [Wikipedia API](https://www.mediawiki.org/wiki/API:Main_page)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** No
