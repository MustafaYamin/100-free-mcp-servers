# NPM MCP Server

Node.js package management for installing, updating, and managing dependencies.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-npm
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "npm": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-npm"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication for public packages.

**For private packages:** Configure `.npmrc` with auth token.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `npm_install` | Install packages |
| `npm_uninstall` | Remove packages |
| `npm_update` | Update packages |
| `npm_search` | Search for packages |
| `npm_info` | Get package information |
| `npm_list` | List installed packages |
| `npm_outdated` | Check for outdated packages |
| `npm_audit` | Run security audit |
| `npm_fix_audit` | Fix vulnerabilities |
| `npm_scripts_list` | List package scripts |
| `npm_run_script` | Run a package script |

## 💡 Example Usage

### Install packages
> "Install lodash as a dependency"

> "Install typescript as a dev dependency"

### Search and info
> "Search for React UI component libraries"

> "Show me info about the express package"

### Manage dependencies
> "List all installed packages"

> "Check for outdated dependencies"

> "Update all packages to latest versions"

### Security
> "Run a security audit on my project"

> "Fix any found vulnerabilities"

### Scripts
> "What scripts are available in package.json?"

> "Run the build script"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| None | ❌ | No environment variables required |

## ⚠️ Troubleshooting

### "EACCES permission denied"
- Fix npm permissions or use a version manager (nvm)

### "Package not found"
- Check package name spelling
- Verify it exists on npmjs.com

### Network errors
- Check internet connection
- Try different registry: `npm config set registry https://registry.npmjs.org/`

## 📖 Resources

- [Official MCP NPM Server](https://github.com/modelcontextprotocol/servers/tree/main/src/npm)
- [npm Documentation](https://docs.npmjs.com/)
- [npm Registry](https://www.npmjs.com/)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** No
