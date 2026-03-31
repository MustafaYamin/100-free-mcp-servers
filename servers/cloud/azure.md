# Azure MCP Server

Microsoft Azure cloud services integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-azure
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "azure": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-azure"],
      "env": {
        "AZURE_SUBSCRIPTION_ID": "${AZURE_SUBSCRIPTION_ID}",
        "AZURE_CLIENT_ID": "${AZURE_CLIENT_ID}",
        "AZURE_CLIENT_SECRET": "${AZURE_CLIENT_SECRET}",
        "AZURE_TENANT_ID": "${AZURE_TENANT_ID}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Azure service principal credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_vms` | List virtual machines |
| `start_vm` | Start a VM |
| `stop_vm` | Stop a VM |
| `list_storage_accounts` | List storage accounts |
| `list_resource_groups` | List resource groups |
| `list_functions` | List Azure Functions |

## 💡 Example Usage

> "List all VMs in my subscription"

> "Start the web-app-vm"

> "List my resource groups"

## 📖 Resources

- [Official MCP Azure Server](https://github.com/modelcontextprotocol/servers/tree/main/src/azure)
- [Azure Documentation](https://docs.microsoft.com/en-us/azure/)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Azure credentials)
