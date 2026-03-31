# FTP/SFTP MCP Server

File transfer protocol operations for remote file management.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-ftp
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "ftp": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-ftp"],
      "env": {
        "FTP_HOST": "ftp.example.com",
        "FTP_PORT": "21",
        "FTP_USER": "username",
        "FTP_PASSWORD": "${FTP_PASSWORD}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, FTP/SFTP credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_files` | List remote files |
| `get_file` | Download a file |
| `put_file` | Upload a file |
| `delete_file` | Delete a file |
| `create_folder` | Create a folder |
| `delete_folder` | Delete a folder |
| `rename` | Rename file/folder |

## 💡 Example Usage

> "List files in /public_html"

> "Upload index.html to the server"

> "Download backup.zip"

## 📖 Resources

- [Official MCP FTP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/ftp)
- [FTP Protocol](https://en.wikipedia.org/wiki/File_Transfer_Protocol)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (FTP credentials)
