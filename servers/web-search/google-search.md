# Google Search MCP Server

Google Custom Search API integration for web search.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-google-search
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "google-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-google-search"],
      "env": {
        "GOOGLE_SEARCH_API_KEY": "${GOOGLE_SEARCH_API_KEY}",
        "GOOGLE_SEARCH_ENGINE_ID": "${GOOGLE_SEARCH_ENGINE_ID}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, Google API Key and Search Engine ID

### Setup Steps

1. **Get API Key:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Custom Search API
   - Create credentials → API Key

2. **Create Search Engine:**
   - Go to [Programmable Search Engine](https://programmablesearchengine.google.com/)
   - Create a new search engine
   - Copy the Search Engine ID

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Perform Google search |
| `get_page` | Fetch webpage content |

## 💡 Example Usage

> "Search for 'best Python frameworks 2026'"

> "Find tutorials on React hooks"

## 📖 Resources

- [Official MCP Google Search Server](https://github.com/modelcontextprotocol/servers/tree/main/src/google-search)
- [Google Custom Search API](https://developers.google.com/custom-search/v1/overview)

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** Yes (Google API credentials)
