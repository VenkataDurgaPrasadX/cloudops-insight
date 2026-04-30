import Header from './components/Header.jsx'
import PipelineVisualizer from './components/PipelineVisualizer.jsx'
import LogTerminal from './components/LogTerminal.jsx'
import MetricsPanel from './components/MetricsPanel.jsx'
import ToolsGrid from './components/ToolsGrid.jsx'
import CICDLifecycle from './components/CICDLifecycle.jsx'
import StatusBar from './components/StatusBar.jsx'
import {usePipelineSimulation} from './hooks/usePipelineSimulation.js'

function App(){
  const {isRunning,stageStates,currentStage,logs,buildNumber,lastBuildTime,pipelineResult,runPipeline,resetPipeline}=usePipelineSimulation()
  return(
    <div style={{display:'flex',flexDirection:'column',minHeight:'100vh',background:'var(--bg-base)'}} className="grid-bg">
      <Header buildNumber={buildNumber} lastBuildTime={lastBuildTime} isRunning={isRunning} pipelineResult={pipelineResult}/>
      <main style={{flex:1,overflowY:'auto',padding:'24px',display:'flex',flexDirection:'column',gap:'20px',maxWidth:'1600px',width:'100%',margin:'0 auto',boxSizing:'border-box'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:'24px',flexWrap:'wrap',animation:'fadeInUp 0.5s ease'}}>
          <div>
            <h1 style={{fontFamily:'var(--font-display)',fontSize:'28px',fontWeight:'700',color:'var(--text-primary)',letterSpacing:'-0.01em',lineHeight:1.2,marginBottom:'6px'}}>DevOps Pipeline Visualizer</h1>
            <p style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text-tertiary)',letterSpacing:'0.02em'}}>End-to-end CI/CD simulation · Azure DevOps · Docker · Kubernetes · Terraform</p>
          </div>
          <div style={{display:'flex',gap:'24px',flexWrap:'wrap'}}>
            {[['12','Deployments Today','var(--cyan)'],['98.3%','Success Rate','var(--green)'],['4m 18s','Avg Build Time','var(--amber)'],['8','Active Services','var(--purple)']].map(([v,l,c])=>(
              <div key={l} style={{display:'flex',flexDirection:'column',gap:'3px',alignItems:'flex-end'}}>
                <span style={{fontFamily:'var(--font-display)',fontSize:'22px',fontWeight:'700',color:c,lineHeight:1}}>{v}</span>
                <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <PipelineVisualizer stageStates={stageStates} currentStage={currentStage} isRunning={isRunning} pipelineResult={pipelineResult} onRun={runPipeline} onReset={resetPipeline} buildNumber={buildNumber}/>
        <div style={{display:'flex',gap:'20px',alignItems:'stretch',flexWrap:'wrap'}}>
          <div style={{flex:'1 1 60%',minWidth:0}}><LogTerminal logs={logs} onClear={resetPipeline} isRunning={isRunning}/></div>
          <div style={{flex:'1 1 36%',minWidth:'280px'}}><MetricsPanel/></div>
        </div>
        <CICDLifecycle/>
        <ToolsGrid/>
      </main>
      <StatusBar buildNumber={buildNumber} lastBuildTime={lastBuildTime} isRunning={isRunning}/>
    </div>
  )
}
export default App
