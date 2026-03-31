# GCP MCP Server

Google Cloud Platform services integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-gcp
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "gcp": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-gcp"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "${GOOGLE_CLOUD_PROJECT}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Google Cloud credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_vms` | List Compute Engine VMs |
| `start_vm` | Start a VM instance |
| `stop_vm` | Stop a VM instance |
| `list_buckets` | List Cloud Storage buckets |
| `list_functions` | List Cloud Functions |
| `list_datasets` | List BigQuery datasets |

## 💡 Example Usage

> "List all VMs in my project"

> "Start the api-server VM"

> "List my Cloud Storage buckets"

## 📖 Resources

- [Official MCP GCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/gcp)
- [GCP Documentation](https://cloud.google.com/docs)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (GCP credentials)
