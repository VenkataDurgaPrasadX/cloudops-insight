/* ═══════════════════════════════════════════
   CI/CD Lifecycle Visualization
   Shows the 8-phase DevOps infinity loop
   with tools for each phase
   ═══════════════════════════════════════════ */

import { useState } from 'react'
import { CICD_PHASES } from '../utils/mockData'

function PhaseCard({ phase, index, isActive, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => onClick(index)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.phaseCard,
        border: isActive
          ? `1px solid ${phase.color}60`
          : `1px solid var(--border-dim)`,
        background: isActive
          ? `${phase.color}10`
          : hovered ? 'var(--bg-hover)' : 'var(--bg-elevated)',
        transform: (hovered || isActive) ? 'translateY(-2px)' : 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
    >
      <div style={styles.phaseNum}>{String(index + 1).padStart(2, '0')}</div>
      <div style={{
        ...styles.phaseIcon,
        color: phase.color,
        background: `${phase.color}15`,
      }}>
        {phase.icon}
      </div>
      <div style={styles.phaseName}>{phase.phase}</div>
      <div style={styles.phaseTools}>{phase.tools}</div>

      {isActive && (
        <div style={{ ...styles.activeMarker, background: phase.color }} />
      )}
    </div>
  )
}

function CICDLifecycle() {
  const [activePhase, setActivePhase] = useState(null)

  const handlePhase = (idx) => {
    setActivePhase(prev => prev === idx ? null : idx)
  }

  const active = activePhase !== null ? CICD_PHASES[activePhase] : null

  const SDLC_EXPLANATION = {
    Plan:    { what: 'Define requirements and scope', how: 'Create user stories in Jira. Break epics into sprints. Define acceptance criteria.', output: 'Sprint backlog, user stories, definition of done' },
    Code:    { what: 'Write and review code', how: 'Create feature branches from develop. Write code locally. Open PR for code review.', output: 'Feature branch, code review, merged PR' },
    Build:   { what: 'Compile and package the app', how: 'Maven for Java (mvn package). npm for Node.js (npm run build). Vite builds React → dist/folder.', output: 'Build artifacts, dist folder, JAR/WAR files' },
    Test:    { what: 'Validate code quality', how: 'Jest unit tests. ESLint static analysis. SonarQube code quality. OWASP security scan.', output: 'Test report, coverage %, quality gate result' },
    Release: { what: 'Version and tag the release', how: 'Semantic versioning (MAJOR.MINOR.PATCH). Git tags. Changelog generation. Release notes.', output: 'Git tag, release notes, Docker image tag' },
    Deploy:  { what: 'Push to production', how: 'Docker image pushed to ACR. Azure DevOps pipeline deploys to Azure Web App. Rolling update.', output: 'Running container, live URL, deployment record' },
    Operate: { what: 'Keep the system running', how: 'Azure Monitor alerts. App Service scaling rules. Container restart policies. Backup schedules.', output: 'Uptime metrics, incident logs, scaling events' },
    Monitor: { what: 'Observe and improve', how: 'Grafana dashboards. Prometheus metrics. Azure Application Insights. Log Analytics.', output: 'Dashboards, SLA reports, performance trends' },
  }

  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>
            <span style={{ color: 'var(--amber)' }}>⬖</span>
            CI/CD Lifecycle (DevOps Infinity Loop)
          </h3>
          <p style={styles.sub}>
            The 8 phases of modern software delivery — click any phase to learn more
          </p>
        </div>
        <div style={styles.loopBadge}>∞ DevOps</div>
      </div>

      {/* Phases Grid */}
      <div style={styles.phasesGrid}>
        {CICD_PHASES.map((phase, idx) => (
          <PhaseCard
            key={phase.phase}
            phase={phase}
            index={idx}
            isActive={activePhase === idx}
            onClick={handlePhase}
          />
        ))}
      </div>

      {/* Flow arrows between phases */}
      <div style={styles.flowLine}>
        {CICD_PHASES.map((phase, idx) => (
          <div key={idx} style={styles.flowStep}>
            <div style={{ ...styles.flowDot, background: phase.color }} />
            {idx < CICD_PHASES.length - 1 && (
              <div style={styles.flowArrow}>→</div>
            )}
            {idx === CICD_PHASES.length - 1 && (
              <div style={{ ...styles.flowArrow, color: 'var(--cyan)' }}>↺</div>
            )}
          </div>
        ))}
      </div>

      {/* Active Phase Detail */}
      {active && (
        <div style={{
          ...styles.detail,
          border: `1px solid ${active.color}40`,
          background: `${active.color}08`,
          animation: 'fadeInUp 0.3s ease',
        }}>
          <div style={styles.detailHeader}>
            <span style={{ ...styles.detailPhase, color: active.color }}>
              {active.icon} {active.phase}
            </span>
            <span style={styles.detailTools}>{active.tools}</span>
          </div>
          <div style={styles.detailGrid}>
            {Object.entries(SDLC_EXPLANATION[active.phase] || {}).map(([key, val]) => (
              <div key={key} style={styles.detailItem}>
                <div style={styles.detailKey}>{key.toUpperCase()}</div>
                <div style={styles.detailVal}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SDLC Summary */}
      <div style={styles.summaryBar}>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Methodology</span>
          <span style={styles.summaryValue}>Agile / Scrum</span>
        </div>
        <div style={styles.summaryDivider} />
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Sprint Length</span>
          <span style={styles.summaryValue}>2 Weeks</span>
        </div>
        <div style={styles.summaryDivider} />
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Deploy Frequency</span>
          <span style={styles.summaryValue}>Multiple/day</span>
        </div>
        <div style={styles.summaryDivider} />
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>MTTR</span>
          <span style={{ ...styles.summaryValue, color: 'var(--green)' }}>{'< 1 hour'}</span>
        </div>
        <div style={styles.summaryDivider} />
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Change Failure Rate</span>
          <span style={{ ...styles.summaryValue, color: 'var(--green)' }}>{'< 5%'}</span>
        </div>
      </div>
    </section>
  )
}

const styles = {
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
  loopBadge: {
    fontFamily: 'var(--font-display)',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--cyan)',
    background: 'var(--cyan-dim)',
    border: '1px solid var(--border-bright)',
    borderRadius: 'var(--radius-md)',
    padding: '6px 14px',
    flexShrink: 0,
  },
  phasesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(8, 1fr)',
    gap: '8px',
  },
  phaseCard: {
    borderRadius: 'var(--radius-md)',
    padding: '12px 8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    position: 'relative',
    overflow: 'hidden',
    textAlign: 'center',
  },
  phaseNum: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.08em',
    alignSelf: 'flex-start',
  },
  phaseIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    fontFamily: 'var(--font-mono)',
  },
  phaseName: {
    fontFamily: 'var(--font-display)',
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  phaseTools: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    lineHeight: 1.3,
    textAlign: 'center',
  },
  activeMarker: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '2px',
    borderRadius: '0 0 4px 4px',
  },
  flowLine: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0',
    overflow: 'hidden',
  },
  flowStep: {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  flowDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  flowArrow: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--border-mid)',
    flex: 1,
    textAlign: 'center',
  },
  detail: {
    borderRadius: 'var(--radius-lg)',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  detailHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailPhase: {
    fontFamily: 'var(--font-display)',
    fontSize: '15px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  detailTools: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-secondary)',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },
  detailItem: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  detailKey: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.08em',
  },
  detailVal: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    lineHeight: 1.4,
  },
  summaryBar: {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-lg)',
    padding: '14px 20px',
    gap: '20px',
    flexWrap: 'wrap',
  },
  summaryItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    flex: 1,
    minWidth: '100px',
  },
  summaryLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  summaryValue: {
    fontFamily: 'var(--font-display)',
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--cyan)',
  },
  summaryDivider: {
    width: '1px',
    height: '32px',
    background: 'var(--border-dim)',
    flexShrink: 0,
  },
}

export default CICDLifecycle
