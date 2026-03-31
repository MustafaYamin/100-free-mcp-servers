# Vimeo MCP Server

Vimeo video hosting and streaming platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-vimeo
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "vimeo": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-vimeo"],
      "env": {
        "VIMEO_ACCESS_TOKEN": "${VIMEO_ACCESS_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Vimeo access token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_video` | Get video details |
| `list_videos` | List user videos |
| `upload_video` | Upload a video |
| `delete_video` | Delete a video |
| `edit_video` | Edit video metadata |
| `get_user` | Get user profile |

## 💡 Example Usage

> "List all my Vimeo videos"

> "Upload my-video.mp4"

> "Update the title of video 12345"

## 📖 Resources

- [Official MCP Vimeo Server](https://github.com/modelcontextprotocol/servers/tree/main/src/vimeo)
- [Vimeo API](https://developer.vimeo.com/)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Vimeo token)
