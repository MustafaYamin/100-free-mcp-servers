# Docker MCP Server

Docker container management and orchestration.

## 📦 Installation

```bash
npx -y @modelcontextprotocol/server-docker
```

## ⚙️ Configuration

### Qwen Code (`settings.json`)

```json
{
  "mcpServers": {
    "docker": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-docker"]
    }
  }
}
```

### With Custom Docker Host

```json
{
  "mcpServers": {
    "docker": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-docker"],
      "env": {
        "DOCKER_HOST": "tcp://localhost:2375"
      }
    }
  }
}
```

## 🔐 Authentication

**Required:** No authentication for local Docker.

**For remote Docker:**
- Set `DOCKER_HOST` environment variable
- Configure Docker TLS certificates if required

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `list_containers` | List all containers |
| `list_images` | List all images |
| `create_container` | Create a new container |
| `start_container` | Start a container |
| `stop_container` | Stop a container |
| `restart_container` | Restart a container |
| `delete_container` | Remove a container |
| `pull_image` | Pull an image from registry |
| `push_image` | Push an image to registry |
| `build_image` | Build an image from Dockerfile |
| `get_container_logs` | Get container logs |
| `get_container_stats` | Get resource usage stats |
| `exec_in_container` | Execute command in container |

## 💡 Example Usage

### List containers
> "Show me all running containers"

> "List all Docker images on my system"

### Manage containers
> "Start the 'postgres-db' container"

> "Stop and restart the 'web-app' container"

### Pull and run
> "Pull the latest nginx image"

> "Create and run a container from redis:alpine"

### Build images
> "Build a Docker image from ./Dockerfile with tag 'myapp:latest'"

### View logs
> "Show me the logs from the api-server container"

### Execute commands
> "Run 'npm install' inside the web-container"

> "Execute 'ls -la' in the app container"

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DOCKER_HOST` | ❌ | Docker daemon host |
| `DOCKER_TLS_VERIFY` | ❌ | Enable TLS verification |
| `DOCKER_CERT_PATH` | ❌ | Path to TLS certificates |

## ⚠️ Troubleshooting

### "Cannot connect to Docker daemon"
- Ensure Docker is running: `systemctl status docker` (Linux) or check Docker Desktop
- Check DOCKER_HOST is correct

### "Permission denied"
- Add user to docker group: `sudo usermod -aG docker $USER`
- Log out and back in

### "Image not found"
- Pull the image first: `docker pull image:tag`
- Check image name and tag spelling

## 📖 Resources

- [Official MCP Docker Server](https://github.com/modelcontextprotocol/servers/tree/main/src/docker)
- [Docker Documentation](https://docs.docker.com/)
- [Docker CLI Reference](https://docs.docker.com/engine/reference/commandline/cli/)

---

**Category:** Development Tools  
**Status:** ✅ Active  
**Requires Auth:** No
