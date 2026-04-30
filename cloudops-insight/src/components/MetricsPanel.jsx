/* ═══════════════════════════════════════════
   Metrics Panel Component
   Live system monitoring: CPU, Memory, Disk, Network
   With animated bar charts and trend simulation
   ═══════════════════════════════════════════ */

import { useState, useEffect } from 'react'
import { SYSTEM_METRICS, generateMetricNoise } from '../utils/mockData'

function MetricCard({ label, value, unit, color, history }) {
  const isHigh  = value > 75
  const isMid   = value > 50
  const barColor = isHigh ? 'var(--red)' : isMid ? 'var(--amber)' : color

  return (
    <div style={cardStyles.card}>
      {/* Label Row */}
      <div style={cardStyles.labelRow}>
        <span style={cardStyles.label}>{label}</span>
        <span style={{ ...cardStyles.value, color: barColor }}>
          {Math.round(value)}<span style={cardStyles.unit}>{unit}</span>
        </span>
      </div>

      {/* Main Bar */}
      <div style={cardStyles.barTrack}>
        <div style={{
          ...cardStyles.barFill,
          width: `${value}%`,
          background: barColor,
          boxShadow: `0 0 8px ${barColor}60`,
          transition: 'width 0.5s ease, background 0.3s ease',
        }} />
        {/* Threshold markers */}
        <div style={{ ...cardStyles.marker, left: '50%' }} />
        <div style={{ ...cardStyles.marker, left: '75%' }} />
      </div>

      {/* Mini Sparkline */}
      <div style={cardStyles.sparkline}>
        {history.map((h, i) => (
          <div
            key={i}
            style={{
              ...cardStyles.sparkBar,
              height: `${Math.max(4, h * 0.4)}px`,
              background: h > 75 ? 'var(--red)' : h > 50 ? 'var(--amber)' : color,
              opacity: 0.4 + (i / history.length) * 0.6,
            }}
          />
        ))}
      </div>
    </div>
  )
}

