/* ═══════════════════════════════════════════
   Pipeline Visualizer Component
   The HERO component — animated CI/CD pipeline
   Code → Build → Test → Docker → Deploy
   ═══════════════════════════════════════════ */

import { PIPELINE_STAGES, STAGE_STATUS } from '../utils/mockData'
import { STAGE_STATUS as SS } from '../hooks/usePipelineSimulation'

function StageConnector({ active, done }) {
  return (
    <div style={styles.connectorWrap}>
      <div style={{
        ...styles.connectorLine,
        background: done ? 'var(--green)'
          : active ? 'linear-gradient(90deg, var(--cyan) 0%, transparent 100%)'
          : 'var(--border-dim)',
        boxShadow: done ? '0 0 6px var(--green)'
          : active ? '0 0 6px var(--cyan)'
          : 'none',
        transition: 'all 0.6s ease',
      }} />
      <div style={{
        ...styles.connectorArrow,
        borderLeftColor: done ? 'var(--green)' : active ? 'var(--cyan)' : 'var(--border-dim)',
        filter: done || active ? 'drop-shadow(0 0 4px currentColor)' : 'none',
      }} />
    </div>
  )
}

function StageCard({ stage, state, isCurrent }) {
  const status = state?.status || SS.IDLE
  const progress = state?.progress || 0
  const duration = state?.duration || null

  const statusColor = {
    [SS.IDLE]:    'var(--text-tertiary)',
    [SS.RUNNING]: 'var(--amber)',
    [SS.SUCCESS]: 'var(--green)',
    [SS.FAILED]:  'var(--red)',
  }[status]

  const cardGlow = {
    [SS.IDLE]:    'transparent',
    [SS.RUNNING]: 'rgba(227, 179, 65, 0.08)',
    [SS.SUCCESS]: 'rgba(63, 185, 80, 0.06)',
    [SS.FAILED]:  'rgba(248, 81, 73, 0.08)',
  }[status]

  const borderColor = {
    [SS.IDLE]:    'var(--border-dim)',
    [SS.RUNNING]: 'rgba(227, 179, 65, 0.5)',
    [SS.SUCCESS]: 'rgba(63, 185, 80, 0.4)',
    [SS.FAILED]:  'rgba(248, 81, 73, 0.4)',
  }[status]

  const statusBadge = {
    [SS.IDLE]:    { label: 'IDLE',    color: 'var(--text-tertiary)', bg: 'var(--bg-elevated)' },
    [SS.RUNNING]: { label: 'RUNNING', color: 'var(--amber)',         bg: 'var(--amber-dim)' },
    [SS.SUCCESS]: { label: 'PASSED',  color: 'var(--green)',         bg: 'var(--green-dim)' },
    [SS.FAILED]:  { label: 'FAILED',  color: 'var(--red)',           bg: 'var(--red-dim)' },
  }[status]

  return (
    <div style={{
      ...styles.stageCard,
      background: cardGlow,
      border: `1px solid ${borderColor}`,
      boxShadow: status === SS.RUNNING ? `0 0 20px ${cardGlow}, 0 4px 24px rgba(0,0,0,0.4)` : '0 4px 24px rgba(0,0,0,0.3)',
      transform: isCurrent ? 'translateY(-3px)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      {/* Card Top: Icon + Badge */}
      <div style={styles.stageTop}>
        <div style={{
          ...styles.stageIcon,
          color: stage.color,
          background: `${stage.color}15`,
          border: `1px solid ${stage.color}40`,
          boxShadow: status !== SS.IDLE ? `0 0 12px ${stage.color}40` : 'none',
          animation: status === SS.RUNNING ? 'pulse 1.5s ease-in-out infinite' : 'none',
        }}>
          {status === SS.SUCCESS ? '✓' : status === SS.FAILED ? '✗' : stage.icon}
        </div>

        <div style={{
          ...styles.statusBadge,
          color: statusBadge.color,
          background: statusBadge.bg,
        }}>
          {status === SS.RUNNING && (
            <div style={styles.spinnerDot} />
          )}
          {statusBadge.label}
        </div>
      </div>

      {/* Stage Name */}
      <div style={styles.stageName}>{stage.label}</div>
      <div style={styles.stageDesc}>{stage.description}</div>
      <div style={{ ...styles.stageTool, color: stage.color }}>{stage.tool}</div>

      {/* Progress Bar */}
      <div style={styles.progressTrack}>
        <div style={{
          ...styles.progressFill,
          width: `${progress}%`,
          background: statusColor,
          boxShadow: progress > 0 && status !== SS.IDLE ? `0 0 8px ${statusColor}` : 'none',
          transition: 'width 0.15s linear',
        }} />
      </div>

      {/* Duration */}
      {duration && (
        <div style={styles.duration}>
          ⊙ {duration}
        </div>
      )}
      {status === SS.RUNNING && (
        <div style={{ ...styles.duration, color: 'var(--amber)', animation: 'pulse 1s infinite' }}>
          ⊙ Running...
        </div>
      )}
    </div>
  )
}

function PipelineVisualizer({ stageStates, currentStage, isRunning, pipelineResult, onRun, onReset, buildNumber }) {
  const allDone = PIPELINE_STAGES.every(s => stageStates[s.id]?.status === SS.SUCCESS)

  return (
    <section style={styles.section}>
      {/* Section Header */}
      <div style={styles.sectionHeader}>
        <div>
          <h2 style={styles.sectionTitle}>
            <span style={styles.titleAccent}>◈</span>
            Pipeline Visualizer
          </h2>
          <p style={styles.sectionSub}>
            End-to-end CI/CD simulation — Code → Build → Test → Docker → Deploy
          </p>
        </div>

        {/* Controls */}
        <div style={styles.controls}>
          <div style={styles.buildInfo}>
            <span style={styles.buildLabel}>BUILD</span>
            <span style={styles.buildNumber}>#{buildNumber}</span>
          </div>

          <button
            onClick={onReset}
            disabled={isRunning}
            style={{
              ...styles.btnSecondary,
              opacity: isRunning ? 0.4 : 1,
              cursor: isRunning ? 'not-allowed' : 'pointer',
            }}
          >
            ↺ Reset
          </button>

          <button
            onClick={onRun}
            disabled={isRunning}
            style={{
              ...styles.btnPrimary,
              opacity: isRunning ? 0.6 : 1,
              cursor: isRunning ? 'not-allowed' : 'pointer',
              animation: !isRunning && !allDone ? 'none' : 'none',
            }}
          >
            {isRunning ? (
              <><div style={styles.btnSpinner} /> Running Pipeline...</>
            ) : (
              <>▶ Run Pipeline</>
            )}
          </button>
        </div>
      </div>

      {/* Pipeline Result Banner */}
      {pipelineResult && !isRunning && (
        <div style={{
          ...styles.resultBanner,
          background: pipelineResult === 'success' ? 'var(--green-dim)' : 'var(--red-dim)',
          border: `1px solid ${pipelineResult === 'success' ? 'rgba(63,185,80,0.4)' : 'rgba(248,81,73,0.4)'}`,
          color: pipelineResult === 'success' ? 'var(--green)' : 'var(--red)',
          animation: 'fadeInUp 0.4s ease',
        }}>
          {pipelineResult === 'success'
            ? '✓ Pipeline Passed — Application deployed successfully to Azure Web App'
            : '✗ Pipeline Failed — Check logs for details'}
        </div>
      )}

      {/* Pipeline Stages Row */}
      <div style={styles.pipelineRow}>
        {PIPELINE_STAGES.map((stage, idx) => {
          const prevDone = idx === 0 || stageStates[PIPELINE_STAGES[idx - 1].id]?.status === SS.SUCCESS
          return (
            <div key={stage.id} style={styles.stageWithConnector}>
              {idx > 0 && (
                <StageConnector
                  done={stageStates[stage.id]?.status === SS.SUCCESS}
                  active={stageStates[stage.id]?.status === SS.RUNNING}
                />
              )}
              <StageCard
                stage={stage}
                state={stageStates[stage.id]}
                isCurrent={currentStage === stage.id}
              />
            </div>
          )
        })}
      </div>

      {/* Pipeline Flow Legend */}
      <div style={styles.legend}>
        {[
          { color: 'var(--text-tertiary)', label: 'Idle' },
          { color: 'var(--amber)',         label: 'Running' },
          { color: 'var(--green)',         label: 'Passed' },
          { color: 'var(--red)',           label: 'Failed' },
        ].map(({ color, label }) => (
          <div key={label} style={styles.legendItem}>
            <div style={{ ...styles.legendDot, background: color }} />
            <span style={styles.legendLabel}>{label}</span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <span style={styles.legendNote}>
          Simulates Azure DevOps YAML pipeline → ACR → Azure Web App
        </span>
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
  sectionHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '16px',
    flexWrap: 'wrap',
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '20px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    lineHeight: 1.2,
    marginBottom: '6px',
  },
  titleAccent: {
    color: 'var(--cyan)',
  },
  sectionSub: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.02em',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexShrink: 0,
  },
  buildInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  buildLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--text-tertiary)',
    letterSpacing: '0.1em',
  },
  buildNumber: {
    fontFamily: 'var(--font-mono)',
    fontSize: '15px',
    fontWeight: '500',
    color: 'var(--cyan)',
  },
  btnSecondary: {
    fontFamily: 'var(--font-body)',
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-dim)',
    borderRadius: 'var(--radius-md)',
    padding: '8px 16px',
    transition: 'all var(--transition)',
  },
  btnPrimary: {
    fontFamily: 'var(--font-display)',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--bg-base)',
    background: 'var(--cyan)',
    border: '1px solid var(--cyan)',
    borderRadius: 'var(--radius-md)',
    padding: '8px 20px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    letterSpacing: '0.03em',
    transition: 'all var(--transition)',
    boxShadow: '0 0 20px var(--cyan-glow)',
  },
  btnSpinner: {
    width: '12px',
    height: '12px',
    border: '2px solid rgba(0,0,0,0.3)',
    borderTopColor: 'var(--bg-base)',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  resultBanner: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    fontWeight: '500',
  },
  pipelineRow: {
    display: 'flex',
    alignItems: 'stretch',
    gap: '0',
    overflowX: 'auto',
    paddingBottom: '4px',
  },
  stageWithConnector: {
    display: 'flex',
    alignItems: 'center',
    flex: '1',
    minWidth: '160px',
  },
  stageCard: {
    flex: 1,
    background: 'var(--bg-elevated)',
    borderRadius: 'var(--radius-lg)',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    minWidth: '150px',
  },
  stageTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  stageIcon: {
    width: '36px',
    height: '36px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '500',
    transition: 'all var(--transition)',
  },
  statusBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    fontWeight: '600',
    letterSpacing: '0.08em',
    padding: '3px 7px',
    borderRadius: 'var(--radius-sm)',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  spinnerDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--amber)',
    animation: 'pulse 0.8s ease-in-out infinite',
  },
  stageName: {
    fontFamily: 'var(--font-display)',
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginTop: '4px',
  },
  stageDesc: {
    fontSize: '11px',
    color: 'var(--text-tertiary)',
    lineHeight: 1.4,
  },
  stageTool: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    fontWeight: '500',
    letterSpacing: '0.04em',
  },
  progressTrack: {
    height: '3px',
    background: 'var(--border-dim)',
    borderRadius: '2px',
    overflow: 'hidden',
    marginTop: '4px',
  },
  progressFill: {
    height: '100%',
    borderRadius: '2px',
    transition: 'width 0.15s linear',
  },
  duration: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--green)',
  },
  connectorWrap: {
    display: 'flex',
    alignItems: 'center',
    width: '28px',
    flexShrink: 0,
    position: 'relative',
  },
  connectorLine: {
    height: '2px',
    flex: 1,
    borderRadius: '1px',
  },
  connectorArrow: {
    width: 0,
    height: 0,
    borderTop: '5px solid transparent',
    borderBottom: '5px solid transparent',
    borderLeft: '6px solid var(--border-dim)',
    flexShrink: 0,
  },
  legend: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    paddingTop: '8px',
    borderTop: '1px solid var(--border-dim)',
    flexWrap: 'wrap',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  legendDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  legendLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--text-secondary)',
  },
  legendNote: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--text-tertiary)',
  },
}

export default PipelineVisualizer
