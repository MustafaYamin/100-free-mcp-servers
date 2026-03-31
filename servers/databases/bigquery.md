# BigQuery MCP Server

Google BigQuery serverless data warehouse integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-bigquery
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "bigquery": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-bigquery"],
      "env": {
        "GOOGLE_CLOUD_PROJECT": "your-project-id"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Google Cloud credentials

### Authentication Options

1. **Service Account Key:**
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS="/path/to/key.json"
   ```

2. **gcloud CLI:**
   ```bash
   gcloud auth application-default login
   ```

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `query` | Execute SQL queries |
| `list_datasets` | List all datasets |
| `list_tables` | List tables in dataset |
| `get_table` | Get table schema |
| `get_job` | Get job details |

## 💡 Example Usage

> "Query the top 10 customers by revenue"

> "List all datasets in my project"

## 📖 Resources

- [Official MCP BigQuery Server](https://github.com/modelcontextprotocol/servers/tree/main/src/bigquery)
- [BigQuery Documentation](https://cloud.google.com/bigquery/docs)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (Google Cloud credentials)
