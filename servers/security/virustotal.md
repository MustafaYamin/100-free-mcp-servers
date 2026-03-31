# VirusTotal MCP Server

VirusTotal malware and virus analysis platform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-virustotal
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "virustotal": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-virustotal"],
      "env": {
        "VIRUSTOTAL_API_KEY": "${VIRUSTOTAL_API_KEY}"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, VirusTotal API key

### Getting VirusTotal API Key

1. Go to [VirusTotal](https://www.virustotal.com/)
2. Sign up for an account
3. Go to API key section

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_file_report` | Get file analysis report |
| `get_url_report` | Get URL analysis |
| `get_domain_report` | Get domain report |
| `get_ip_report` | Get IP address report |
| `scan_file` | Submit file for scanning |
| `scan_url` | Submit URL for scanning |

## 💡 Example Usage

> "Analyze this file hash: abc123..."

> "Check if example.com is malicious"

> "Get the report for IP 1.2.3.4"

## 📖 Resources

- [Official MCP VirusTotal Server](https://github.com/modelcontextprotocol/servers/tree/main/src/virustotal)
- [VirusTotal API](https://docs.virustotal.com/reference/api)

---

**Category:** Security  
**Status:** ✅ Active  
**Requires Auth:** Yes (VirusTotal API key)
