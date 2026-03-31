# AWS MCP Server

Amazon Web Services cloud platform integration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-aws
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "aws": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-aws"],
      "env": {
        "AWS_ACCESS_KEY_ID": "${AWS_ACCESS_KEY_ID}",
        "AWS_SECRET_ACCESS_KEY": "${AWS_SECRET_ACCESS_KEY}",
        "AWS_REGION": "us-east-1"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, AWS credentials

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_ec2_instances` | List EC2 instances |
| `start_instance` | Start an EC2 instance |
| `stop_instance` | Stop an instance |
| `list_s3_buckets` | List S3 buckets |
| `list_lambda_functions` | List Lambda functions |
| `invoke_lambda` | Invoke a Lambda function |

## 💡 Example Usage

> "List all EC2 instances in us-east-1"

> "Start the web-server instance"

> "Invoke the process-image Lambda function"

## 📖 Resources

- [Official MCP AWS Server](https://github.com/modelcontextprotocol/servers/tree/main/src/aws)
- [AWS Documentation](https://docs.aws.amazon.com/)

---

**Category:** Cloud Services  
**Status:** ✅ Active  
**Requires Auth:** Yes (AWS credentials)
