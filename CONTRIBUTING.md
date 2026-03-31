# Contributing to 100 Free MCP Servers

Thank you for your interest in contributing! This repository aims to be the most comprehensive resource for free and open-source MCP servers.

## 📋 How to Contribute

### Adding a New Server

1. **Fork the repository** and create a new branch:
   ```bash
   git checkout -b add-server-name
   ```

2. **Verify the server**:
   - Must be free or have a free tier
   - Should be publicly available
   - Must support the Model Context Protocol
   - Should have documentation

3. **Update `README.md`**:
   - Add the server to the appropriate category table
   - Follow the existing format exactly
   - Include: name, description, and install command

4. **Update `registry.json`**:
   - Add a new entry in the `servers` array
   - Use the next available ID number
   - Include all required fields (see schema below)

5. **Submit a Pull Request** with:
   - Clear title: "Add [Server Name] to [Category]"
   - Description explaining what the server does
   - Link to the server's repository/documentation

### Server Entry Schema

```json
{
  "id": 101,
  "name": "Server Name",
  "description": "Clear, concise description of what the server does",
  "category": "category-id",
  "install": "npx -y @scope/server-name",
  "repository": "https://github.com/username/repo",
  "documentation": "https://docs.example.com",
  "status": "active",
  "requiresAuth": true
}
```

**Required fields:**
- `id`: Unique number
- `name`: Display name
- `description`: What it does (max 100 chars)
- `category`: One of: `development`, `databases`, `web-search`, `file-system`, `automation`, `communication`, `cloud`, `data-analytics`, `media-design`, `security`
- `install`: Installation command
- `status`: `active`, `deprecated`, or `discontinued`
- `requiresAuth`: Boolean

**Optional fields:**
- `repository`: Source code URL
- `documentation`: Docs URL

### Fixing Errors

If you find incorrect information:

1. Open an issue describing the problem
2. Or submit a PR with the fix directly
3. Include sources if available

### Suggesting Categories

Want to add a new category? Open an issue first to discuss:
- Why the new category is needed
- What servers would fit in it
- Proposed category name and ID

## 📝 Code Style

- Use consistent formatting in tables
- Keep descriptions concise and clear
- Alphabetize servers within categories when possible
- Use official package names in install commands

## 🔍 Review Process

All contributions are reviewed for:
- ✅ Accuracy of information
- ✅ Proper formatting
- ✅ Server is actually free/open-source
- ✅ MCP protocol support
- ✅ No duplicate entries

## 📄 License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).

## ❓ Questions?

Open an issue with the `question` label or reach out to the maintainers.

---

Thank you for helping make this resource better! 🎉
