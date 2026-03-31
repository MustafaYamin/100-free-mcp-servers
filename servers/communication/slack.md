# Slack MCP Server

Slack workspace integration for messaging, channels, and collaboration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-slack
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "slack": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-slack"],
      "env": {
        "SLACK_BOT_TOKEN": "${SLACK_BOT_TOKEN}"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "slack": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-slack"],
      "env": {
        "SLACK_BOT_TOKEN": "xoxb-your-bot-token-here"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, a Slack Bot Token

### Creating a Slack App & Bot

1. Visit [Slack API Apps](https://api.slack.com/apps)
2. Click **Create New App** → **From scratch**
3. Enter app name and select workspace
4. Go to **OAuth & Permissions**
5. Under **Scopes** → **Bot Token Scopes**, add:
   - `channels:history` - View channel messages
   - `channels:read` - View channel info
   - `chat:write` - Send messages
   - `users:read` - View user info
   - `im:read` - View direct messages
   - `groups:read` - View private channels (if needed)
6. Click **Install to Workspace**
7. Copy the **Bot User OAuth Token** (starts with `xoxb-`)
8. **Invite the bot** to channels you want it to access

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `slack_list_channels` | List public channels |
| `slack_post_message` | Post a message to a channel |
| `slack_reply_to_thread` | Reply to a message thread |
| `slack_add_reaction` | Add emoji reaction to a message |
| `slack_get_channel_history` | Get recent messages in a channel |
| `slack_get_thread_replies` | Get replies in a thread |
| `slack_get_users` | List workspace users |
| `slack_get_user_profile` | Get user profile info |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `slack://` | Access Slack channels via URI |

## 💡 Example Usage

### List channels
> "Show me all public channels in my workspace"

### Post a message
> "Post 'Meeting in 5 minutes!' to #general"

> "Send a message to #dev-team: 'Deployment complete'"

### Reply to thread
> "Reply to the last message in #announcements with 'Thanks for the update!'"

### Add reaction
> "Add a 👍 reaction to the latest message in #random"

### Get channel history
> "What were the last 10 messages in #project-alpha?"

> "Show me recent discussions in #engineering"

### Get thread replies
> "Show all replies to the announcement about the new feature"

### Find users
> "List all users in the workspace"

> "What's John's email and timezone?"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SLACK_BOT_TOKEN` | ✅ | Slack Bot User OAuth Token (xoxb-...) |

## ⚠️ Troubleshooting

### "Invalid auth" error
- Verify token starts with `xoxb-`
- Ensure token hasn't been revoked
- Check app is installed to correct workspace

### "Channel not found" error
- Verify channel name (without #)
- Bot must be invited to the channel
- Use channel ID instead of name for reliability

### "Not in channel" error
- Invite bot to channel: `/invite @your-bot-name`
- Or add via channel settings → Integrations → Add an app

### "Missing scope" error
- Go to OAuth & Permissions in Slack API
- Add the required scope
- Reinstall the app to workspace

### Rate limit errors
- Slack limits: ~1 message/second for bots
- Add delays between messages
- Use threading for multiple messages

## 🔒 Security Best Practices

1. **Never commit tokens** to version control
2. **Use environment variables** or secret managers
3. **Limit bot permissions** - only request needed scopes
4. **Monitor app activity** in Slack API dashboard
5. **Rotate tokens** if compromised
6. **Review audit logs** regularly

## 📊 Slack Token Types

| Token Type | Prefix | Description |
|------------|--------|-------------|
| Bot Token | `xoxb-` | For bot users (recommended) |
| User Token | `xoxp-` | For user actions (more permissions) |
| Workspace Token | `xoxa-` | Deprecated, avoid |
| Webhook URL | `https://...` | For incoming webhooks only |

## 📖 Resources

- [Official MCP Slack Server](https://github.com/modelcontextprotocol/servers/tree/main/src/slack)
- [Slack API Documentation](https://api.slack.com/)
- [Slack App Setup Guide](https://api.slack.com/start)
- [Slack Scopes Reference](https://api.slack.com/scopes)

## 📝 Notes

- Bot must be invited to each channel it needs to access
- Messages appear as from the bot user
- Thread support for organized conversations
- Emoji reactions use standard Slack emoji names
- File uploads may require additional scopes

---

**Category:** Communication  
**Status:** ✅ Active  
**Requires Auth:** Yes (Slack Bot Token)
