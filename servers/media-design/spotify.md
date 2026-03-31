# Spotify MCP Server

Spotify music streaming API integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-spotify
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "spotify": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-spotify"],
      "env": {
        "SPOTIFY_CLIENT_ID": "${SPOTIFY_CLIENT_ID}",
        "SPOTIFY_CLIENT_SECRET": "${SPOTIFY_CLIENT_SECRET}",
        "SPOTIFY_REFRESH_TOKEN": "${SPOTIFY_REFRESH_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Spotify OAuth credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_track` | Get track details |
| `get_artist` | Get artist info |
| `get_album` | Get album details |
| `get_playlist` | Get playlist |
| `search` | Search music |
| `get_recommendations` | Get recommendations |
| `get_top_tracks` | Get user's top tracks |
| `get_currently_playing` | Get current playback |

## 💡 Example Usage

> "Search for 'jazz' songs"

> "Get details for artist 'Miles Davis'"

> "What am I currently playing?"

## 📖 Resources

- [Official MCP Spotify Server](https://github.com/modelcontextprotocol/servers/tree/main/src/spotify)
- [Spotify API](https://developer.spotify.com/documentation/web-api)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Spotify credentials)
