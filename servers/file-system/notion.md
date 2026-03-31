# Notion MCP Server

Notion workspace and database integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-notion
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "notion": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-notion"],
      "env": {
        "NOTION_TOKEN": "${NOTION_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Notion integration token

### Setup Steps

1. Go to [Notion Integrations](https://www.notion.so/my-integrations)
2. Create a new integration
3. Copy the internal integration token
4. Share pages/databases with your integration

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_pages` | List pages in workspace |
| `get_page` | Get page content |
| `create_page` | Create a new page |
| `update_page` | Update a page |
| `delete_page` | Delete a page |
| `query_database` | Query a database |
| `create_database_item` | Add item to database |

## 💡 Example Usage

> "List all pages in my workspace"

> "Query the Tasks database for incomplete items"

> "Create a new page in the Projects section"

## 📖 Resources

- [Official MCP Notion Server](https://github.com/modelcontextprotocol/servers/tree/main/src/notion)
- [Notion API](https://developers.notion.com/)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (Notion token)
