# Brave Search MCP Server

Privacy-focused web search using the Brave Search API.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-brave-search
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "${BRAVE_API_KEY}"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "your_api_key_here"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, a Brave Search API key

### Getting a Brave API Key

1. Visit [Brave Search API](https://brave.com/search/api/)
2. Click **Get Started** or **Sign Up**
3. Create an account or sign in
4. Go to **Dashboard** → **API Keys**
5. Click **Create New Key**
6. Copy and save your API key

### Free Tier Limits

- **2,000 requests/month** - Free tier
- **Unlimited** - Paid plans available

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `search` | Perform a web search |
| `search_location` | Search with location bias |
| `search_news` | Search news articles |
| `search_videos` | Search video content |
| `search_images` | Search images |
| `get_webpage` | Fetch and parse a webpage |
| `get_search_summary` | Get AI-summarized search results |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `brave://` | Access Brave search results via URI |

## 💡 Example Usage

### Basic web search
> "Search for 'best Python frameworks 2026'"

> "Find tutorials on React hooks"

### News search
> "What are the latest news about AI developments?"

> "Search for recent tech layoffs news"

### Location-based search
> "Find coffee shops near San Francisco"

> "Search for restaurants in Tokyo, Japan"

### Image search
> "Find images of modern architecture"

### Video search
> "Search for Python tutorial videos"

### Fetch webpage content
> "Get the content of https://example.com/article"

### Get search summary
> "Summarize what quantum computing is based on search results"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `BRAVE_API_KEY` | ✅ | Brave Search API key |

## ⚠️ Troubleshooting

### "Invalid API key" error
- Verify your API key is correct (no extra spaces)
- Ensure the key hasn't been revoked
- Check that you're using the correct environment variable

### "Rate limit exceeded" error
- Free tier: 2,000 requests/month
- Wait until next billing cycle or upgrade plan
- Check usage in your Brave dashboard

### "No results found"
- Try different keywords
- Check spelling
- Broaden search terms

### Poor search results
- Be more specific in your query
- Use quotes for exact phrases: `"exact phrase"`
- Add context to your search

## 🔒 Security Best Practices

1. **Never commit API keys** to version control
2. **Use environment variables** or secret managers
3. **Rotate keys periodically**
4. **Monitor usage** in your Brave dashboard
5. **Set up billing alerts** if on paid plan

## 📊 Search Parameters

The server supports various search options:

| Parameter | Description | Example |
|-----------|-------------|---------|
| `count` | Number of results | `count: 10` |
| `offset` | Pagination offset | `offset: 20` |
| `country` | Country code | `country: "US"` |
| `search_lang` | Search language | `search_lang: "en"` |
| `freshness` | Time filter | `freshness: "week"` |

## 📖 Resources

- [Official MCP Brave Search Server](https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search)
- [Brave Search API Documentation](https://api.search.brave.com/app/documentation)
- [Brave Search Pricing](https://brave.com/search/api/pricing/)
- [Search Query Guidelines](https://api.search.brave.com/app/documentation/query-guidelines)

## 📝 Notes

- Results are privacy-focused (no tracking)
- Search freshness options: `pd` (past day), `pw` (past week), `pm` (past month), `py` (past year)
- Webpage fetching respects robots.txt
- AI summaries may vary in quality based on query

---

**Category:** Web & Search  
**Status:** ✅ Active  
**Requires Auth:** Yes (Brave API Key)
