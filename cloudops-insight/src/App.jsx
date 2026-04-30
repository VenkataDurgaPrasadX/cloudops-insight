/* ═══════════════════════════════════════════
   CloudOps Insight – App Shell
   Main layout and component composition
   ═══════════════════════════════════════════ */

import Header         from './components/Header.jsx'
import PipelineVisualizer from './components/PipelineVisualizer.jsx'
import LogTerminal    from './components/LogTerminal.jsx'
import MetricsPanel   from './components/MetricsPanel.jsx'
import ToolsGrid      from './components/ToolsGrid.jsx'
import CICDLifecycle  from './components/CICDLifecycle.jsx'
import StatusBar      from './components/StatusBar.jsx'
import { usePipelineSimulation } from './hooks/usePipelineSimulation.js'

function App() {
  const {
    isRunning,
    stageStates,
    currentStage,
    logs,
    buildNumber,
    lastBuildTime,
    pipelineResult,
    runPipeline,
    resetPipeline,
    appendLog,
  } = usePipelineSimulation()

  const handleClearLogs = () => {
    // reset logs only (not pipeline state)
    appendLog && void 0  // no-op, clearing via parent
    window.__clearLogs?.()
  }

  return (
    <div style={appStyles.root} className="grid-bg">
      {/* ── Top Navigation ── */}
      <Header
        buildNumber={buildNumber}
        lastBuildTime={lastBuildTime}
        isRunning={isRunning}
        pipelineResult={pipelineResult}
      />

      {/* ── Main Scrollable Content ── */}
      <main style={appStyles.main}>
        {/* Hero Banner */}
        <div style={appStyles.heroBanner}>
          <div style={appStyles.heroText}>
            <h1 style={appStyles.heroTitle}>
              DevOps Pipeline Visualizer
            </h1>
            <p style={appStyles.heroSub}>
              End-to-end CI/CD simulation · Azure DevOps · Docker · Kubernetes · Terraform
            </p>
          </div>
          <div style={appStyles.heroStats}>
            {[
              { label: 'Deployments Today', value: '12', color: 'var(--cyan)' },
              { label: 'Success Rate',      value: '98.3%', color: 'var(--green)' },
              { label: 'Avg Build Time',    value: '4m 18s', color: 'var(--amber)' },
              { label: 'Active Services',   value: '8',     color: 'var(--purple)' },
            ].map(({ label, value, color }) => (
              <div key={label} style={appStyles.heroStat}>
                <span style={{ ...appStyles.heroStatVal, color }}>{value}</span>
                <span style={appStyles.heroStatLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Pipeline Visualizer (Full Width) ── */}
        <PipelineVisualizer
          stageStates={stageStates}
          currentStage={currentStage}
          isRunning={isRunning}
          pipelineResult={pipelineResult}
          onRun={runPipeline}
          onReset={resetPipeline}
          buildNumber={buildNumber}
        />

        {/* ── Two Column: Logs + Metrics ── */}
        <div style={appStyles.twoCol}>
          <div style={{ flex: '1 1 60%', minWidth: 0 }}>
            <LogTerminal
              logs={logs}
              onClear={resetPipeline}
              isRunning={isRunning}
            />
          </div>
          <div style={{ flex: '1 1 36%', minWidth: '280px' }}>
            <MetricsPanel />
          </div>
        </div>

        {/* ── CI/CD Lifecycle ── */}
        <CICDLifecycle />

        {/* ── DevOps Tools Grid ── */}
        <ToolsGrid />

        {/* ── Architecture Note ── */}
        <div style={appStyles.archNote}>
          <div style={appStyles.archIcon}>⬡</div>
          <div>
            <div style={appStyles.archTitle}>Production Architecture</div>
            <div style={appStyles.archDesc}>
              React → Vite build → Multi-stage Docker (node:18-alpine + nginx:alpine) → 
              Azure Container Registry → Azure DevOps YAML Pipeline → 
              Azure Web App for Containers (Zero-downtime rolling deploy)
            </div>
          </div>
        </div>
      </main>

      {/* ── Bottom Status Bar ── */}
      <StatusBar
        buildNumber={buildNumber}
        lastBuildTime={lastBuildTime}
        isRunning={isRunning}
      />
    </div>
  )
}

const appStyles = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    background: 'var(--bg-base)',
  },
  main: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    maxWidth: '1600px',
    width: '100%',
    margin: '0 auto',
    boxSizing: 'border-box',
  },
  heroBanner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: '24px',
    flexWrap: 'wrap',
    paddingBottom: '4px',
    animation: 'fadeInUp 0.5s ease',
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  heroTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '28px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.01em',
    lineHeight: 1.2,
  },
  heroSub: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.02em',
  },
  heroStats: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
  },
  heroStat: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    alignItems: 'flex-end',
  },
  heroStatVal: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: '700',
    lineHeight: 1,
  },
  heroStatLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  twoCol: {
    display: 'flex',
    gap: '20px',
    alignItems: 'stretch',
    flexWrap: 'wrap',
  },
  archNote: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-xl)',
    padding: '18px 22px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    borderLeft: '3px solid var(--cyan)',
  },
  archIcon: {
    fontFamily: 'var(--font-mono)',
    fontSize: '20px',
    color: 'var(--cyan)',
    flexShrink: 0,
    marginTop: '2px',
  },
  archTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '5px',
  },
  archDesc: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
}

export default App
