/* ═══════════════════════════════════════════
   Pipeline Simulation Hook
   Manages pipeline state, stage progression,
   log streaming, and timing logic
   ═══════════════════════════════════════════ */

import { useState, useCallback, useRef, useEffect } from 'react'
import { PIPELINE_STAGES } from '../utils/mockData'

export const STAGE_STATUS = {
  IDLE:       'idle',
  RUNNING:    'running',
  SUCCESS:    'success',
  FAILED:     'failed',
}

const initialStageState = () =>
  PIPELINE_STAGES.reduce((acc, s) => ({
    ...acc,
    [s.id]: { status: STAGE_STATUS.IDLE, progress: 0, duration: null },
  }), {})

export function usePipelineSimulation() {
  const [isRunning,    setIsRunning]    = useState(false)
  const [stageStates,  setStageStates]  = useState(initialStageState)
  const [currentStage, setCurrentStage] = useState(null)
  const [logs,         setLogs]         = useState([])
  const [buildNumber,  setBuildNumber]  = useState(47)
  const [lastBuildTime,setLastBuildTime]= useState(null)
  const [pipelineResult,setPipelineResult] = useState(null) // 'success' | 'failed' | null
  const timerRef = useRef([])

  // Append a log entry with timestamp
  const appendLog = useCallback((message, level = 'info') => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
    setLogs(prev => [...prev, { timestamp, message, level, id: Date.now() + Math.random() }])
  }, [])

  // Clear all timers on unmount
  useEffect(() => {
    return () => timerRef.current.forEach(clearTimeout)
  }, [])

  const runPipeline = useCallback(() => {
    if (isRunning) return

    // Reset state
    timerRef.current.forEach(clearTimeout)
    timerRef.current = []
    setIsRunning(true)
    setStageStates(initialStageState())
    setCurrentStage(null)
    setPipelineResult(null)
    setLogs([])
    const newBuildNum = buildNumber + 1
    setBuildNumber(newBuildNum)

    appendLog(`═══ Pipeline #${newBuildNum} STARTED ═══`, 'system')
    appendLog(`Triggered by: git push origin main`, 'info')
    appendLog(`Commit: feat/add-pipeline-visualizer (d7f3a2c)`, 'info')
    appendLog(`Branch: feature/dashboard → main`, 'info')

    let offset = 500

    PIPELINE_STAGES.forEach((stage, idx) => {
      const stageStart = offset

      // Stage starts
      timerRef.current.push(setTimeout(() => {
        setCurrentStage(stage.id)
        setStageStates(prev => ({
          ...prev,
          [stage.id]: { ...prev[stage.id], status: STAGE_STATUS.RUNNING, progress: 0 },
        }))
        appendLog(``, 'divider')
        appendLog(`▶ Stage [${idx + 1}/${PIPELINE_STAGES.length}]: ${stage.label.toUpperCase()}`, 'stage')

        // Stream stage logs progressively
        stage.logs.forEach((msg, logIdx) => {
          const logDelay = (stage.duration / (stage.logs.length + 2)) * (logIdx + 1)
          timerRef.current.push(setTimeout(() => {
            const level = msg.includes('✓') ? 'success'
              : msg.includes('ERROR') || msg.includes('FAIL') ? 'error'
              : msg.includes('WARN') ? 'warn'
              : 'info'
            appendLog(msg, level)
          }, logDelay))
        })

        // Animate progress bar
        const progressInterval = 80
        const steps = stage.duration / progressInterval
        for (let step = 1; step <= steps; step++) {
          const t = step * progressInterval
          timerRef.current.push(setTimeout(() => {
            const progress = Math.min(100, Math.round((step / steps) * 100))
            setStageStates(prev => ({
              ...prev,
              [stage.id]: { ...prev[stage.id], progress },
            }))
          }, t))
        }
      }, stageStart))

      // Stage completes
      offset += stage.duration + 400
      const stageEnd = offset - 200

      timerRef.current.push(setTimeout(() => {
        setStageStates(prev => ({
          ...prev,
          [stage.id]: {
            status: STAGE_STATUS.SUCCESS,
            progress: 100,
            duration: `${(stage.duration / 1000).toFixed(1)}s`,
          },
        }))
        appendLog(`✓ ${stage.label} completed in ${(stage.duration / 1000).toFixed(1)}s`, 'success')

        // Pipeline done
        if (idx === PIPELINE_STAGES.length - 1) {
          setTimeout(() => {
            setIsRunning(false)
            setCurrentStage(null)
            setPipelineResult('success')
            setLastBuildTime(new Date().toLocaleTimeString())
            appendLog(``, 'divider')
            appendLog(`═══ Pipeline #${newBuildNum} SUCCEEDED ✓ ═══`, 'system')
            appendLog(`Total time: ${(offset / 1000).toFixed(0)}s | Status: HEALTHY`, 'success')
          }, 400)
        }
      }, stageEnd))
    })
  }, [isRunning, buildNumber, appendLog])

  const resetPipeline = useCallback(() => {
    timerRef.current.forEach(clearTimeout)
    timerRef.current = []
    setIsRunning(false)
    setStageStates(initialStageState())
    setCurrentStage(null)
    setLogs([])
    setPipelineResult(null)
  }, [])

  return {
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
  }
}
