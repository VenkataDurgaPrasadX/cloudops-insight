import { useState, useCallback, useRef, useEffect } from 'react'
import { PIPELINE_STAGES } from '../utils/mockData'

export const STAGE_STATUS = { IDLE:'idle', RUNNING:'running', SUCCESS:'success', FAILED:'failed' }

const initialStageState = () =>
  PIPELINE_STAGES.reduce((acc,s) => ({...acc,[s.id]:{status:'idle',progress:0,duration:null}}),{})

export function usePipelineSimulation() {
  const [isRunning,setIsRunning]=useState(false)
  const [stageStates,setStageStates]=useState(initialStageState)
  const [currentStage,setCurrentStage]=useState(null)
  const [logs,setLogs]=useState([])
  const [buildNumber,setBuildNumber]=useState(47)
  const [lastBuildTime,setLastBuildTime]=useState(null)
  const [pipelineResult,setPipelineResult]=useState(null)
  const timerRef=useRef([])

  const appendLog=useCallback((message,level='info')=>{
    const timestamp=new Date().toLocaleTimeString('en-US',{hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'})
    setLogs(prev=>[...prev,{timestamp,message,level,id:Date.now()+Math.random()}])
  },[])

  useEffect(()=>()=>timerRef.current.forEach(clearTimeout),[])

  const runPipeline=useCallback(()=>{
    if(isRunning)return
    timerRef.current.forEach(clearTimeout)
    timerRef.current=[]
    setIsRunning(true)
    setStageStates(initialStageState())
    setCurrentStage(null)
    setPipelineResult(null)
    setLogs([])
    const newBuild=buildNumber+1
    setBuildNumber(newBuild)
    appendLog(`═══ Pipeline #${newBuild} STARTED ═══`,'system')
    appendLog(`Triggered by: git push origin main`,'info')
    appendLog(`Branch: feature/dashboard → main`,'info')
    let offset=500
    PIPELINE_STAGES.forEach((stage,idx)=>{
      const stageStart=offset
      timerRef.current.push(setTimeout(()=>{
        setCurrentStage(stage.id)
        setStageStates(prev=>({...prev,[stage.id]:{...prev[stage.id],status:'running',progress:0}}))
        appendLog(`▶ Stage [${idx+1}/${PIPELINE_STAGES.length}]: ${stage.label.toUpperCase()}`,'stage')
        stage.logs.forEach((msg,logIdx)=>{
          const logDelay=(stage.duration/(stage.logs.length+2))*(logIdx+1)
          timerRef.current.push(setTimeout(()=>{
            const level=msg.includes('✓')?'success':msg.includes('ERROR')||msg.includes('FAIL')?'error':'info'
            appendLog(msg,level)
          },logDelay))
        })
        const steps=stage.duration/80
        for(let step=1;step<=steps;step++){
          timerRef.current.push(setTimeout(()=>{
            const progress=Math.min(100,Math.round((step/steps)*100))
            setStageStates(prev=>({...prev,[stage.id]:{...prev[stage.id],progress}}))
          },step*80))
        }
      },stageStart))
      offset+=stage.duration+400
      timerRef.current.push(setTimeout(()=>{
        setStageStates(prev=>({...prev,[stage.id]:{status:'success',progress:100,duration:`${(stage.duration/1000).toFixed(1)}s`}}))
        appendLog(`✓ ${stage.label} completed in ${(stage.duration/1000).toFixed(1)}s`,'success')
        if(idx===PIPELINE_STAGES.length-1){
          setTimeout(()=>{
            setIsRunning(false)
            setCurrentStage(null)
            setPipelineResult('success')
            setLastBuildTime(new Date().toLocaleTimeString())
            appendLog(`═══ Pipeline #${newBuild} SUCCEEDED ✓ ═══`,'system')
          },400)
        }
      },offset-200))
    })
  },[isRunning,buildNumber,appendLog])

  const resetPipeline=useCallback(()=>{
    timerRef.current.forEach(clearTimeout)
    timerRef.current=[]
    setIsRunning(false)
    setStageStates(initialStageState())
    setCurrentStage(null)
    setLogs([])
    setPipelineResult(null)
  },[])

  return {isRunning,stageStates,currentStage,logs,buildNumber,lastBuildTime,pipelineResult,runPipeline,resetPipeline,appendLog}
}
