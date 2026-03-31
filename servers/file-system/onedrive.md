# OneDrive MCP Server

Microsoft OneDrive cloud storage access.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-onedrive
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "onedrive": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-onedrive"],
      "env": {
        "ONEDRIVE_ACCESS_TOKEN": "${ONEDRIVE_ACCESS_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Microsoft Graph access token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_files` | List files in drive |
| `get_file` | Get file contents |
| `upload_file` | Upload a file |
| `delete_file` | Delete a file |
| `create_folder` | Create a folder |

## 💡 Example Usage

> "List files in my OneDrive root"

> "Upload document.pdf to /Documents"

## 📖 Resources

- [Official MCP OneDrive Server](https://github.com/modelcontextprotocol/servers/tree/main/src/onedrive)
- [Microsoft Graph API](https://docs.microsoft.com/en-us/graph/api/overview)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** Yes (Microsoft token)
