import {useState} from 'react'
import {CICD_PHASES} from '../utils/mockData'
function CICDLifecycle(){
  const [active,setActive]=useState(null)
  const ph=active!==null?CICD_PHASES[active]:null
  return(
    <section style={{background:'var(--bg-surface)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-xl)',padding:'24px',display:'flex',flexDirection:'column',gap:'20px'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div>
          <h3 style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:'600',color:'var(--text-primary)',display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}}><span style={{color:'var(--amber)'}}>⬖</span>CI/CD Lifecycle — DevOps Infinity Loop</h3>
          <p style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-tertiary)'}}>8 phases of modern software delivery · Click any phase to learn more</p>
        </div>
        <div style={{fontFamily:'var(--font-display)',fontSize:'13px',fontWeight:'600',color:'var(--cyan)',background:'var(--cyan-dim)',border:'1px solid var(--border-bright)',borderRadius:'var(--radius-md)',padding:'6px 14px',flexShrink:0}}>∞ DevOps</div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(8,1fr)',gap:'8px'}}>
        {CICD_PHASES.map((phase,idx)=>{
          const isA=active===idx
          return(
            <div key={phase.phase} onClick={()=>setActive(p=>p===idx?null:idx)}
              style={{borderRadius:'var(--radius-md)',padding:'12px 8px',display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',cursor:'pointer',border:`1px solid ${isA?`${phase.color}60`:'var(--border-dim)'}`,background:isA?`${phase.color}10`:'var(--bg-elevated)',transform:isA?'translateY(-2px)':'none',transition:'all 0.2s ease',position:'relative',overflow:'hidden',textAlign:'center'}}>
              <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',alignSelf:'flex-start'}}>{String(idx+1).padStart(2,'0')}</span>
              <div style={{width:'32px',height:'32px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',color:phase.color,background:`${phase.color}15`}}>{phase.icon}</div>
              <div style={{fontFamily:'var(--font-display)',fontSize:'12px',fontWeight:'600',color:'var(--text-primary)'}}>{phase.phase}</div>
              <div style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',lineHeight:1.3}}>{phase.tools}</div>
              {isA&&<div style={{position:'absolute',bottom:0,left:0,right:0,height:'2px',background:phase.color}}/>}
            </div>
          )
        })}
      </div>
      {ph&&(
        <div style={{borderRadius:'var(--radius-lg)',padding:'16px',border:`1px solid ${ph.color}40`,background:`${ph.color}08`,animation:'fadeInUp 0.3s ease',display:'flex',flexDirection:'column',gap:'12px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <span style={{fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:'600',color:ph.color,display:'flex',alignItems:'center',gap:'8px'}}>{ph.icon} {ph.phase}</span>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-secondary)'}}>{ph.tools}</span>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'10px'}}>
            {[['WHAT','Define the goal for this phase'],['HOW','Use the tools listed above to execute'],['OUTPUT','Artifact or state ready for next phase']].map(([k,v])=>(
              <div key={k} style={{background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-md)',padding:'10px 12px',display:'flex',flexDirection:'column',gap:'4px'}}>
                <div style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.08em'}}>{k}</div>
                <div style={{fontSize:'12px',color:'var(--text-secondary)',lineHeight:1.4}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{display:'flex',alignItems:'center',background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-lg)',padding:'14px 20px',gap:'20px',flexWrap:'wrap'}}>
        {[['Methodology','Agile / Scrum'],['Sprint Length','2 Weeks'],['Deploy Freq','Multiple/day'],['Success Rate','98.3%'],['MTTR','< 1 hour']].map(([l,v])=>(
          <div key={l} style={{display:'flex',flexDirection:'column',gap:'3px',flex:1,minWidth:'80px'}}>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.08em',textTransform:'uppercase'}}>{l}</span>
            <span style={{fontFamily:'var(--font-display)',fontSize:'14px',fontWeight:'600',color:'var(--cyan)'}}>{v}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
export default CICDLifecycle