function NetworkStats() {
  const [stats, setStats] = useState({ inbound: 12.4, outbound: 3.8, packets: 1240 })
  useEffect(() => {
    const id = setInterval(() => {
      setStats({
        inbound:  +(10 + Math.random() * 20).toFixed(1),
        outbound: +(2  + Math.random() * 8).toFixed(1),
        packets:  Math.round(900 + Math.random() * 600),
      })
    }, 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={netStyles.grid}>
      {[
        { label: 'Inbound',  value: `${stats.inbound} MB/s`,  color: 'var(--cyan)'  },
        { label: 'Outbound', value: `${stats.outbound} MB/s`, color: 'var(--purple)' },
        { label: 'Packets',  value: `${stats.packets}/s`,     color: 'var(--green)' },
        { label: 'Latency',  value: '12 ms',                  color: 'var(--amber)' },
      ].map(({ label, value, color }) => (
        <div key={label} style={netStyles.stat}>
          <div style={netStyles.statLabel}>{label}</div>
          <div style={{ ...netStyles.statValue, color }}>{value}</div>
        </div>
      ))}
    </div>
  )
}

function MetricsPanel() {
  const [metrics, setMetrics] = useState(() =>
    Object.fromEntries(
      Object.entries(SYSTEM_METRICS).map(([k, v]) => [k, { ...v, history: Array(20).fill(v.value) }])
    )
  )

  // Simulate live metrics every 1.5s
  useEffect(() => {
    const id = setInterval(() => {
      setMetrics(prev =>
        Object.fromEntries(
          Object.entries(prev).map(([k, v]) => {
            const newVal = generateMetricNoise(v.value, 10)
            return [k, {
              ...v,
              value: newVal,
              history: [...v.history.slice(-19), newVal],
            }]
          })
        )
      )
    }, 1500)
    return () => clearInterval(id)
  }, [])

  const [activeNodes] = useState(4)
  const [podCount]    = useState(12)

  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.title}>
          <span style={{ color: 'var(--green)' }}>◉</span>
          System Monitoring
        </h3>
        <div style={styles.liveChip}>
          <div style={styles.liveDot} />
          <span>LIVE</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div style={styles.metricsGrid}>
        {Object.values(metrics).map(m => (
          <MetricCard key={m.label} {...m} />
        ))}
      </div>

      {/* Network Stats */}
      <div style={styles.subSection}>
        <div style={styles.subHeader}>
          <span style={styles.subTitle}>Network I/O</span>
          <span style={styles.subNote}>Azure East US 2</span>
        </div>
        <NetworkStats />
      </div>

      {/* Cluster Info */}
      <div style={styles.subSection}>
        <div style={styles.subHeader}>
          <span style={styles.subTitle}>Cluster Status</span>
          <span style={{ ...styles.badge, color: 'var(--green)', background: 'var(--green-dim)' }}>
            Healthy
          </span>
        </div>
        <div style={styles.clusterGrid}>
          {[
            { label: 'Nodes',     value: activeNodes, icon: '⬡', color: 'var(--cyan)' },
            { label: 'Pods',      value: podCount,    icon: '◈', color: 'var(--purple)' },
            { label: 'Services',  value: 8,           icon: '▣', color: 'var(--blue)' },
            { label: 'Deployments', value: 3,         icon: '⬖', color: 'var(--green)' },
          ].map(({ label, value, icon, color }) => (
            <div key={label} style={styles.clusterStat}>
              <span style={{ ...styles.clusterIcon, color }}>{icon}</span>
              <span style={styles.clusterValue}>{value}</span>
              <span style={styles.clusterLabel}>{label}</span>
            </div>
          ))}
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
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  liveChip: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    fontWeight: '600',
    color: 'var(--green)',
    background: 'var(--green-dim)',
    border: '1px solid rgba(63,185,80,0.3)',
    borderRadius: 'var(--radius-sm)',
    padding: '3px 8px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    letterSpacing: '0.1em',
  },
  liveDot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    background: 'var(--green)',
    animation: 'pulse 1s infinite',
  },
  metricsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  subSection: {
    borderTop: '1px solid var(--border-dim)',
    paddingTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  subHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  subNote: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
  },
  badge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    fontWeight: '600',
    padding: '2px 7px',
    borderRadius: 'var(--radius-sm)',
    letterSpacing: '0.06em',
  },
  clusterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
  },
  clusterStat: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  clusterIcon: {
    fontSize: '16px',
  },
  clusterValue: {
    fontFamily: 'var(--font-display)',
    fontSize: '20px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    lineHeight: 1,
  },
  clusterLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.05em',
  },
}

const cardStyles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  label: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-secondary)',
  },
  value: {
    fontFamily: 'var(--font-display)',
    fontSize: '15px',
    fontWeight: '600',
  },
  unit: {
    fontSize: '10px',
    fontWeight: '400',
    marginLeft: '1px',
    opacity: 0.7,
  },
  barTrack: {
    height: '6px',
    background: 'var(--bg-elevated)',
    borderRadius: '3px',
    overflow: 'hidden',
    position: 'relative',
  },
  barFill: {
    height: '100%',
    borderRadius: '3px',
    position: 'relative',
    zIndex: 1,
  },
  marker: {
    position: 'absolute',
    top: 0,
    width: '1px',
    height: '100%',
    background: 'rgba(255,255,255,0.08)',
    zIndex: 2,
  },
  sparkline: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '2px',
    height: '24px',
  },
  sparkBar: {
    flex: 1,
    borderRadius: '1px',
    minHeight: '4px',
    transition: 'height 0.5s ease',
  },
}

const netStyles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
  },
  stat: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  statLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  statValue: {
    fontFamily: 'var(--font-display)',
    fontSize: '13px',
    fontWeight: '600',
  },
}

export default MetricsPanel
