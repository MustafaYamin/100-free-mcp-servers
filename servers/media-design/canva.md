# Canva MCP Server

Canva graphic design platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-canva
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "canva": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-canva"],
      "env": {
        "CANVA_API_KEY": "${CANVA_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Canva API key

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_designs` | List designs |
| `get_design` | Get design details |
| `create_design` | Create a new design |
| `export_design` | Export design |
| `list_templates` | List templates |

## 💡 Example Usage

> "List all my designs"

> "Create a new Instagram post design"

> "Export my logo design as PNG"

## 📖 Resources

- [Official MCP Canva Server](https://github.com/modelcontextprotocol/servers/tree/main/src/canva)
- [Canva API](https://www.canva.com/developers/)

---

**Category:** Media & Design  
**Status:** ✅ Active  
**Requires Auth:** Yes (Canva API key)
