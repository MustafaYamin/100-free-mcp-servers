# WebDAV MCP Server

Web Distributed Authoring and Versioning protocol.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-webdav
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "webdav": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-webdav"],
      "env": {
        "WEBDAV_URL": "https://dav.example.com",
        "WEBDAV_USER": "username",
        "WEBDAV_PASSWORD": "${WEBDAV_PASSWORD}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, WebDAV credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_files` | List remote files |
| `get_file` | Download a file |
| `put_file` | Upload a file |
| `delete_file` | Delete a file |
| `create_folder` | Create a folder |
| `copy_file` | Copy a file |
| `move_file` | Move a file |

## 💡 Example Usage

> "List files in /documents"

> "Upload report.pdf to WebDAV server"

## 📖 Resources

- [Official MCP WebDAV Server](https://github.com/modelcontextprotocol/servers/tree/main/src/webdav)
- [WebDAV Protocol](https://www.webdav.org/)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (WebDAV credentials)
