/* ═══════════════════════════════════════════
   Status Bar — bottom of the dashboard
   Shows build stats, last deploy, environment info
   ═══════════════════════════════════════════ */

function StatusBar({ buildNumber, lastBuildTime, isRunning }) {
  return (
    <footer style={styles.bar}>
      <div style={styles.left}>
        <span style={styles.item}>
          <span style={styles.dot} />
          Azure Web App: <span style={styles.accent}>cloudops-insight-prod.azurewebsites.net</span>
        </span>
        <span style={styles.sep}>|</span>
        <span style={styles.item}>
          ACR: <span style={styles.accent}>cloudopsinsight.azurecr.io</span>
        </span>
        <span style={styles.sep}>|</span>
        <span style={styles.item}>
          Region: <span style={styles.accent}>East US 2</span>
        </span>
      </div>

      <div style={styles.right}>
        <span style={styles.item}>
          Pipeline #{buildNumber}
          {isRunning
            ? <span style={{ ...styles.chip, color: 'var(--amber)', background: 'var(--amber-dim)' }}>● Running</span>
            : lastBuildTime
            ? <span style={{ ...styles.chip, color: 'var(--green)', background: 'var(--green-dim)' }}>✓ Passed</span>
            : <span style={{ ...styles.chip, color: 'var(--text-tertiary)', background: 'var(--bg-elevated)' }}>○ Idle</span>
          }
        </span>
        {lastBuildTime && (
          <>
            <span style={styles.sep}>|</span>
            <span style={styles.item}>Last: <span style={styles.accent}>{lastBuildTime}</span></span>
          </>
        )}
        <span style={styles.sep}>|</span>
        <span style={styles.item}>
          React 18 · Vite · Docker · Azure DevOps
        </span>
      </div>
    </footer>
  )
}

const styles = {
  bar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 24px',
    height: '32px',
    background: 'var(--bg-surface)',
    borderTop: '1px solid var(--border-dim)',
    flexShrink: 0,
    gap: '16px',
    flexWrap: 'wrap',
  },
  left: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' },
  right: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' },
  item: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  accent: {
    color: 'var(--cyan)',
  },
  sep: {
    color: 'var(--border-dim)',
    fontSize: '10px',
  },
  dot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    background: 'var(--green)',
    animation: 'pulse 2s infinite',
  },
  chip: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    fontWeight: '600',
    padding: '2px 6px',
    borderRadius: '3px',
    letterSpacing: '0.04em',
  },
}

export default StatusBar
