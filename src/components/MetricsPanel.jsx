import {useState,useEffect} from 'react'
import {SYSTEM_METRICS,generateMetricNoise} from '../utils/mockData'
function MetricCard({label,value,unit,color,history}){
  const isHigh=value>75,isMid=value>50
  const bc=isHigh?'var(--red)':isMid?'var(--amber)':color
  return(
    <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-secondary)'}}>{label}</span>
        <span style={{fontFamily:'var(--font-display)',fontSize:'15px',fontWeight:'600',color:bc}}>{Math.round(value)}<span style={{fontSize:'10px',fontWeight:'400',opacity:0.7}}>{unit}</span></span>
      </div>
      <div style={{height:'6px',background:'var(--bg-elevated)',borderRadius:'3px',overflow:'hidden'}}>
        <div style={{height:'100%',borderRadius:'3px',width:`${value}%`,background:bc,transition:'width 0.5s ease'}}/>
      </div>
      <div style={{display:'flex',alignItems:'flex-end',gap:'2px',height:'24px'}}>
        {history.map((h,i)=><div key={i} style={{flex:1,borderRadius:'1px',minHeight:'4px',height:`${Math.max(4,h*0.4)}px`,background:h>75?'var(--red)':h>50?'var(--amber)':color,opacity:0.4+(i/history.length)*0.6,transition:'height 0.5s ease'}}/>)}
      </div>
    </div>
  )
}
function MetricsPanel(){
  const [metrics,setMetrics]=useState(()=>Object.fromEntries(Object.entries(SYSTEM_METRICS).map(([k,v])=>[k,{...v,history:Array(20).fill(v.value)}])))
  const [stats,setStats]=useState({inbound:12.4,outbound:3.8,packets:1240})
  useEffect(()=>{
    const id=setInterval(()=>{
      setMetrics(prev=>Object.fromEntries(Object.entries(prev).map(([k,v])=>{const nv=generateMetricNoise(v.value,10);return[k,{...v,value:nv,history:[...v.history.slice(-19),nv]}]})))
      setStats({inbound:+(10+Math.random()*20).toFixed(1),outbound:+(2+Math.random()*8).toFixed(1),packets:Math.round(900+Math.random()*600)})
    },1500)
    return()=>clearInterval(id)
  },[])
  return(
    <section style={{background:'var(--bg-surface)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-xl)',padding:'20px',display:'flex',flexDirection:'column',gap:'20px'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h3 style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:'600',color:'var(--text-primary)',display:'flex',alignItems:'center',gap:'8px'}}><span style={{color:'var(--green)'}}>◉</span>System Monitoring</h3>
        <div style={{fontFamily:'var(--font-mono)',fontSize:'10px',fontWeight:'600',color:'var(--green)',background:'var(--green-dim)',border:'1px solid rgba(63,185,80,0.3)',borderRadius:'var(--radius-sm)',padding:'3px 8px',display:'flex',alignItems:'center',gap:'5px',letterSpacing:'0.1em'}}>
          <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'var(--green)',animation:'pulse 1s infinite'}}/>LIVE
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
        {Object.values(metrics).map(m=><MetricCard key={m.label} {...m}/>)}
      </div>
      <div style={{borderTop:'1px solid var(--border-dim)',paddingTop:'16px',display:'flex',flexDirection:'column',gap:'10px'}}>
        <div style={{display:'flex',justifyContent:'space-between'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',fontWeight:'500',color:'var(--text-secondary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>Network I/O</span>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)'}}>Azure East US 2</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'8px'}}>
          {[['Inbound',`${stats.inbound} MB/s`,'var(--cyan)'],['Outbound',`${stats.outbound} MB/s`,'var(--purple)'],['Packets',`${stats.packets}/s`,'var(--green)'],['Latency','12 ms','var(--amber)']].map(([l,v,c])=>(
            <div key={l} style={{background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-md)',padding:'10px 8px',display:'flex',flexDirection:'column',gap:'3px'}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>{l}</div>
              <div style={{fontFamily:'var(--font-display)',fontSize:'13px',fontWeight:'600',color:c}}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{borderTop:'1px solid var(--border-dim)',paddingTop:'16px',display:'flex',flexDirection:'column',gap:'10px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',fontWeight:'500',color:'var(--text-secondary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>Cluster Status</span>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',fontWeight:'600',padding:'2px 7px',borderRadius:'var(--radius-sm)',color:'var(--green)',background:'var(--green-dim)'}}>Healthy</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'8px'}}>
          {[['Nodes',4,'⬡','var(--cyan)'],['Pods',12,'◈','var(--purple)'],['Services',8,'▣','var(--blue)'],['Deploys',3,'⬖','var(--green)']].map(([l,v,icon,c])=>(
            <div key={l} style={{background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-md)',padding:'10px 8px',display:'flex',flexDirection:'column',alignItems:'center',gap:'4px'}}>
              <span style={{fontSize:'16px',color:c}}>{icon}</span>
              <span style={{fontFamily:'var(--font-display)',fontSize:'20px',fontWeight:'700',color:'var(--text-primary)',lineHeight:1}}>{v}</span>
              <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.05em'}}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default MetricsPanel
