# VSCode MCP Server

Visual Studio Code editor integration for file operations and editor commands.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-vscode
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "vscode": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-vscode"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

**Note:** Requires VSCode to be installed and accessible.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `vscode_open_file` | Open a file in VSCode |
| `vscode_open_folder` | Open a folder in VSCode |
| `vscode_new_file` | Create a new file |
| `vscode_new_folder` | Create a new folder |
| `vscode_rename` | Rename file or folder |
| `vscode_delete` | Delete file or folder |
| `vscode_copy` | Copy file or folder |
| `vscode_move` | Move file or folder |
| `vscode_search_in_files` | Search text in files |
| `vscode_run_command` | Execute VSCode command |
| `vscode_get_open_files` | List currently open files |

## 💡 Example Usage

### File operations
> "Open package.json in VSCode"

> "Create a new file called test.ts in the src folder"

> "Rename utils.js to helpers.js"

### Folder operations
> "Open my project folder in VSCode"

> "Create a new folder called components"

### Search
> "Search for 'console.log' in all TypeScript files"

### Commands
> "Run the Format Document command"

> "Execute the Toggle Terminal command"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| None | ❌ | No environment variables required |

## ⚠️ Troubleshooting

### "VSCode not found"
- Ensure VSCode is installed
- Add VSCode to PATH: `code --version`

### "Command not found"
- Check command ID is correct
- Some commands require specific extensions

## 📖 Resources

- [Official MCP VSCode Server](https://github.com/modelcontextprotocol/servers/tree/main/src/vscode)
- [VSCode Documentation](https://code.visualstudio.com/docs)
- [VSCode Command IDs](https://code.visualstudio.com/api/references/commands)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** No
