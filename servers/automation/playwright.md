# Playwright MCP Server

Cross-browser automation framework for testing and scraping.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-playwright
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-playwright"]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `navigate` | Navigate to URL |
| `screenshot` | Take screenshot |
| `click` | Click element |
| `fill` | Fill input field |
| `select` | Select option |
| `hover` | Hover over element |
| `evaluate` | Execute JavaScript |
| `pdf` | Generate PDF |

## 💡 Example Usage

> "Navigate to example.com and take a screenshot"

> "Fill the login form and submit"

> "Extract all product prices from the page"

## 📖 Resources

- [Official MCP Playwright Server](https://github.com/modelcontextprotocol/servers/tree/main/src/playwright)
- [Playwright Documentation](https://playwright.dev/)

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** No
