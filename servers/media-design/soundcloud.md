# SoundCloud MCP Server

SoundCloud audio distribution platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-soundcloud
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "soundcloud": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-soundcloud"],
      "env": {
        "SOUNDCLOUD_CLIENT_ID": "${SOUNDCLOUD_CLIENT_ID}",
        "SOUNDCLOUD_CLIENT_SECRET": "${SOUNDCLOUD_CLIENT_SECRET}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, SoundCloud API credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Search tracks |
| `get_track` | Get track details |
| `get_user` | Get user profile |
| `list_tracks` | List user tracks |
| `get_playlist` | Get playlist |
| `get_comments` | Get track comments |

## 💡 Example Usage

> "Search for 'lo-fi beats' tracks"

> "Get all tracks by user 'dj-example'"

> "Show me comments on this track"

## 📖 Resources

- [Official MCP SoundCloud Server](https://github.com/modelcontextprotocol/servers/tree/main/src/soundcloud)
- [SoundCloud API](https://developers.soundcloud.com/docs/api/guide)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (SoundCloud credentials)
