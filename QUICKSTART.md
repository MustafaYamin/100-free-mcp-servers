# Quick Start Guide

Get started with MCP servers in 5 minutes!

## Step 1: Choose Your MCP Client

### Qwen Code
Edit your `settings.json` file

### Claude Desktop
Edit your `claude_desktop_config.json` file

## Step 2: Add Your First Server

Here's a minimal configuration to get started:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem"]
    }
  }
}
```

## Step 3: Restart Your Client

After adding servers, restart your MCP client.

## Step 4: Test It!

Try asking:
- "What files are in my current directory?"
- "Read the contents of package.json"

## Popular Starter Servers

| Server | Command | Auth Needed? |
|--------|---------|--------------|
| Filesystem | `npx -y @modelcontextprotocol/server-filesystem` | ❌ No |
| Git | `npx -y @modelcontextprotocol/server-git` | ❌ No |
| GitHub | `npx -y @modelcontextprotocol/server-github` | ✅ Yes |
| Brave Search | `npx -y @modelcontextprotocol/server-brave-search` | ✅ Yes |
| PostgreSQL | `npx -y @modelcontextprotocol/server-postgres` | ✅ Yes |

## Getting API Keys

For servers that require authentication:

1. **GitHub**: Settings → Developer Settings → Personal Access Tokens
2. **Brave Search**: https://brave.com/search/api/
3. **PostgreSQL**: Your database connection string

## Troubleshooting

### Server not loading?
- Check that Node.js is installed: `node --version`
- Try running the npx command manually

### Permission errors?
- On Windows, run as Administrator
- On Mac/Linux, check file permissions

### Need help?
- Check the full documentation in `servers/` folder
- Open an issue on GitHub

## Next Steps

1. Browse all 100 servers in the [README.md](README.md)
2. Check detailed docs in `servers/` folder
3. Configure your favorite servers
4. Start using AI with superpowers! 🚀

---

**Full Documentation**: https://github.com/MustafaYamin/100-free-mcp-servers
