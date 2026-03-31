# Linode MCP Server

Linode cloud hosting and compute instances.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-linode
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "linode": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-linode"],
      "env": {
        "LINODE_TOKEN": "${LINODE_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Linode API token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_instances` | List all instances |
| `create_instance` | Create an instance |
| `delete_instance` | Delete an instance |
| `start_instance` | Start an instance |
| `stop_instance` | Stop an instance |
| `reboot_instance` | Reboot an instance |
| `list_volumes` | List block storage volumes |

## 💡 Example Usage

> "List all my Linode instances"

> "Create a new Ubuntu 22.04 instance"

> "Reboot the production server"

## 📖 Resources

- [Official MCP Linode Server](https://github.com/modelcontextprotocol/servers/tree/main/src/linode)
- [Linode API](https://www.linode.com/docs/api/)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Linode token)
