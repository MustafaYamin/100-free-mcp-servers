# Google Drive MCP Server

Google Drive file access and management.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-gdrive
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "gdrive": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-gdrive"],
      "env": {
        "GOOGLE_DRIVE_CREDENTIALS": "${GOOGLE_DRIVE_CREDENTIALS}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Google OAuth credentials

### Setup Steps

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Google Drive API
3. Create OAuth 2.0 credentials
4. Download credentials JSON file

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_files` | List files in Drive |
| `get_file` | Get file contents |
| `create_file` | Create a new file |
| `update_file` | Update file contents |
| `delete_file` | Delete a file |
| `search` | Search for files |
| `create_folder` | Create a folder |

## 💡 Example Usage

> "List all files in my Drive"

> "Search for documents containing 'report'"

> "Create a new folder called 'Projects'"

## 📖 Resources

- [Official MCP GDrive Server](https://github.com/modelcontextprotocol/servers/tree/main/src/gdrive)
- [Google Drive API](https://developers.google.com/drive/api/)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (Google OAuth)
