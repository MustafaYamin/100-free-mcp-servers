# Puppeteer MCP Server

Headless Chrome browser automation for web scraping, screenshots, and testing.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-puppeteer
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    }
  }
}
```

### With Custom Options

```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-puppeteer",
        "--headless",
        "--timeout=30000"
      ]
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication needed.

**Note:** Some websites may require login. Use browser cookies or session tokens for authenticated scraping (ensure compliance with terms of service).

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `puppeteer_navigate` | Navigate to a URL |
| `puppeteer_screenshot` | Take a screenshot of the page |
| `puppeteer_click` | Click an element |
| `puppeteer_hover` | Hover over an element |
| `puppeteer_fill` | Fill in an input field |
| `puppeteer_select` | Select an option |
| `puppeteer_evaluate` | Execute JavaScript in the browser |
| `puppeteer_pdf` | Generate PDF of the page |
| `puppeteer_close` | Close the browser |

## 📚 Resources

| Resource | Description |
|----------|-------------|
| `puppeteer://` | Access browser pages via URI |

## 💡 Example Usage

### Navigate to a page
> "Go to https://example.com"

> "Navigate to github.com/trending"

### Take a screenshot
> "Take a screenshot of the current page"

> "Capture the homepage of apple.com"

### Fill forms
> "Fill 'john@example.com' in the email field"

> "Enter 'myPassword123' in the password field"

### Click elements
> "Click the 'Sign In' button"

> "Click on the first search result"

### Execute JavaScript
> "Get the title of the page"

> "Extract all links from the navigation menu"

> "Find all product prices on the page"

### Generate PDF
> "Save this page as a PDF"

### Web scraping
> "Scrape all article titles from the news homepage"

> "Get the text content of all reviews"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| None | ❌ | No environment variables required |
| `PUPPETEER_EXECUTABLE_PATH` | ❌ | Custom Chrome/Chromium path |
| `PUPPETEER_IGNORE_DEFAULT_ARGS` | ❌ | Skip default browser args |

## ⚠️ Troubleshooting

### "Failed to launch browser" error
- Ensure you have a compatible browser installed
- Try: `npm install puppeteer` (installs bundled Chromium)
- On Linux: Install dependencies (`libx11-xcb1`, `libxcomposite1`, etc.)

### "Navigation timeout" error
- Increase timeout in config
- Website may be slow or blocked
- Check your internet connection

### "Element not found" error
- Verify the selector is correct
- Wait for page to load fully
- Element may be in an iframe or shadow DOM

### Website blocks scraping
- Some sites block automated access
- Try adding delays between actions
- Respect robots.txt and terms of service
- Consider using residential proxies

### Screenshot is blank
- Wait for page to load: add delay or wait for element
- Page may require user interaction first
- Check if content is lazy-loaded

## 🔒 Security Best Practices

1. **Don't scrape sensitive data** without permission
2. **Respect robots.txt** and terms of service
3. **Rate limit requests** to avoid overwhelming servers
4. **Don't bypass authentication** or paywalls
5. **Use responsibly** - excessive scraping may get IPs blocked

## 📊 Common Selectors

```css
/* By ID */
#username

/* By class */
.btn-primary
.product-card

/* By tag */
input[type="email"]
a[href]

/* By attribute */
[data-testid="login-button"]
[aria-label="Search"]

/* Combined */
nav ul li a
.form .submit-btn
```

## 📖 Resources

- [Official MCP Puppeteer Server](https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer)
- [Puppeteer Documentation](https://pptr.dev/)
- [Puppeteer GitHub](https://github.com/puppeteer/puppeteer)
- [Web Scraping Best Practices](https://www.scrapehero.com/web-scraping-best-practices/)

## 📝 Notes

- Browser runs in headless mode by default
- Each session starts with a fresh browser instance
- Cookies and localStorage don't persist between sessions
- JavaScript execution is enabled by default
- User-Agent can be customized if needed

---

**Category:** Automation  
**Status:** ✅ Active  
**Requires Auth:** No
