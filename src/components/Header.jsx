import {useState,useEffect} from 'react'
function Header({buildNumber,lastBuildTime,isRunning,pipelineResult}){
  const [time,setTime]=useState(new Date())
  const [uptime,setUptime]=useState(0)
  useEffect(()=>{const t=setInterval(()=>{setTime(new Date());setUptime(p=>p+1)},1000);return()=>clearInterval(t)},[])
  const fmt=s=>{const h=Math.floor(s/3600).toString().padStart(2,'0'),m=Math.floor((s%3600)/60).toString().padStart(2,'0'),ss=(s%60).toString().padStart(2,'0');return`${h}:${m}:${ss}`}
  const sc=isRunning?'var(--amber)':pipelineResult==='success'?'var(--green)':pipelineResult==='failed'?'var(--red)':'var(--text-tertiary)'
  const sl=isRunning?'RUNNING':pipelineResult==='success'?'PASSED':pipelineResult==='failed'?'FAILED':'IDLE'
  return(
    <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 24px',height:'64px',background:'var(--bg-surface)',borderBottom:'1px solid var(--border-dim)',position:'sticky',top:0,zIndex:100,flexShrink:0}}>
      <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><polygon points="12,2 22,7 22,17 12,22 2,17 2,7" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,0.12)"/><circle cx="12" cy="12" r="2" fill="#00d4ff"/></svg>
        <div>
          <div style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:'700',color:'var(--text-primary)',letterSpacing:'0.02em',lineHeight:1.2}}>CloudOps Insight</div>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--cyan)',letterSpacing:'0.1em',textTransform:'uppercase'}}>DevOps Pipeline Visualizer</div>
        </div>
      </div>
      <nav style={{display:'flex',gap:'4px'}}>
        {['Dashboard','Pipeline','Monitoring','Tools'].map((item,i)=>(
          <button key={item} style={{fontFamily:'var(--font-body)',fontSize:'13px',fontWeight:'500',color:i===0?'var(--cyan)':'var(--text-secondary)',background:i===0?'var(--cyan-dim)':'none',border:'none',cursor:'pointer',padding:'6px 14px',borderRadius:'var(--radius-md)'}}>
            {item}
          </button>
        ))}
      </nav>
      <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'8px',background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-md)',padding:'5px 12px'}}>
          <div style={{width:'7px',height:'7px',borderRadius:'50%',background:sc,animation:isRunning?'pulse 1s infinite':'none'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-secondary)'}}>Build #{buildNumber}</span>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',fontWeight:'500',color:sc}}>{sl}</span>
        </div>
        <div style={{width:'1px',height:'24px',background:'var(--border-dim)'}}/>
        <div style={{display:'flex',flexDirection:'column',gap:'2px'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.08em'}}>UPTIME</span>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--cyan)',fontWeight:'500'}}>{fmt(uptime)}</span>
        </div>
        <div style={{width:'1px',height:'24px',background:'var(--border-dim)'}}/>
        <div style={{textAlign:'right'}}>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'14px',fontWeight:'500',color:'var(--text-primary)',lineHeight:1.2}}>{time.toLocaleTimeString('en-US',{hour12:false})}</div>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)',lineHeight:1.2}}>{time.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</div>
        </div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:'10px',fontWeight:'600',color:'var(--green)',background:'var(--green-dim)',border:'1px solid rgba(63,185,80,0.3)',padding:'3px 8px',borderRadius:'var(--radius-sm)',letterSpacing:'0.1em'}}>PROD</div>
      </div>
    </header>
  )
}
export default Header
