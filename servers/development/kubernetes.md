# Kubernetes MCP Server

Kubernetes cluster operations and management.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-kubernetes
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "kubernetes": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-kubernetes"]
    }
  }
}
```

### With Custom Kubeconfig

```json
{
  "mcpServers": {
    "kubernetes": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-kubernetes"],
      "env": {
        "KUBECONFIG": "/path/to/kubeconfig"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** Yes, via kubeconfig file.

Default location: `~/.kube/config`

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_pods` | List pods in namespace |
| `get_pod` | Get pod details |
| `delete_pod` | Delete a pod |
| `list_deployments` | List deployments |
| `get_deployment` | Get deployment details |
| `scale_deployment` | Scale deployment replicas |
| `create_deployment` | Create a deployment |
| `list_services` | List services |
| `get_service` | Get service details |
| `list_configmaps` | List configmaps |
| `get_configmap` | Get configmap contents |
| `list_secrets` | List secrets |
| `get_logs` | Get pod container logs |
| `exec_in_pod` | Execute command in pod |

## 💡 Example Usage

### List resources
> "Show me all pods in the default namespace"

> "List all deployments in the production namespace"

### Get details
> "What's the status of the api-deployment?"

> "Show me the logs from pod web-app-abc123"

### Scale deployments
> "Scale the frontend deployment to 5 replicas"

### Execute commands
> "Run 'kubectl top nodes' to see resource usage"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `KUBECONFIG` | ❌ | Path to kubeconfig file |
| `K8S_NAMESPACE` | ❌ | Default namespace |

## ⚠️ Troubleshooting

### "Unable to load kubeconfig"
- Check file exists at `~/.kube/config`
- Verify KUBECONFIG path is correct

### "Unauthorized" error
- Check token hasn't expired
- Verify cluster credentials

### "Namespace not found"
- List namespaces: `kubectl get namespaces`
- Create if needed: `kubectl create ns <name>`

## 📖 Resources

- [Official MCP Kubernetes Server](https://github.com/modelcontextprotocol/servers/tree/main/src/kubernetes)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [kubectl Cheat Sheet](https://kubernetes.io/docs/reference/kubectl/cheatsheet/)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** Yes (kubeconfig)
