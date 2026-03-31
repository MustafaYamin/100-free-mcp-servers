# Elasticsearch MCP Server

Elasticsearch search and analytics engine integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-elasticsearch
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "elasticsearch": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-elasticsearch"],
      "env": {
        "ES_HOST": "localhost:9200",
        "ES_USER": "elastic",
        "ES_PASSWORD": "${ES_PASSWORD}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, for secured clusters

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Execute search queries |
| `index` | Index a document |
| `get` | Get document by ID |
| `delete` | Delete document |
| `count` | Count documents |
| `list_indices` | List all indices |
| `create_index` | Create new index |
| `delete_index` | Delete index |

## 💡 Example Usage

> "Search for documents containing 'machine learning'"

> "Index a new product document"

> "Count all documents in the products index"

## 📖 Resources

- [Official MCP Elasticsearch Server](https://github.com/modelcontextprotocol/servers/tree/main/src/elasticsearch)
- [Elasticsearch Documentation](https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (for secured clusters)
