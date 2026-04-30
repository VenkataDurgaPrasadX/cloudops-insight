/* ═══════════════════════════════════════════
   Mock Data & Simulation Logic
   ═══════════════════════════════════════════ */

export const PIPELINE_STAGES = [
  {
    id: 'code',
    label: 'Code Commit',
    icon: '⌥',
    description: 'Source code pushed to GitHub',
    tool: 'Git + GitHub',
    color: '#2f81f7',
    duration: 1200,
    logs: [
      '[GIT] Commit detected: feat/add-pipeline-ui (abc1234)',
      '[GIT] Branch: feature/dashboard → main',
      '[GIT] Files changed: 14 | Insertions: 342 | Deletions: 28',
      '[WEBHOOK] Azure DevOps trigger received',
      '[TRIGGER] Pipeline #47 queued successfully',
    ],
  },
  {
    id: 'build',
    label: 'Build',
    icon: '⚙',
    description: 'Maven / Node build process',
    tool: 'Maven + Node 18',
    color: '#a371f7',
    duration: 3500,
    logs: [
      '[BUILD] Node.js 18.x environment initialized',
      '[BUILD] Running: npm ci --prefer-offline',
      '[BUILD] Installing 847 packages...',
      '[BUILD] Packages installed in 18.3s',
      '[BUILD] Running: npm run build',
      '[VITE] Building for production...',
      '[VITE] Transforming 43 modules...',
      '[VITE] dist/index.html                  0.48 kB',
      '[VITE] dist/assets/index-3d4f8c.css    24.17 kB',
      '[VITE] dist/assets/index-7a2b1e.js    148.92 kB',
      '[BUILD] Build completed in 14.7s ✓',
    ],
  },
  {
    id: 'test',
    label: 'Test',
    icon: '✓',
    description: 'Unit tests, lint, security scan',
    tool: 'Jest + ESLint',
    color: '#e3b341',
    duration: 4200,
    logs: [
      '[TEST] Starting test suite...',
      '[LINT] ESLint: Scanning 43 files...',
      '[LINT] No linting errors found ✓',
      '[TEST] Running: jest --coverage --ci',
      '[TEST] PASS src/components/Header.test.jsx',
      '[TEST] PASS src/components/Pipeline.test.jsx',
      '[TEST] PASS src/utils/mockData.test.js',
      '[TEST] Test Suites: 8 passed, 8 total',
      '[TEST] Tests: 47 passed, 47 total',
      '[TEST] Coverage: 94.3% statements ✓',
      '[SECURITY] OWASP dependency check: 0 vulnerabilities',
    ],
  },
  {
    id: 'docker',
    label: 'Dockerize',
    icon: '◈',
    description: 'Build and push Docker image to ACR',
    tool: 'Docker + ACR',
    color: '#00d4ff',
    duration: 5000,
    logs: [
      '[DOCKER] Building image: cloudopsinsight.azurecr.io/cloudops-insight:latest',
      '[DOCKER] Stage 1/2: node:18-alpine (builder)',
      '[DOCKER] Copying source files...',
      '[DOCKER] Running npm ci && npm run build',
      '[DOCKER] Stage 2/2: nginx:alpine (runner)',
      '[DOCKER] Copying dist/ to nginx html dir',
      '[DOCKER] Copying nginx.conf',
      '[DOCKER] Image size: 47.3 MB (optimized)',
      '[ACR] Authenticating with Azure Container Registry...',
      '[ACR] Pushing: cloudopsinsight.azurecr.io/cloudops-insight:1.0.47',
      '[ACR] Pushing: cloudopsinsight.azurecr.io/cloudops-insight:latest',
      '[ACR] Image pushed successfully ✓',
    ],
  },
  {
    id: 'deploy',
    label: 'Deploy',
    icon: '⬡',
    description: 'Rolling deploy to Azure Web App',
    tool: 'Azure Web App',
    color: '#3fb950',
    duration: 3800,
    logs: [
      '[DEPLOY] Target: Azure Web App → cloudops-insight-prod',
      '[DEPLOY] Region: East US 2',
      '[DEPLOY] Strategy: Rolling update (zero downtime)',
      '[DEPLOY] Pulling image from ACR...',
      '[DEPLOY] Stopping old container instance...',
      '[DEPLOY] Starting new container: cloudops-insight:1.0.47',
      '[HEALTH] Health check: GET /health → 200 OK',
      '[HEALTH] Response time: 142ms ✓',
      '[DEPLOY] Swap complete. Traffic routed to new instance.',
      '[DEPLOY] Previous image retained for rollback.',
      '[DEPLOY] Deployment #47 SUCCESSFUL ✓',
      '[NOTIFY] Slack notification sent to #devops-alerts',
    ],
  },
]

