/* ═══════════════════════════════════════════
   DevOps Tools Grid
   Interactive showcase of all DevOps tools
   with categories, descriptions, status
   ═══════════════════════════════════════════ */

import { useState } from 'react'
import { DEVOPS_TOOLS } from '../utils/mockData'

const CATEGORIES = ['All', 'CI/CD', 'Containerization', 'Orchestration', 'IaC', 'Build', 'Scripting', 'VCS', 'OS', 'Planning']

function ToolCard({ tool, isSelected, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => onClick(tool)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...cardStyles.card,
        border: isSelected
          ? `1px solid ${tool.color}80`
          : hovered
          ? `1px solid var(--border-mid)`
          : `1px solid var(--border-dim)`,
        background: isSelected
          ? `${tool.color}10`
          : hovered
          ? 'var(--bg-hover)'
          : 'var(--bg-elevated)',
        transform: hovered || isSelected ? 'translateY(-2px)' : 'none',
        boxShadow: isSelected
          ? `0 4px 20px ${tool.color}20`
          : hovered
          ? '0 4px 16px rgba(0,0,0,0.3)'
          : 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
    >
      {/* Icon */}
      <div style={{
        ...cardStyles.iconWrap,
        background: `${tool.color}15`,
        border: `1px solid ${tool.color}30`,
        color: tool.color,
        boxShadow: (hovered || isSelected) ? `0 0 12px ${tool.color}30` : 'none',
      }}>
        {tool.icon}
      </div>

      {/* Name + Category */}
      <div style={cardStyles.nameRow}>
        <span style={cardStyles.name}>{tool.name}</span>
        <span style={{
          ...cardStyles.status,
          color: tool.status === 'active' ? 'var(--green)' : 'var(--text-tertiary)',
          background: tool.status === 'active' ? 'var(--green-dim)' : 'var(--bg-surface)',
        }}>
          {tool.status === 'active' ? '●' : '○'}
        </span>
      </div>

      <span style={cardStyles.category}>{tool.category}</span>
      <span style={cardStyles.desc}>{tool.desc}</span>
    </div>
  )
}

