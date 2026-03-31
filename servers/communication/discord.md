# Discord MCP Server

Discord server and bot integration for messaging and moderation.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-discord
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "discord": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-discord"],
      "env": {
        "DISCORD_TOKEN": "${DISCORD_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Discord bot token

### Creating a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to Bot section → Add Bot
4. Copy the bot token
5. Invite bot to your server with OAuth2 URL Generator

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_guilds` | List servers bot is in |
| `list_channels` | List channels in a server |
| `send_message` | Send a message |
| `get_message` | Get message details |
| `delete_message` | Delete a message |
| `get_users` | List server members |
| `kick_member` | Kick a member |
| `ban_member` | Ban a member |

## 💡 Example Usage

> "List all servers my bot is in"

> "Send 'Hello!' to the general channel"

> "Get the last 10 messages from #announcements"

## 📖 Resources

- [Official MCP Discord Server](https://github.com/modelcontextprotocol/servers/tree/main/src/discord)
- [Discord Developer Docs](https://discord.com/developers/docs/intro)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Discord bot token)
