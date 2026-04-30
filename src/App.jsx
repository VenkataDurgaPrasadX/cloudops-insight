import Header from './components/Header.jsx'
import PipelineVisualizer from './components/PipelineVisualizer.jsx'
import LogTerminal from './components/LogTerminal.jsx'
import MetricsPanel from './components/MetricsPanel.jsx'
import ToolsGrid from './components/ToolsGrid.jsx'
import CICDLifecycle from './components/CICDLifecycle.jsx'
import StatusBar from './components/StatusBar.jsx'
import {usePipelineSimulation} from './hooks/usePipelineSimulation.js'
import {useGitHubStats} from './hooks/useGitHubStats.js'

// ── PUT YOUR GITHUB USERNAME AND REPO HERE ──
const GITHUB_USERNAME = 'YOUR_GITHUB_USERNAME'
const GITHUB_REPO     = 'cloudops-insight'

const STATUS_COLOR = {
  success:    'var(--green)',
  failure:    'var(--red)',
  in_progress:'var(--amber)',
  loading:    'var(--text-tertiary)',
  unknown:    'var(--text-tertiary)',
}

function App(){
  const {isRunning,stageStates,currentStage,logs,buildNumber,lastBuildTime,pipelineResult,runPipeline,resetPipeline}=usePipelineSimulation()
  const gh = useGitHubStats(GITHUB_USERNAME, GITHUB_REPO)

  const buildStatusColor = STATUS_COLOR[gh.buildStatus] || 'var(--text-tertiary)'

  return(
    <div style={{display:'flex',flexDirection:'column',minHeight:'100vh',background:'var(--bg-base)'}} className="grid-bg">
      <Header buildNumber={buildNumber} lastBuildTime={lastBuildTime} isRunning={isRunning} pipelineResult={pipelineResult}/>
      <main style={{flex:1,padding:'24px',display:'flex',flexDirection:'column',gap:'20px',maxWidth:'1600px',width:'100%',margin:'0 auto',boxSizing:'border-box'}}>

        {/* Hero — now shows REAL GitHub data */}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:'24px',flexWrap:'wrap',animation:'fadeInUp 0.5s ease'}}>
          <div>
            <h1 style={{fontFamily:'var(--font-display)',fontSize:'28px',fontWeight:'700',color:'var(--text-primary)',letterSpacing:'-0.01em',lineHeight:1.2,marginBottom:'6px'}}>
              DevOps Pipeline Visualizer
            </h1>
            <p style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text-tertiary)'}}>
              End-to-end CI/CD · Azure DevOps · Docker · Kubernetes · Terraform
            </p>
          </div>

          {/* Real GitHub Stats */}
          <div style={{display:'flex',gap:'16px',flexWrap:'wrap',alignItems:'flex-end'}}>

            {/* Real pipeline status */}
            <a href={gh.pipelineUrl} target="_blank" rel="noreferrer" style={{textDecoration:'none'}}>
              <div style={{display:'flex',flexDirection:'column',gap:'3px',alignItems:'flex-end',cursor:'pointer'}}>
                <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
                  <div style={{width:'8px',height:'8px',borderRadius:'50%',background:buildStatusColor,animation:gh.buildStatus==='in_progress'?'pulse 1s infinite':'none'}}/>
                  <span style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:'700',color:buildStatusColor,lineHeight:1,textTransform:'capitalize'}}>
                    {gh.loading ? '...' : gh.buildStatus === 'success' ? 'Passed' : gh.buildStatus === 'failure' ? 'Failed' : gh.buildStatus === 'in_progress' ? 'Running' : 'No runs'}
                  </span>
                </div>
                <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>
                  Live Pipeline ↗
                </span>
              </div>
            </a>

            <div style={{width:'1px',height:'32px',background:'var(--border-dim)'}}/>

            {[
              [gh.loading?'...':gh.lastBuild,     'Last Build',      'var(--cyan)'],
              [gh.loading?'...':gh.lastCommit+'…','Latest Commit',   'var(--purple)'],
              [gh.loading?'...':gh.stars+'★',     'GitHub Stars',    'var(--amber)'],
            ].map(([v,l,c])=>(
              <div key={l} style={{display:'flex',flexDirection:'column',gap:'3px',alignItems:'flex-end'}}>
                <span style={{fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:'700',color:c,lineHeight:1}}>{v}</span>
                <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Real pipeline badge */}
        <a href={gh.pipelineUrl} target="_blank" rel="noreferrer" style={{textDecoration:'none'}}>
          <div style={{background:'var(--bg-surface)',border:`1px solid ${buildStatusColor}40`,borderRadius:'var(--radius-lg)',padding:'12px 18px',display:'flex',alignItems:'center',justifyContent:'space-between',cursor:'pointer',transition:'all 0.2s ease'}}>
            <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
              <div style={{width:'8px',height:'8px',borderRadius:'50%',background:buildStatusColor,animation:gh.buildStatus==='in_progress'?'pulse 1s infinite':'none'}}/>
              <span style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text-secondary)'}}>
                Real GitHub Actions Pipeline
              </span>
              <span style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:buildStatusColor,fontWeight:'600',textTransform:'capitalize'}}>
                {gh.loading?'Fetching status...':gh.buildStatus}
              </span>
            </div>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--cyan)'}}>
              View live pipeline logs ↗
            </span>
          </div>
        </a>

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
