# ⬡ CloudOps Insight — DevOps Pipeline Visualizer

> A modern, production-grade DevOps dashboard that simulates a complete CI/CD pipeline — from code commit to deployment on Azure Web App. Built with React, containerized with Docker, and deployed via Azure DevOps.

[![Azure DevOps Pipeline](https://img.shields.io/badge/Azure_DevOps-Pipeline-0078D4?logo=azure-devops)](https://dev.azure.com)
[![Docker](https://img.shields.io/badge/Docker-Multi--stage-2496ED?logo=docker)](https://hub.docker.com)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🎯 Project Overview

**CloudOps Insight** is an internship evaluation project demonstrating hands-on knowledge of:

| Domain | Technologies |
|---|---|
| Frontend | React 18, Vite, CSS-in-JS |
| Containerization | Docker (multi-stage), docker-compose |
| Cloud Platform | Microsoft Azure (Web App, ACR, Monitor) |
| CI/CD | Azure DevOps YAML Pipelines |
| Infrastructure | Terraform, Ansible |
| Version Control | Git (feature branch strategy) |
| Orchestration | Kubernetes (K8s manifests) |
| Scripting | Bash, Python, PowerShell |
| Build Tools | npm, Maven |
| Project Management | Jira, Agile/Scrum |

---

## ✨ Features

- **🔁 Pipeline Simulator** — Animate the complete CI/CD flow (Code → Build → Test → Docker → Deploy) with real-time progress
- **📟 Log Terminal** — Terminal-style streaming log viewer with color-coded log levels and filter support  
- **📊 Metrics Panel** — Live system monitoring (CPU, Memory, Disk, Network) with sparkline charts
- **🧰 Tools Grid** — Interactive DevOps tools showcase (12 tools) with detailed role explanations
- **♾️ CI/CD Lifecycle** — Visual 8-phase DevOps infinity loop (Plan → Code → Build → Test → Release → Deploy → Operate → Monitor)
- **🌙 Dark Theme** — Professional dark dashboard with cyan accent system

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+
- Docker (optional for container testing)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/cloudops-insight.git
cd cloudops-insight

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# → App running at http://localhost:3000
```

### Build for Production

```bash
npm run build
# → dist/ folder contains static files
```

### Docker Local Test

```bash
# Build the image
docker build -t cloudops-insight:local .

# Run it
docker run -p 8080:80 cloudops-insight:local
# → App running at http://localhost:8080

# Or use docker-compose
docker compose up --build
```

---

## 🏗️ Project Structure

```
cloudops-insight/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation + live clock + status
│   │   ├── PipelineVisualizer.jsx  # ★ Main feature: animated pipeline
│   │   ├── LogTerminal.jsx     # Terminal-style log viewer
│   │   ├── MetricsPanel.jsx    # CPU/Memory/Network monitoring
│   │   ├── ToolsGrid.jsx       # DevOps tools showcase
│   │   ├── CICDLifecycle.jsx   # 8-phase DevOps infinity loop
│   │   └── StatusBar.jsx       # Bottom status bar
│   ├── hooks/
│   │   └── usePipelineSimulation.js  # Pipeline state management
│   ├── utils/
│   │   └── mockData.js         # Simulated pipeline & metrics data
│   ├── App.jsx                 # Application shell
│   ├── main.jsx                # React entry point
│   └── index.css               # Global design tokens
├── Dockerfile                  # Multi-stage Docker build
├── nginx.conf                  # nginx config (SPA routing + caching)
├── docker-compose.yml          # Local container testing
├── azure-pipelines.yml         # ★ Azure DevOps CI/CD pipeline
├── .dockerignore
├── .gitignore
└── package.json
```

---

## 🔄 CI/CD Pipeline

The Azure DevOps pipeline (`azure-pipelines.yml`) has 3 stages:

```
git push main
    │
    ▼
┌─────────────────────────────────────┐
│  Stage 1: CI                        │
│  ✓ npm ci (cached)                  │
│  ✓ ESLint (code quality)            │
│  ✓ Jest + coverage report           │
│  ✓ Vite production build            │
│  ✓ Publish artifact                 │
└─────────────────┬───────────────────┘
                  │ (main branch only)
                  ▼
┌─────────────────────────────────────┐
│  Stage 2: Docker                    │
│  ✓ ACR login                        │
│  ✓ Multi-stage docker build         │
│  ✓ Trivy security scan              │
│  ✓ Push versioned + latest tags     │
└─────────────────┬───────────────────┘
                  │
                  ▼
┌─────────────────────────────────────┐
│  Stage 3: Deploy                    │
│  ✓ Deploy to Azure Web App          │
│  ✓ Health check (5 retries)         │
│  ✓ Rollback on failure              │
└─────────────────────────────────────┘
```

---

## 🌿 Git Branching Strategy

```
main            ←── production (protected)
  │
  └── develop   ←── integration branch
        │
        ├── feature/pipeline-visualizer
        ├── feature/metrics-panel
        ├── hotfix/navbar-crash
        └── release/v1.0.0
```

**Rules:**
- `main` — protected. Requires PR + 1 reviewer. Pipeline must pass.
- `develop` — integration. Daily merges from features.
- `feature/*` — created per Jira ticket. Deleted after merge.
- `hotfix/*` — emergency fixes. Merged to both `main` and `develop`.

---

## ☁️ Azure Setup

### 1. Create Resources (Azure CLI)

```bash
# Login
az login

# Create Resource Group
az group create --name rg-cloudops-insight --location eastus2

# Create Azure Container Registry
az acr create \
  --resource-group rg-cloudops-insight \
  --name cloudopsinsight \
  --sku Basic \
  --admin-enabled true

# Create App Service Plan (Linux)
az appservice plan create \
  --name asp-cloudops-insight \
  --resource-group rg-cloudops-insight \
  --sku B1 \
  --is-linux

# Create Web App for Containers
az webapp create \
  --resource-group rg-cloudops-insight \
  --plan asp-cloudops-insight \
  --name cloudops-insight-prod \
  --deployment-container-image-name cloudopsinsight.azurecr.io/cloudops-insight:latest
```

### 2. Connect ACR to Web App

```bash
# Get ACR credentials
az acr credential show --name cloudopsinsight

# Configure Web App to pull from ACR
az webapp config container set \
  --name cloudops-insight-prod \
  --resource-group rg-cloudops-insight \
  --docker-custom-image-name cloudopsinsight.azurecr.io/cloudops-insight:latest \
  --docker-registry-server-url https://cloudopsinsight.azurecr.io \
  --docker-registry-server-user <username> \
  --docker-registry-server-password <password>
```

### 3. Azure DevOps Setup

1. Go to **Azure DevOps → Project Settings → Service Connections**
2. Add **Docker Registry** connection → Name: `acr-cloudops-insight`
3. Add **Azure Resource Manager** connection → Name: `azure-cloudops-subscription`
4. Go to **Pipelines → Library** and add variable group with ACR_NAME, AZURE_WEBAPP_NAME

---

## 🗺️ Architecture Diagram

```
Developer → Git Push → Azure DevOps
                            │
                 ┌──────────▼──────────┐
                 │   CI Stage          │
                 │   npm ci + lint     │
                 │   Jest tests        │
                 │   Vite build        │
                 └──────────┬──────────┘
                            │
                 ┌──────────▼──────────┐
                 │   Docker Stage      │
                 │   Multi-stage build │
                 │   Trivy scan        │
                 │   Push to ACR ──────┼──→ Azure Container Registry
                 └──────────┬──────────┘         (cloudopsinsight.azurecr.io)
                            │                              │
                 ┌──────────▼──────────┐                  │
                 │   Deploy Stage      │                  │
                 │   Azure Web App ◄───┼──────────────────┘
                 │   Health Check      │
                 └─────────────────────┘
                            │
                 ┌──────────▼──────────┐
                 │   Live App          │
                 │   cloudops-insight- │
                 │   prod.azurewebsites│
                 │   .net              │
                 └─────────────────────┘
```

---

## 🔧 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `ACR_NAME` | Azure Container Registry name | `cloudopsinsight` |
| `AZURE_WEBAPP_NAME` | Azure Web App name | `cloudops-insight-prod` |
| `IMAGE_NAME` | Docker image name | `cloudops-insight` |
| `RESOURCE_GROUP` | Azure Resource Group | `rg-cloudops-insight` |

> ⚠️ Never commit real credentials. Use Azure DevOps Variable Groups with secret variables for passwords and tokens.

---

## 🎓 Learning Outcomes Demonstrated

1. **Linux** — Base OS for Docker containers, shell commands in pipeline
2. **Python** — Helper scripts, metric generation, automation
3. **Shell Scripting** — Health checks, deployment scripts in pipeline
4. **Azure** — ACR, Web App, App Service Plan, Azure Monitor
5. **Cloud Computing** — Container-based deployment, managed services
6. **SDLC** — Full 8-phase DevOps lifecycle visualization
7. **Git & GitHub** — Feature branch strategy, PR workflow
8. **CI/CD** — 3-stage Azure DevOps YAML pipeline
9. **Jenkins** — Pipeline concepts modeled (declarative syntax)
10. **Ansible** — Configuration management concepts shown
11. **Docker** — Multi-stage Dockerfile, docker-compose
12. **Maven** — Build lifecycle concepts (npm parallel)
13. **Kubernetes** — Orchestration concepts, cluster metrics
14. **Jira** — Sprint planning, ticket → branch → PR workflow
15. **Terraform** — IaC concepts for Azure provisioning
16. **PowerShell** — Azure CLI alternatives, Windows automation
17. **Azure DevOps** — YAML pipelines, service connections, artifacts

---

## 👨‍💻 Author

**[Your Name]** — B.Tech CSE Final Year  
Internship Project | [College Name] | [Year]

---

## 📄 License

MIT © [Your Name]
