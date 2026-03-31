# GitLab MCP Server

GitLab API integration for projects, issues, merge requests, and CI/CD pipelines.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-gitlab
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "gitlab": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-gitlab"],
      "env": {
        "GITLAB_TOKEN": "${GITLAB_TOKEN}"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "gitlab": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-gitlab"],
      "env": {
        "GITLAB_TOKEN": "glpat-your-token-here"
      }
    }
  }
}
```

### Self-Hosted GitLab

```json
{
  "mcpServers": {
    "gitlab": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-gitlab"],
      "env": {
        "GITLAB_TOKEN": "${GITLAB_TOKEN}",
        "GITLAB_API_URL": "https://gitlab.yourcompany.com/api/v4"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, a GitLab Personal Access Token

### Creating a GitLab Token

1. Go to **Settings** → **Access Tokens**
2. Click **Add new token**
3. Enter token name and expiration
4. Select scopes:
   - `api` - Full API access
   - `read_api` - Read-only API access
   - `read_repository` - Clone repositories
   - `write_repository` - Push to repositories
5. Click **Create personal access token**
6. Copy and save the token (starts with `glpat-`)

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `create_project` | Create a new GitLab project |
| `get_project` | Get project details |
| `list_projects` | List all projects |
| `create_issue` | Create a new issue |
| `get_issue` | Get issue details |
| `list_issues` | List issues in a project |
| `create_merge_request` | Create a merge request |
| `get_merge_request` | Get merge request details |
| `list_merge_requests` | List merge requests |
| `get_repository_tree` | List files in repository |
| `get_file` | Get file contents |
| `create_file` | Create a new file |
| `update_file` | Update an existing file |
| `delete_file` | Delete a file |
| `list_pipelines` | List CI/CD pipelines |
| `get_pipeline` | Get pipeline details |
| `trigger_pipeline` | Trigger a new pipeline |

## 💡 Example Usage

### List projects
> "Show me all my GitLab projects"

### Create a project
> "Create a new project called 'my-awesome-app' with a README"

### Create an issue
> "Create an issue in 'my-project' titled 'Bug: Login fails' with description 'Users cannot log in'"

### Create a merge request
> "Create a merge request from 'feature/auth' to 'main' with title 'Add authentication system'"

### View pipelines
> "Show me the recent CI/CD pipelines for my-project"

### Trigger a pipeline
> "Run the pipeline on the main branch"

### Read a file
> "Show me the contents of .gitlab-ci.yml"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GITLAB_TOKEN` | ✅ | GitLab Personal Access Token |
| `GITLAB_API_URL` | ❌ | Custom GitLab instance URL |

## ⚠️ Troubleshooting

### "401 Unauthorized" error
- Verify token is correct and not expired
- Ensure token has required scopes

### "404 Not Found" error
- Check project path/ID is correct
- Token may lack permission for the project

### Rate limiting
- GitLab API: 10 requests/second per user
- Add delays between requests if needed

## 📖 Resources

- [Official MCP GitLab Server](https://github.com/modelcontextprotocol/servers/tree/main/src/gitlab)
- [GitLab API Documentation](https://docs.gitlab.com/ee/api/)
- [GitLab Access Tokens](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** Yes (GitLab PAT)
