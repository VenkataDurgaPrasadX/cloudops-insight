import {PIPELINE_STAGES} from '../utils/mockData'

function StageCard({stage,state,isCurrent}){
  const status=state?.status||'idle'
  const progress=state?.progress||0
  const sc={idle:'var(--text-tertiary)',running:'var(--amber)',success:'var(--green)',failed:'var(--red)'}[status]
  const bg={idle:'transparent',running:'rgba(227,179,65,0.08)',success:'rgba(63,185,80,0.06)',failed:'rgba(248,81,73,0.08)'}[status]
  const bc={idle:'var(--border-dim)',running:'rgba(227,179,65,0.5)',success:'rgba(63,185,80,0.4)',failed:'rgba(248,81,73,0.4)'}[status]
  const badge={idle:{l:'IDLE',c:'var(--text-tertiary)',b:'var(--bg-elevated)'},running:{l:'RUNNING',c:'var(--amber)',b:'var(--amber-dim)'},success:{l:'PASSED',c:'var(--green)',b:'var(--green-dim)'},failed:{l:'FAILED',c:'var(--red)',b:'var(--red-dim)'}}[status]
  return(
    <div style={{flex:1,background:bg,border:`1px solid ${bc}`,borderRadius:'var(--radius-lg)',padding:'16px',display:'flex',flexDirection:'column',gap:'8px',minWidth:'150px',transform:isCurrent?'translateY(-3px)':'none',transition:'all 0.4s ease',boxShadow:status==='running'?`0 0 20px ${bg},0 4px 24px rgba(0,0,0,0.4)`:'0 4px 24px rgba(0,0,0,0.3)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div style={{width:'36px',height:'36px',borderRadius:'var(--radius-md)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'18px',fontFamily:'var(--font-mono)',color:stage.color,background:`${stage.color}15`,border:`1px solid ${stage.color}40`,animation:status==='running'?'pulse 1.5s ease-in-out infinite':'none'}}>
          {status==='success'?'✓':status==='failed'?'✗':stage.icon}
        </div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:'9px',fontWeight:'600',letterSpacing:'0.08em',padding:'3px 7px',borderRadius:'var(--radius-sm)',color:badge.c,background:badge.b,display:'flex',alignItems:'center',gap:'4px'}}>
          {status==='running'&&<div style={{width:'6px',height:'6px',borderRadius:'50%',background:'var(--amber)',animation:'pulse 0.8s ease-in-out infinite'}}/>}
          {badge.l}
        </div>
      </div>
      <div style={{fontFamily:'var(--font-display)',fontSize:'14px',fontWeight:'600',color:'var(--text-primary)',marginTop:'4px'}}>{stage.label}</div>
      <div style={{fontSize:'11px',color:'var(--text-tertiary)',lineHeight:1.4}}>{stage.description}</div>
      <div style={{fontFamily:'var(--font-mono)',fontSize:'10px',fontWeight:'500',color:stage.color}}>{stage.tool}</div>
      <div style={{height:'3px',background:'var(--border-dim)',borderRadius:'2px',overflow:'hidden',marginTop:'4px'}}>
        <div style={{height:'100%',borderRadius:'2px',width:`${progress}%`,background:sc,transition:'width 0.15s linear'}}/>
      </div>
      {state?.duration&&<div style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--green)'}}>⊙ {state.duration}</div>}
      {status==='running'&&<div style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--amber)',animation:'pulse 1s infinite'}}>⊙ Running...</div>}
    </div>
  )
}

