/* ═══════════════════════════════════════════
   Log Terminal Component
   Real-time streaming log viewer
   Terminal aesthetic with color-coded levels
   ═══════════════════════════════════════════ */

import { useEffect, useRef, useState } from 'react'

const LOG_LEVEL_STYLES = {
  system:  { color: '#00d4ff', label: 'SYS ' },
  stage:   { color: '#a371f7', label: 'STG ' },
  info:    { color: '#8b949e', label: 'INFO' },
  success: { color: '#3fb950', label: 'PASS' },
  warn:    { color: '#e3b341', label: 'WARN' },
  error:   { color: '#f85149', label: 'FAIL' },
  divider: { color: '#30363d', label: '────' },
}

function LogLine({ entry }) {
  const style = LOG_LEVEL_STYLES[entry.level] || LOG_LEVEL_STYLES.info

  if (entry.level === 'divider') {
    return (
      <div style={termStyles.dividerLine}>
        {'─'.repeat(60)}
      </div>
    )
  }

  return (
    <div style={termStyles.logLine}>
      <span style={termStyles.timestamp}>{entry.timestamp}</span>
      <span style={{ ...termStyles.level, color: style.color }}>
        [{style.label}]
      </span>
      <span style={{
        ...termStyles.message,
        color: entry.level === 'system' ? style.color
          : entry.level === 'stage'   ? style.color
          : entry.level === 'success' ? style.color
          : entry.level === 'error'   ? style.color
          : entry.level === 'warn'    ? style.color
          : 'var(--text-secondary)',
      }}>
        {entry.message}
      </span>
    </div>
  )
}

function LogTerminal({ logs, onClear, isRunning }) {
  const bottomRef  = useRef(null)
  const containerRef = useRef(null)
  const [autoScroll, setAutoScroll] = useState(true)
  const [filter, setFilter] = useState('all')

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (autoScroll && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [logs, autoScroll])

  // Detect manual scroll up (disable auto-scroll)
  const handleScroll = () => {
    const el = containerRef.current
    if (!el) return
    const atBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 40
    setAutoScroll(atBottom)
  }

  const filteredLogs = filter === 'all' ? logs
    : logs.filter(l => l.level === filter)

  const filters = ['all', 'system', 'success', 'warn', 'error']

  return (
    <section style={termStyles.terminal}>
      {/* Terminal Chrome (top bar) */}
      <div style={termStyles.chrome}>
        <div style={termStyles.chromeLeft}>
          <div style={termStyles.chromeButtons}>
            <div style={{ ...termStyles.dot, background: '#f85149' }} />
            <div style={{ ...termStyles.dot, background: '#e3b341' }} />
            <div style={{ ...termStyles.dot, background: '#3fb950' }} />
          </div>
          <span style={termStyles.chromeTitle}>
            pipeline.log — terminal
            {isRunning && (
              <span style={termStyles.liveBadge}>● LIVE</span>
            )}
          </span>
        </div>

        <div style={termStyles.chromeRight}>
          {/* Filter Tabs */}
          <div style={termStyles.filters}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  ...termStyles.filterBtn,
                  ...(filter === f ? termStyles.filterBtnActive : {}),
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Log count */}
          <span style={termStyles.logCount}>{logs.length} lines</span>

          {/* Auto-scroll toggle */}
          <button
            onClick={() => setAutoScroll(v => !v)}
            style={{
              ...termStyles.iconBtn,
              color: autoScroll ? 'var(--cyan)' : 'var(--text-tertiary)',
            }}
            title="Toggle auto-scroll"
          >
            ⤓
          </button>

          {/* Clear */}
          <button onClick={onClear} style={termStyles.iconBtn} title="Clear logs">
            ✕
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        style={termStyles.body}
      >
        {filteredLogs.length === 0 ? (
          <div style={termStyles.emptyState}>
            <div style={termStyles.promptLine}>
              <span style={termStyles.prompt}>$</span>
              <span style={termStyles.cursor} />
            </div>
            <div style={termStyles.emptyText}>
              Waiting for pipeline run... Press <kbd style={termStyles.kbd}>▶ Run Pipeline</kbd> to start
            </div>
          </div>
        ) : (
          filteredLogs.map(entry => (
            <LogLine key={entry.id} entry={entry} />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Status Bar */}
      <div style={termStyles.statusBar}>
        <div style={termStyles.statusLeft}>
          <div style={{
            ...termStyles.statusIndicator,
            background: isRunning ? 'var(--green)' : 'var(--text-tertiary)',
            animation: isRunning ? 'pulse 1s infinite' : 'none',
          }} />
          <span style={termStyles.statusText}>
            {isRunning ? 'Pipeline executing...' : `${logs.length} log entries`}
          </span>
        </div>
        <span style={termStyles.statusRight}>
          {autoScroll ? '↓ Auto-scroll on' : '⊘ Scrolled up'}
        </span>
      </div>
    </section>
  )
}

const termStyles = {
  terminal: {
    background: '#0d1117',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-xl)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    height: '380px',
  },
  chrome: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 14px',
    background: '#161b22',
    borderBottom: '1px solid var(--border-dim)',
    flexShrink: 0,
  },
  chromeLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  chromeButtons: {
    display: 'flex',
    gap: '5px',
  },
  dot: {
    width: '11px',
    height: '11px',
    borderRadius: '50%',
  },
  chromeTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--text-tertiary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  liveBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--red)',
    fontWeight: '600',
    animation: 'pulse 1s infinite',
  },
  chromeRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  filters: {
    display: 'flex',
    gap: '2px',
    background: 'var(--bg-base)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px',
  },
  filterBtn: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '3px 8px',
    borderRadius: '3px',
    transition: 'all var(--transition)',
  },
  filterBtnActive: {
    color: 'var(--text-primary)',
    background: 'var(--bg-elevated)',
  },
  logCount: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
  },
  iconBtn: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    color: 'var(--text-tertiary)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 6px',
    borderRadius: 'var(--radius-sm)',
    transition: 'color var(--transition)',
  },
  body: {
    flex: 1,
    overflowY: 'auto',
    padding: '12px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  logLine: {
    display: 'flex',
    gap: '10px',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    lineHeight: 1.6,
    padding: '1px 0',
    animation: 'fadeIn 0.2s ease',
  },
  timestamp: {
    color: '#484f58',
    flexShrink: 0,
    userSelect: 'none',
  },
  level: {
    flexShrink: 0,
    fontWeight: '500',
    userSelect: 'none',
  },
  message: {
    wordBreak: 'break-all',
    lineHeight: 1.6,
  },
  dividerLine: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: '#21262d',
    padding: '4px 0',
    letterSpacing: '0.05em',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '16px 0',
  },
  promptLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  prompt: {
    fontFamily: 'var(--font-mono)',
    fontSize: '14px',
    color: 'var(--green)',
  },
  cursor: {
    display: 'inline-block',
    width: '8px',
    height: '16px',
    background: 'var(--text-primary)',
    animation: 'blink 1s step-end infinite',
  },
  emptyText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--text-tertiary)',
  },
  kbd: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--cyan)',
    background: 'var(--cyan-dim)',
    border: '1px solid var(--border-bright)',
    borderRadius: '3px',
    padding: '1px 5px',
  },
  statusBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '6px 14px',
    background: '#161b22',
    borderTop: '1px solid var(--border-dim)',
    flexShrink: 0,
  },
  statusLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusIndicator: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
  },
  statusText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-tertiary)',
  },
  statusRight: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
  },
}

export default LogTerminal
