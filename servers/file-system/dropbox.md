# Dropbox MCP Server

Dropbox cloud storage integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-dropbox
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "dropbox": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-dropbox"],
      "env": {
        "DROPBOX_ACCESS_TOKEN": "${DROPBOX_ACCESS_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Dropbox access token

### Getting Dropbox Token

1. Go to [Dropbox App Console](https://www.dropbox.com/developers/apps)
2. Create an app with "Full Dropbox" access
3. Generate access token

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

> "List files in /Documents"

> "Upload local.txt to /Backup"

## 📖 Resources

- [Official MCP Dropbox Server](https://github.com/modelcontextprotocol/servers/tree/main/src/dropbox)
- [Dropbox API](https://www.dropbox.com/developers/documentation/http/documentation)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (Dropbox token)
