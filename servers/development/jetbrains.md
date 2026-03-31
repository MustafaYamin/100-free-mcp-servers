# JetBrains MCP Server

JetBrains IDE integration for IntelliJ IDEA, WebStorm, PyCharm, and more.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-jetbrains
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "jetbrains": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-jetbrains"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

**Note:** Requires JetBrains IDE with MCP plugin installed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `jb_open_file` | Open a file in IDE |
| `jb_open_project` | Open a project |
| `jb_get_current_file` | Get currently active file |
| `jb_get_current_line` | Get current line number |
| `jb_goto_line` | Go to specific line |
| `jb_search_everywhere` | Search across project |
| `jb_find_usages` | Find usages of symbol |
| `jb_run_configuration` | Run run configuration |
| `jb_debug_configuration` | Debug run configuration |
| `jb_get_run_configurations` | List run configurations |
| `jb_execute_action` | Execute IDE action |

## 💡 Example Usage

### File operations
> "Open src/main.py in IntelliJ"

> "Show me the currently open file"

### Navigation
> "Go to line 42 in the current file"

> "Find all usages of the UserService class"

### Run and debug
> "List all run configurations"

> "Run the 'Tests' configuration"

> "Start debugging the 'Main' configuration"

### Search
> "Search for 'authentication' across the project"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| None | ❌ | No environment variables required |

## ⚠️ Troubleshooting

### "IDE not found"
- Ensure JetBrains IDE is installed
- Install MCP plugin from Marketplace

### "Connection refused"
- Start the IDE
- Enable MCP integration in plugin settings

## 📖 Resources

- [Official MCP JetBrains Server](https://github.com/modelcontextprotocol/servers/tree/main/src/jetbrains)
- [JetBrains Documentation](https://www.jetbrains.com/support/)
- [MCP Plugin](https://plugins.jetbrains.com/plugin/mcp)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** No
