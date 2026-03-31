# Firebase MCP Server

Google's mobile and web backend platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-firebase
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "firebase": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-firebase"],
      "env": {
        "FIREBASE_PROJECT_ID": "${FIREBASE_PROJECT_ID}",
        "GOOGLE_APPLICATION_CREDENTIALS": "${GOOGLE_APPLICATION_CREDENTIALS}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Firebase/Google Cloud credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_collections` | List Firestore collections |
| `get_document` | Get Firestore document |
| `create_document` | Create a document |
| `update_document` | Update a document |
| `delete_document` | Delete a document |
| `list_users` | List Auth users |
| `get_user` | Get user details |

## 💡 Example Usage

> "List all Firestore collections"

> "Get the user document with ID 'user123'"

> "List all authenticated users"

## 📖 Resources

- [Official MCP Firebase Server](https://github.com/modelcontextprotocol/servers/tree/main/src/firebase)
- [Firebase Documentation](https://firebase.google.com/docs)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (Firebase credentials)
