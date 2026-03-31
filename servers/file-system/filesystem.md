# Filesystem MCP Server

Local file system access for reading, writing, and managing files and directories.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-filesystem
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem"],
      "disabled": false
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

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

### With Restricted Paths

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/home/user/projects",
        "/home/user/documents"
      ]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

**Security:** The server operates with your user permissions. It can only access files your user account can access.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `read_file` | Read the contents of a file |
| `read_multiple_files` | Read multiple files at once |
| `write_file` | Create or overwrite a file |
| `edit_file` | Apply edits to an existing file |
| `create_directory` | Create a new directory |
| `list_directory` | List contents of a directory |
| `move_file` | Move or rename a file/directory |
| `search_files` | Search for files by name pattern |
| `get_file_info` | Get metadata about a file |
| `search_files_content` | Search for text within files |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `file://` | Access local files via URI |

## 💡 Example Usage

### Read a file
> "Read the contents of package.json"

> "Show me what's in ./src/index.ts"

### Write a file
> "Create a new file called 'notes.md' with the content '# My Notes'"

> "Write a Python script that prints 'Hello World'"

### Edit a file
> "In README.md, change the title to 'My Awesome Project'"

### List directory
> "What files are in the current directory?"

> "List all files in /src/components"

### Create directory
> "Create a new folder called 'tests'"

### Move/rename file
> "Rename 'old-name.js' to 'new-name.js'"

> "Move 'config.json' to the 'config' folder"

### Search files
> "Find all TypeScript files in the project"

> "Search for files containing 'TODO'"

### Get file info
> "When was package.json last modified?"

> "How large is the data.csv file?"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| None | ❌ | No environment variables needed |

## ⚠️ Troubleshooting

### "Access denied" error
- Check file permissions: `ls -la <file>` (Linux/Mac) or right-click → Properties (Windows)
- Ensure you have read/write permissions
- Run your editor/CLI with appropriate permissions

### "Path not allowed" error
- If paths are restricted in config, only those directories are accessible
- Add the path to the allowed list in your MCP config

### "File not found" error
- Verify the path is correct (case-sensitive on Linux/Mac)
- Use absolute paths for clarity
- Check if the file exists: `ls <path>` or `dir <path>`

### Large file warnings
- Very large files may be truncated
- Consider reading specific lines or using a dedicated file viewer

## 🔒 Security Best Practices

1. **Restrict allowed paths** in production:
   ```json
   {
     "args": ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/projects"]
   }
   ```

2. **Use read-only mode** when possible (if supported)

3. **Review file operations** before executing destructive actions

4. **Backup important files** before bulk edits

5. **Avoid system directories** - only allow project folders

## 📖 Resources

- [Official MCP Filesystem Server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)
- [Node.js fs module](https://nodejs.org/api/fs.html)
- [Path module](https://nodejs.org/api/path.html)

## 📝 Notes

- Paths are resolved relative to the current working directory
- Absolute paths work but may be restricted by config
- Binary files may not display correctly
- Symlinks are followed (be cautious of loops)
- Deleted files cannot be recovered through MCP

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** No
