# Telegram MCP Server

Telegram bot and messaging integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-telegram
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "telegram": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-telegram"],
      "env": {
        "TELEGRAM_BOT_TOKEN": "${TELEGRAM_BOT_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Telegram bot token

### Creating a Telegram Bot

1. Message [@BotFather](https://t.me/botfather) on Telegram
2. Send `/newbot` command
3. Follow prompts to name your bot
4. Copy the API token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_me` | Get bot info |
| `send_message` | Send a message |
| `get_updates` | Get recent updates |
| `list_chats` | List bot chats |
| `send_photo` | Send a photo |
| `send_document` | Send a document |

## 💡 Example Usage

> "Send 'Hello!' to my chat"

> "List all chats the bot is in"

> "Get recent messages"

## 📖 Resources

- [Official MCP Telegram Server](https://github.com/modelcontextprotocol/servers/tree/main/src/telegram)
- [Telegram Bot API](https://core.telegram.org/bots/api)

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Telegram bot token)
