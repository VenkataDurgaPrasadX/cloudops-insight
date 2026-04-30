/* ═══════════════════════════════════════════
   Header Component
   Top navigation with live clock, build status
   ═══════════════════════════════════════════ */

import { useState, useEffect } from 'react'

function Header({ buildNumber, lastBuildTime, isRunning, pipelineResult }) {
  const [time,   setTime]   = useState(new Date())
  const [uptime, setUptime] = useState(0)

  useEffect(() => {
    const tick = setInterval(() => {
      setTime(new Date())
      setUptime(prev => prev + 1)
    }, 1000)
    return () => clearInterval(tick)
  }, [])

  const formatUptime = (secs) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0')
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0')
    const s = (secs % 60).toString().padStart(2, '0')
    return `${h}:${m}:${s}`
  }

  const buildStatusColor =
    isRunning       ? 'var(--amber)'  :
    pipelineResult === 'success' ? 'var(--green)'  :
    pipelineResult === 'failed'  ? 'var(--red)'    :
    'var(--text-tertiary)'

  const buildStatusLabel =
    isRunning       ? 'RUNNING'  :
    pipelineResult === 'success' ? 'PASSED'   :
    pipelineResult === 'failed'  ? 'FAILED'   :
    'IDLE'

  return (
    <header style={styles.header}>
      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <polygon points="12,2 22,7 22,17 12,22 2,17 2,7" stroke="var(--cyan)" strokeWidth="1.5" fill="var(--cyan-dim)" />
            <polygon points="12,6 18,9.5 18,14.5 12,18 6,14.5 6,9.5" stroke="var(--cyan)" strokeWidth="1" fill="var(--bg-elevated)" />
            <circle cx="12" cy="12" r="2" fill="var(--cyan)" />
          </svg>
        </div>
        <div>
          <div style={styles.logoTitle}>CloudOps Insight</div>
          <div style={styles.logoSub}>DevOps Pipeline Visualizer</div>
        </div>
      </div>

      {/* Center Nav */}
      <nav style={styles.nav}>
        {['Dashboard', 'Pipeline', 'Monitoring', 'Tools', 'Docs'].map((item, i) => (
          <button key={item} style={{
            ...styles.navItem,
            ...(i === 0 ? styles.navItemActive : {}),
          }}>
            {item}
          </button>
        ))}
      </nav>

      {/* Right Status Cluster */}
      <div style={styles.statusCluster}>
        {/* Build Status */}
        <div style={styles.statusPill}>
          <div style={{ ...styles.statusDot, background: buildStatusColor, 
            animation: isRunning ? 'pulse 1s infinite' : 'none' }} />
          <span style={styles.statusLabel}>Build #{buildNumber}</span>
          <span style={{ ...styles.statusValue, color: buildStatusColor }}>
            {buildStatusLabel}
          </span>
        </div>

        {/* Divider */}
        <div style={styles.divider} />

        {/* System Uptime */}
        <div style={styles.metaItem}>
          <span style={styles.metaLabel}>UPTIME</span>
          <span style={styles.metaValue}>{formatUptime(uptime)}</span>
        </div>

        {/* Divider */}
        <div style={styles.divider} />

        {/* Clock */}
        <div style={styles.clock}>
          <div style={styles.clockTime}>
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </div>
          <div style={styles.clockDate}>
            {time.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

        {/* Environment Badge */}
        <div style={styles.envBadge}>PROD</div>
      </div>
    </header>
  )
}

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    height: '64px',
    background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border-dim)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backdropFilter: 'blur(12px)',
    flexShrink: 0,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexShrink: 0,
  },
  logoIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '0.02em',
    lineHeight: 1.2,
  },
  logoSub: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--cyan)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    lineHeight: 1,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  navItem: {
    fontFamily: 'var(--font-body)',
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '6px 14px',
    borderRadius: 'var(--radius-md)',
    transition: 'all var(--transition)',
  },
  navItemActive: {
    color: 'var(--cyan)',
    background: 'var(--cyan-dim)',
  },
  statusCluster: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexShrink: 0,
  },
  statusPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '5px 12px',
  },
  statusDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  statusLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-secondary)',
  },
  statusValue: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    fontWeight: '500',
  },
  divider: {
    width: '1px',
    height: '24px',
    background: 'var(--border-dim)',
  },
  metaItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  metaLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.08em',
  },
  metaValue: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--cyan)',
    fontWeight: '500',
  },
  clock: {
    textAlign: 'right',
  },
  clockTime: {
    fontFamily: 'var(--font-mono)',
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text-primary)',
    lineHeight: 1.2,
  },
  clockDate: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
    lineHeight: 1.2,
  },
  envBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    fontWeight: '600',
    color: 'var(--green)',
    background: 'var(--green-dim)',
    border: '1px solid rgba(63, 185, 80, 0.3)',
    padding: '3px 8px',
    borderRadius: 'var(--radius-sm)',
    letterSpacing: '0.1em',
  },
}

export default Header
