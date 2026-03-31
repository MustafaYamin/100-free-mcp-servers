# Wayback Machine MCP Server

Internet Archive Wayback Machine access for historical web pages.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-wayback
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "wayback": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-wayback"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search archived URLs |
| `get_snapshot` | Get archived page snapshot |
| `list_captures` | List all captures of a URL |

## 💡 Example Usage

> "Find archived versions of example.com"

> "Show me the 2010 version of google.com"

## 📖 Resources

- [Official MCP Wayback Server](https://github.com/modelcontextprotocol/servers/tree/main/src/wayback)
- [Wayback Machine](https://archive.org/web/)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** No