export const DEVOPS_TOOLS = [
  { name: 'Docker',       icon: '◈', color: '#00d4ff', category: 'Containerization', status: 'active',  desc: 'Container runtime & image registry' },
  { name: 'Kubernetes',   icon: '⬡', color: '#3fb950', category: 'Orchestration',    status: 'active',  desc: 'Container orchestration at scale' },
  { name: 'Jenkins',      icon: '⚙', color: '#e3b341', category: 'CI/CD',            status: 'active',  desc: 'Automation server for pipelines' },
  { name: 'Ansible',      icon: '▣', color: '#f85149', category: 'IaC',              status: 'active',  desc: 'Agentless configuration management' },
  { name: 'Terraform',    icon: '◇', color: '#a371f7', category: 'IaC',              status: 'active',  desc: 'Infrastructure as Code provisioning' },
  { name: 'Azure DevOps', icon: '⬖', color: '#2f81f7', category: 'CI/CD',            status: 'active',  desc: 'End-to-end DevOps platform' },
  { name: 'Git',          icon: '⌥', color: '#f0883e', category: 'VCS',              status: 'active',  desc: 'Distributed version control' },
  { name: 'Maven',        icon: '◉', color: '#3fb950', category: 'Build',            status: 'active',  desc: 'Java build automation & dependency' },
  { name: 'Python',       icon: '⟁', color: '#00d4ff', category: 'Scripting',        status: 'active',  desc: 'Automation & tooling language' },
  { name: 'Linux',        icon: '◑', color: '#e3b341', category: 'OS',               status: 'active',  desc: 'Foundation of DevOps ecosystem' },
  { name: 'PowerShell',   icon: '▷', color: '#a371f7', category: 'Scripting',        status: 'active',  desc: 'Windows automation & Azure CLI' },
  { name: 'Jira',         icon: '◫', color: '#2f81f7', category: 'Planning',         status: 'idle',    desc: 'Agile project & issue tracking' },
]

export const SYSTEM_METRICS = {
  cpu:    { label: 'CPU Usage',     value: 34, unit: '%',  color: '#2f81f7' },
  memory: { label: 'Memory',        value: 62, unit: '%',  color: '#a371f7' },
  disk:   { label: 'Disk I/O',      value: 18, unit: '%',  color: '#3fb950' },
  network:{ label: 'Network',       value: 47, unit: 'MB/s', color: '#00d4ff' },
}

export const CICD_PHASES = [
  { phase: 'Plan',      tools: 'Jira + Confluence',       icon: '◫', color: '#2f81f7' },
  { phase: 'Code',      tools: 'VS Code + Git',           icon: '⌥', color: '#a371f7' },
  { phase: 'Build',     tools: 'Maven + npm',             icon: '⚙', color: '#e3b341' },
  { phase: 'Test',      tools: 'Jest + SonarQube',        icon: '✓', color: '#3fb950' },
  { phase: 'Release',   tools: 'Semantic Versioning',     icon: '◷', color: '#00d4ff' },
  { phase: 'Deploy',    tools: 'Azure DevOps + Docker',   icon: '⬡', color: '#f0883e' },
  { phase: 'Operate',   tools: 'Azure Monitor',           icon: '◉', color: '#f85149' },
  { phase: 'Monitor',   tools: 'Grafana + Prometheus',    icon: '▣', color: '#a371f7' },
]

export function generateMetricNoise(base, variance = 8) {
  return Math.max(2, Math.min(98, base + (Math.random() - 0.5) * variance))
}
