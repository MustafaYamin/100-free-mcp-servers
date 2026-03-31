# IPFS MCP Server

InterPlanetary File System for decentralized storage.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-ipfs
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "ipfs": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-ipfs"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `add` | Add file to IPFS |
| `get` | Get file from IPFS |
| `cat` | Read file contents |
| `ls` | List IPFS files |
| `pin` | Pin content locally |
| `unpin` | Unpin content |

## 💡 Example Usage

> "Add my-file.txt to IPFS"

> "Get the content of QmHash123..."

## 📖 Resources

- [Official MCP IPFS Server](https://github.com/modelcontextprotocol/servers/tree/main/src/ipfs)
- [IPFS Documentation](https://docs.ipfs.tech/)

---

**Category:** File System  
**Status:** ✅ Active  
**Requires Auth:** No
