# Terraform MCP Server

Infrastructure as Code management with Terraform.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-terraform
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "terraform": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-terraform"]
    }
  }
}
```

### With Custom Working Directory

```json
{
  "mcpServers": {
    "terraform": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-terraform"],
      "env": {
        "TERRAFORM_WORKDIR": "/path/to/terraform/config"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Cloud provider credentials (AWS, GCP, Azure, etc.)

Configure via:
- Environment variables (`AWS_ACCESS_KEY_ID`, etc.)
- Shared credentials files
- IAM roles (for EC2/GCE/VMs)

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `terraform_init` | Initialize Terraform working directory |
| `terraform_plan` | Generate execution plan |
| `terraform_apply` | Apply infrastructure changes |
| `terraform_destroy` | Destroy managed infrastructure |
| `terraform_validate` | Validate configuration files |
| `terraform_output` | Show output values |
| `terraform_state_list` | List resources in state |
| `terraform_state_show` | Show resource details |
| `terraform_refresh` | Update state from infrastructure |

## 💡 Example Usage

### Initialize and validate
> "Initialize Terraform in ./infrastructure"

> "Validate the Terraform configuration"

### Plan and apply
> "Show me the plan for the production environment"

> "Apply the pending changes to create the S3 bucket"

### State management
> "List all resources in the Terraform state"

> "Show me the details of the aws_instance.web resource"

### Destroy
> "Destroy all managed infrastructure" (use with caution!)

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `TERRAFORM_WORKDIR` | ❌ | Working directory |
| `AWS_ACCESS_KEY_ID` | ❌ | AWS credentials |
| `AWS_SECRET_ACCESS_KEY` | ❌ | AWS credentials |
| `GOOGLE_CREDENTIALS` | ❌ | GCP credentials |
| `ARM_CLIENT_ID` | ❌ | Azure credentials |

## ⚠️ Troubleshooting

### "Terraform not found"
- Install Terraform: `brew install terraform` or download from hashicorp.com

### "Backend initialization failed"
- Check backend configuration
- Verify cloud storage access for state

### "Provider not found"
- Run `terraform init` to install providers

## 📖 Resources

- [Official MCP Terraform Server](https://github.com/modelcontextprotocol/servers/tree/main/src/terraform)
- [Terraform Documentation](https://www.terraform.io/docs)
- [Terraform Registry](https://registry.terraform.io/)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** Yes (Cloud credentials)