function PipelineVisualizer({stageStates,currentStage,isRunning,pipelineResult,onRun,onReset,buildNumber}){
  return(
    <section style={{background:'var(--bg-surface)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-xl)',padding:'24px',display:'flex',flexDirection:'column',gap:'20px'}}>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:'16px',flexWrap:'wrap'}}>
        <div>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'20px',fontWeight:'600',color:'var(--text-primary)',display:'flex',alignItems:'center',gap:'10px',marginBottom:'6px'}}>
            <span style={{color:'var(--cyan)'}}>◈</span> Pipeline Visualizer
          </h2>
          <p style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-tertiary)'}}>Code → Build → Test → Docker → Deploy</p>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end'}}>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.1em'}}>BUILD</span>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'15px',fontWeight:'500',color:'var(--cyan)'}}>#{buildNumber}</span>
          </div>
          <button onClick={onReset} disabled={isRunning} style={{fontFamily:'var(--font-body)',fontSize:'13px',fontWeight:'500',color:'var(--text-secondary)',background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-md)',padding:'8px 16px',cursor:isRunning?'not-allowed':'pointer',opacity:isRunning?0.4:1}}>↺ Reset</button>
          <button onClick={onRun} disabled={isRunning} style={{fontFamily:'var(--font-display)',fontSize:'13px',fontWeight:'600',color:'var(--bg-base)',background:'var(--cyan)',border:'1px solid var(--cyan)',borderRadius:'var(--radius-md)',padding:'8px 20px',cursor:isRunning?'not-allowed':'pointer',opacity:isRunning?0.6:1,display:'flex',alignItems:'center',gap:'8px',boxShadow:'0 0 20px var(--cyan-glow)'}}>
            {isRunning?<><div style={{width:'12px',height:'12px',border:'2px solid rgba(0,0,0,0.3)',borderTopColor:'var(--bg-base)',borderRadius:'50%',animation:'spin 0.7s linear infinite'}}/>Running...</>:<>▶ Run Pipeline</>}
          </button>
        </div>
      </div>
      {pipelineResult&&!isRunning&&(
        <div style={{fontFamily:'var(--font-mono)',fontSize:'13px',padding:'12px 16px',borderRadius:'var(--radius-md)',fontWeight:'500',background:pipelineResult==='success'?'var(--green-dim)':'var(--red-dim)',border:`1px solid ${pipelineResult==='success'?'rgba(63,185,80,0.4)':'rgba(248,81,73,0.4)'}`,color:pipelineResult==='success'?'var(--green)':'var(--red)',animation:'fadeInUp 0.4s ease'}}>
          {pipelineResult==='success'?'✓ Pipeline Passed — Application deployed to Azure Web App':'✗ Pipeline Failed — Check logs for details'}
        </div>
      )}
      <div style={{display:'flex',alignItems:'stretch',overflowX:'auto',paddingBottom:'4px',gap:'0'}}>
        {PIPELINE_STAGES.map((stage,idx)=>(
          <div key={stage.id} style={{display:'flex',alignItems:'center',flex:1,minWidth:'160px'}}>
            {idx>0&&(
              <div style={{display:'flex',alignItems:'center',width:'28px',flexShrink:0}}>
                <div style={{height:'2px',flex:1,background:stageStates[stage.id]?.status==='success'?'var(--green)':stageStates[stage.id]?.status==='running'?'var(--cyan)':'var(--border-dim)',transition:'all 0.6s ease'}}/>
                <div style={{width:0,height:0,borderTop:'5px solid transparent',borderBottom:'5px solid transparent',borderLeft:`6px solid ${stageStates[stage.id]?.status==='success'?'var(--green)':stageStates[stage.id]?.status==='running'?'var(--cyan)':'var(--border-dim)'}`}}/>
              </div>
            )}
            <StageCard stage={stage} state={stageStates[stage.id]} isCurrent={currentStage===stage.id}/>
          </div>
        ))}
      </div>
      <div style={{display:'flex',alignItems:'center',gap:'16px',paddingTop:'8px',borderTop:'1px solid var(--border-dim)',flexWrap:'wrap'}}>
        {[['var(--text-tertiary)','Idle'],['var(--amber)','Running'],['var(--green)','Passed'],['var(--red)','Failed']].map(([c,l])=>(
          <div key={l} style={{display:'flex',alignItems:'center',gap:'6px'}}>
            <div style={{width:'8px',height:'8px',borderRadius:'50%',background:c}}/>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-secondary)'}}>{l}</span>
          </div>
        ))}
        <span style={{flex:1}}/>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)'}}>Simulates Azure DevOps YAML → ACR → Azure Web App</span>
      </div>
    </section>
  )
}
export default PipelineVisualizer