function ToolDetail({ tool, onClose }) {
  if (!tool) return null

  const toolDetails = {
    Docker:       { version: '24.0.5',  port: 'N/A', docs: 'docs.docker.com' },
    Kubernetes:   { version: '1.28.0',  port: '6443', docs: 'kubernetes.io/docs' },
    Jenkins:      { version: '2.421',   port: '8080', docs: 'jenkins.io/doc' },
    Ansible:      { version: '2.15.3',  port: 'N/A',  docs: 'docs.ansible.com' },
    Terraform:    { version: '1.6.0',   port: 'N/A',  docs: 'registry.terraform.io' },
    'Azure DevOps': { version: 'SaaS',  port: '443',  docs: 'learn.microsoft.com' },
    Git:          { version: '2.42.0',  port: 'N/A',  docs: 'git-scm.com/doc' },
    Maven:        { version: '3.9.4',   port: 'N/A',  docs: 'maven.apache.org' },
    Python:       { version: '3.11.5',  port: 'N/A',  docs: 'docs.python.org' },
    Linux:        { version: 'Ubuntu 22.04', port: 'N/A', docs: 'ubuntu.com/docs' },
    PowerShell:   { version: '7.3.7',   port: '5985', docs: 'learn.microsoft.com/powershell' },
    Jira:         { version: 'Cloud',   port: '443',  docs: 'support.atlassian.com' },
  }

  const detail = toolDetails[tool.name] || {}

  return (
    <div style={detailStyles.overlay} onClick={onClose}>
      <div style={{ ...detailStyles.panel, border: `1px solid ${tool.color}50` }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={detailStyles.close}>✕</button>

        <div style={detailStyles.header}>
          <div style={{ ...detailStyles.bigIcon, color: tool.color, background: `${tool.color}15`, border: `1px solid ${tool.color}30` }}>
            {tool.icon}
          </div>
          <div>
            <div style={{ ...detailStyles.bigName, color: tool.color }}>{tool.name}</div>
            <div style={detailStyles.bigCategory}>{tool.category}</div>
          </div>
        </div>

        <p style={detailStyles.bigDesc}>{tool.desc}</p>

        <div style={detailStyles.meta}>
          {[
            ['Version',  detail.version || 'Latest'],
            ['Port',     detail.port    || 'N/A'],
            ['Status',   tool.status === 'active' ? 'Active' : 'Standby'],
            ['Docs',     detail.docs    || 'See official docs'],
          ].map(([label, value]) => (
            <div key={label} style={detailStyles.metaItem}>
              <span style={detailStyles.metaLabel}>{label}</span>
              <span style={detailStyles.metaValue}>{value}</span>
            </div>
          ))}
        </div>

        <div style={{ ...detailStyles.useCase }}>
          <div style={detailStyles.useCaseTitle}>Role in This Project</div>
          <div style={detailStyles.useCaseText}>
            {getRoleInProject(tool.name)}
          </div>
        </div>
      </div>
    </div>
  )
}

function getRoleInProject(name) {
  const roles = {
    Docker: 'Multi-stage Dockerfile builds the React app with Node.js and serves it with nginx. Image is pushed to Azure Container Registry.',
    Kubernetes: 'Illustrates container orchestration concepts. Production deployments use K8s manifests for scaling and self-healing.',
    Jenkins: 'Classic CI/CD automation server. Pipeline stages are modeled after Jenkins declarative pipeline syntax.',
    Ansible: 'Configuration management — automates server setup, package installation, and deployment configuration.',
    Terraform: 'Provisions Azure infrastructure (Resource Group, ACR, App Service Plan, Web App) as code.',
    'Azure DevOps': 'Hosts the YAML CI/CD pipeline that triggers on git push, builds Docker image, pushes to ACR, and deploys to Azure Web App.',
    Git: 'Feature branch strategy: feature/* → develop → main. Branch protection rules and PRs enforced.',
    Maven: 'Build automation for Java projects. npm is used for React. Both demonstrate build lifecycle concepts.',
    Python: 'Helper scripts for deployment automation, health checks, and monitoring data generation.',
    Linux: 'The foundation OS for all containers and CI agents. Shell scripting handles automation tasks.',
    PowerShell: 'Azure CLI and ARM template deployments, Azure DevOps REST API calls for pipeline triggers.',
    Jira: 'Sprint planning and issue tracking. Each pipeline run links to a Jira ticket via commit message convention.',
  }
  return roles[name] || 'Core component of the DevOps ecosystem visualized in this dashboard.'
}

function ToolsGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedTool, setSelectedTool] = useState(null)

  const filtered = activeCategory === 'All'
    ? DEVOPS_TOOLS
    : DEVOPS_TOOLS.filter(t => t.category === activeCategory)

  return (
    <section style={gridStyles.section}>
      {/* Header */}
      <div style={gridStyles.header}>
        <div>
          <h3 style={gridStyles.title}>
            <span style={{ color: 'var(--purple)' }}>▣</span>
            DevOps Tools Stack
          </h3>
          <p style={gridStyles.sub}>
            {DEVOPS_TOOLS.filter(t => t.status === 'active').length} tools active · Click any tool to explore its role
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div style={gridStyles.catFilter}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              ...gridStyles.catBtn,
              ...(activeCategory === cat ? gridStyles.catBtnActive : {}),
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div style={gridStyles.grid}>
        {filtered.map(tool => (
          <ToolCard
            key={tool.name}
            tool={tool}
            isSelected={selectedTool?.name === tool.name}
            onClick={setSelectedTool}
          />
        ))}
      </div>

      {/* Tool Detail Modal */}
      {selectedTool && (
        <ToolDetail tool={selectedTool} onClose={() => setSelectedTool(null)} />
      )}
    </section>
  )
}

const gridStyles = {
  section: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-xl)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px',
  },
  sub: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-tertiary)',
  },
  catFilter: {
    display: 'flex',
    gap: '4px',
    flexWrap: 'wrap',
  },
  catBtn: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-secondary)',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-sm)',
    padding: '5px 12px',
    cursor: 'pointer',
    transition: 'all var(--transition)',
  },
  catBtnActive: {
    color: 'var(--purple)',
    background: 'var(--purple-dim)',
    borderColor: 'rgba(163,113,247,0.4)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '12px',
  },
}

const cardStyles = {
  card: {
    borderRadius: 'var(--radius-lg)',
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  iconWrap: {
    width: '38px',
    height: '38px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontFamily: 'var(--font-mono)',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },
  nameRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontFamily: 'var(--font-display)',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  status: {
    fontSize: '12px',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  category: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  desc: {
    fontSize: '11px',
    color: 'var(--text-secondary)',
    lineHeight: 1.4,
  },
}

const detailStyles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(8, 12, 20, 0.85)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    animation: 'fadeIn 0.2s ease',
  },
  panel: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius-xl)',
    padding: '28px',
    width: '420px',
    maxWidth: '90vw',
    position: 'relative',
    animation: 'fadeInUp 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  close: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    color: 'var(--text-secondary)',
    width: '28px',
    height: '28px',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
  },
  header: {
    display: 'flex',
    gap: '14px',
    alignItems: 'center',
  },
  bigIcon: {
    width: '52px',
    height: '52px',
    borderRadius: 'var(--radius-lg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontFamily: 'var(--font-mono)',
    flexShrink: 0,
  },
  bigName: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: '700',
    lineHeight: 1.2,
  },
  bigCategory: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  bigDesc: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  meta: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  },
  metaItem: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  metaLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  metaValue: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    color: 'var(--text-primary)',
    fontWeight: '500',
  },
  useCase: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '14px',
  },
  useCaseTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  useCaseText: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
}

export default ToolsGrid
