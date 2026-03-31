# Cloudflare MCP Server

Cloudflare CDN, security, and edge computing services.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-cloudflare
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "cloudflare": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-cloudflare"],
      "env": {
        "CLOUDFLARE_API_TOKEN": "${CLOUDFLARE_API_TOKEN}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Cloudflare API token

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_zones` | List DNS zones |
| `list_dns_records` | List DNS records |
| `create_dns_record` | Create DNS record |
| `delete_dns_record` | Delete DNS record |
| `purge_cache` | Purge CDN cache |
| `list_workers` | List Workers |
| `deploy_worker` | Deploy a Worker |

## 💡 Example Usage

> "List all my DNS zones"

> "Add an A record for api.example.com"

> "Purge the cache for my domain"

## 📖 Resources

- [Official MCP Cloudflare Server](https://github.com/modelcontextprotocol/servers/tree/main/src/cloudflare)
- [Cloudflare API](https://api.cloudflare.com/)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Cloudflare API token)
