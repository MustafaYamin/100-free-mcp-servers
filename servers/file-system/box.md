# Box MCP Server

Box cloud content management integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-box
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "box": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-box"],
      "env": {
        "BOX_ACCESS_TOKEN": "${BOX_ACCESS_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Box access token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_files` | List files in folder |
| `get_file` | Get file contents |
| `upload_file` | Upload a file |
| `delete_file` | Delete a file |
| `create_folder` | Create a folder |
| `search` | Search for files |

## 💡 Example Usage

> "List files in my Box root folder"

> "Search for files named 'budget'"

## 📖 Resources

- [Official MCP Box Server](https://github.com/modelcontextprotocol/servers/tree/main/src/box)
- [Box API](https://developer.box.com/reference/)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (Box token)
