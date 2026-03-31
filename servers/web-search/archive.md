# Archive.org MCP Server

Internet Archive digital library access.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-archive
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "archive": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-archive"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search Internet Archive |
| `get_item` | Get archive item details |
| `list_files` | List files in an item |

## 💡 Example Usage

> "Search for old software manuals"

> "Find archived videos about space exploration"

## 📖 Resources

- [Official MCP Archive Server](https://github.com/modelcontextprotocol/servers/tree/main/src/archive)
- [Internet Archive](https://archive.org/)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** No
