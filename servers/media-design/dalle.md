# DALL·E MCP Server

OpenAI DALL·E AI image generation integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-dalle
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "dalle": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-dalle"],
      "env": {
        "OPENAI_API_KEY": "${OPENAI_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, OpenAI API key

### Getting OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Go to API Keys section
4. Create a new secret key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `generate` | Generate an image |
| `generate_variation` | Create variations |
| `generate_edit` | Edit an image |
| `get_image` | Get generated image |

## 💡 Example Usage

> "Generate an image of a sunset over mountains"

> "Create a logo for a tech startup"

> "Make a variation of this image with different colors"

## 📖 Resources

- [Official MCP DALL·E Server](https://github.com/modelcontextprotocol/servers/tree/main/src/dalle)
- [DALL·E API](https://platform.openai.com/docs/api-reference/images)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (OpenAI API key)
