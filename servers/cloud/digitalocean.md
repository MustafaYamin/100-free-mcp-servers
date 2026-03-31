# DigitalOcean MCP Server

DigitalOcean cloud infrastructure management.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-digitalocean
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "digitalocean": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-digitalocean"],
      "env": {
        "DIGITALOCEAN_TOKEN": "${DIGITALOCEAN_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, DigitalOcean API token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_droplets` | List all Droplets |
| `create_droplet` | Create a Droplet |
| `delete_droplet` | Delete a Droplet |
| `start_droplet` | Start a Droplet |
| `stop_droplet` | Stop a Droplet |
| `list_databases` | List databases |
| `list_spaces` | List Spaces (S3-compatible) |

## 💡 Example Usage

> "List all my Droplets"

> "Create a new Ubuntu Droplet"

> "Restart the web-server Droplet"

## 📖 Resources

- [Official MCP DigitalOcean Server](https://github.com/modelcontextprotocol/servers/tree/main/src/digitalocean)
- [DigitalOcean API](https://docs.digitalocean.com/reference/api/)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (DigitalOcean token)
