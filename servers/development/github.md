# GitHub MCP Server

GitHub API integration for repositories, issues, pull requests, gists, and more.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-github
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "ghp_your_token_here"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, a GitHub Personal Access Token (PAT)

### Creating a GitHub Token

1. Go to **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. Click **Generate new token (classic)**
3. Select scopes:
   - `repo` - Full control of private repositories
   - `user` - Read user data
   - `gist` - Access to gists
   - `workflow` - Update GitHub Action workflows
4. Click **Generate token**
5. **Copy and save** the token securely

### Environment Variable

```bash
# Add to your shell profile (~/.bashrc, ~/.zshrc, etc.)
export GITHUB_TOKEN="ghp_your_token_here"
```

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `create_or_update_file` | Create or update a file in a repository |
| `search_repositories` | Search for repositories |
| `create_repository` | Create a new repository |
| `get_file_contents` | Get contents of a file or directory |
| `push_files` | Push multiple files to a repository |
| `create_issue` | Create a new issue |
| `create_pull_request` | Create a new pull request |
| `fork_repository` | Fork a repository |
| `create_branch` | Create a new branch |
| `list_commits` | List commits in a repository |
| `get_issue` | Get details of an issue |
| `update_issue` | Update an existing issue |
| `list_issues` | List issues in a repository |
| `add_issue_comment` | Add a comment to an issue |
| `search_code` | Search for code across repositories |
| `search_issues` | Search for issues and pull requests |
| `search_users` | Search for GitHub users |
| `get_me` | Get authenticated user's profile |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `github://` | Access GitHub repository contents via URI |

## 💡 Example Usage

### Search repositories
> "Search for popular Python machine learning repositories with more than 1000 stars"

### Create a new repository
> "Create a new public repository called 'my-awesome-project' with a README"

### Read a file
> "Show me the contents of the package.json file in the main branch"

### Create an issue
> "Create an issue in my-repo titled 'Bug: Login fails' with description 'Users cannot log in'"

### Create a pull request
> "Create a PR from branch 'feature/auth' to 'main' with title 'Add authentication'"

### Fork a repository
> "Fork the 'octocat/Hello-World' repository to my account"

### Check your profile
> "What's my GitHub username and how many public repos do I have?"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | ✅ | GitHub Personal Access Token |
| `GITHUB_API_URL` | ❌ | Custom GitHub Enterprise URL (default: api.github.com) |

## ⚠️ Troubleshooting

### "Bad credentials" error
- Verify your token is correct
- Ensure the token hasn't expired
- Check that the token has required scopes

### Rate limit exceeded
GitHub API limits:
- **60 requests/hour** - Unauthenticated
- **5,000 requests/hour** - Authenticated

Solution: Ensure `GITHUB_TOKEN` is set correctly

### Permission denied
- Verify token has required scopes for the operation
- For private repos, ensure `repo` scope is granted
- For organization repos, check org restrictions

### 404 on existing repository
- Token may lack permission to access the repo
- Repository might be private and token lacks `repo` scope

## 📖 Resources

- [Official MCP GitHub Server](https://github.com/modelcontextprotocol/servers/tree/main/src/github)
- [GitHub API Documentation](https://docs.github.com/en/rest)
- [Creating a Personal Access Token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
- [GitHub OAuth Scopes](https://docs.github.com/en/developers/apps/building-oauth-apps/scopes-for-oauth-apps)

## 📝 Notes

- Token is stored in your MCP config, not sent to third parties
- All operations respect your token's permission scope
- Works with GitHub Enterprise (set `GITHUB_API_URL`)
- Consider using fine-grained tokens for better security

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** Yes (GitHub PAT)
