# Selenium MCP Server

Web browser automation for testing and scraping.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-selenium
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "selenium": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-selenium"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `open_browser` | Open browser |
| `navigate` | Navigate to URL |
| `click` | Click element |
| `type` | Type in field |
| `get_text` | Get element text |
| `screenshot` | Take screenshot |
| `close` | Close browser |

## 💡 Example Usage

> "Open Firefox and go to google.com"

> "Search for 'MCP servers'"

## 📖 Resources

- [Official MCP Selenium Server](https://github.com/modelcontextprotocol/servers/tree/main/src/selenium)
- [Selenium Documentation](https://www.selenium.dev/documentation/)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** No
