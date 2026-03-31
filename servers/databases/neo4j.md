# Neo4j MCP Server

Neo4j graph database and Cypher query operations.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-neo4j
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "neo4j": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-neo4j"],
      "env": {
        "NEO4J_URI": "neo4j://localhost:7687",
        "NEO4J_USER": "neo4j",
        "NEO4J_PASSWORD": "${NEO4J_PASSWORD}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Neo4j credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `run_cypher` | Execute Cypher query |
| `list_nodes` | List nodes by label |
| `get_node` | Get node by ID |
| `create_node` | Create a node |
| `delete_node` | Delete a node |
| `create_relationship` | Create relationship |
| `list_relationships` | List relationships |

## 💡 Example Usage

> "Find all Person nodes"

> "Create a relationship between user and product"

> "Run Cypher: MATCH (n:Movie) RETURN n LIMIT 10"

## 📖 Resources

- [Official MCP Neo4j Server](https://github.com/modelcontextprotocol/servers/tree/main/src/neo4j)
- [Neo4j Documentation](https://neo4j.com/docs/)
- [Cypher Query Language](https://neo4j.com/docs/cypher-manual/current/)

---

**Category:** Databases  
**Status:** ✅ Active  
**Requires Auth:** Yes (Neo4j credentials)
