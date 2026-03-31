# Figma MCP Server

Figma collaborative design tool integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-figma
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-figma"],
      "env": {
        "FIGMA_API_KEY": "${FIGMA_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Figma personal access token

### Getting Figma Token

1. Go to [Figma Settings](https://www.figma.com/settings)
2. Scroll to "Personal access tokens"
3. Click "Create new token"
4. Copy and save the token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_file` | Get file metadata |
| `get_nodes` | Get specific nodes |
| `get_image` | Get image download URL |
| `get_comments` | Get file comments |
| `get_versions` | Get file versions |
| `get_components` | Get components |

## 💡 Example Usage

> "Get the file info for design file 12345"

> "Show me all comments on the homepage design"

> "Get the image URL for the button component"

## 📖 Resources

- [Official MCP Figma Server](https://github.com/modelcontextprotocol/servers/tree/main/src/figma)
- [Figma API](https://www.figma.com/developers/api)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Figma API key)
