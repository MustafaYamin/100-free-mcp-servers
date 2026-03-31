# Git MCP Server

Git repository operations including commit, branch, merge, and history.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-git
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "git": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-git"]
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "git": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-git"]
    }
  }
}
```

## 🔐 Authentication

This server does **not** require authentication for local repository operations.

For remote repositories, configure Git credentials on your system:

```bash
# Set your Git identity
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# For HTTPS authentication, use a credential helper
git config --global credential.helper store  # or 'cache' or 'osxkeychain'
```

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `git_status` | Show working tree status |
| `git_diff` | Show changes between commits, commits and working tree |
| `git_log` | Show commit logs |
| `git_show` | Show objects and trees |
| `git_branch` | List, create, or delete branches |
| `git_checkout` | Switch branches or restore working tree files |
| `git_add` | Add file contents to the index |
| `git_commit` | Record changes to the repository |
| `git_push` | Update remote refs along with associated objects |
| `git_pull` | Fetch from and integrate with another repository |
| `git_merge` | Join two or more development histories together |
| `git_rebase` | Reapply commits on top of another base tip |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `git://` | Access Git repository contents via URI |

## 💡 Example Usage

### Check repository status
> "What's the status of my current Git repository?"

### View recent commits
> "Show me the last 5 commits in this repo"

### Create a new branch
> "Create a new branch called 'feature/new-ui' and switch to it"

### View changes
> "What files have been modified since the last commit?"

### Commit changes
> "Commit all staged changes with message 'Fix: Update styling'"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| None | ❌ | No environment variables needed |

## ⚠️ Troubleshooting

### "Not a git repository" error
Ensure you're running the command inside a Git repository:
```bash
git status
```

If not initialized, create one:
```bash
git init
```

### Permission denied for remote operations
For HTTPS:
```bash
git config --global credential.helper store
git pull  # Will prompt for credentials
```

For SSH:
```bash
# Ensure SSH key is added to your Git provider (GitHub, GitLab, etc.)
ssh-add ~/.ssh/id_rsa
```

### Large repository performance
For large repos, consider shallow clones:
```bash
git clone --depth 1 <repository-url>
```

## 📖 Resources

- [Official MCP Git Server](https://github.com/modelcontextprotocol/servers/tree/main/src/git)
- [Git Documentation](https://git-scm.com/doc)
- [Git Cheatsheet](https://education.github.com/git-cheat-sheet-education.pdf)

## 📝 Notes

- All operations are performed in the current working directory
- Be cautious with destructive operations like `git reset --hard`
- The server respects your global Git configuration
- Works with any Git provider (GitHub, GitLab, Bitbucket, etc.)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** No
