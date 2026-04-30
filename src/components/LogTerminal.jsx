import {useEffect,useRef,useState} from 'react'
const LS={system:{color:'#00d4ff',label:'SYS '},stage:{color:'#a371f7',label:'STG '},info:{color:'#8b949e',label:'INFO'},success:{color:'#3fb950',label:'PASS'},warn:{color:'#e3b341',label:'WARN'},error:{color:'#f85149',label:'FAIL'}}
function LogLine({entry}){
  const s=LS[entry.level]||LS.info
  return(
    <div style={{display:'flex',gap:'10px',fontFamily:'var(--font-mono)',fontSize:'12px',lineHeight:1.6,padding:'1px 0',animation:'fadeIn 0.2s ease'}}>
      <span style={{color:'#484f58',flexShrink:0}}>{entry.timestamp}</span>
      <span style={{flexShrink:0,fontWeight:'500',color:s.color}}>[{s.label}]</span>
      <span style={{wordBreak:'break-all',color:['system','stage','success','error','warn'].includes(entry.level)?s.color:'var(--text-secondary)'}}>{entry.message}</span>
    </div>
  )
}
function LogTerminal({logs,onClear,isRunning}){
  const bottomRef=useRef(null)
  const containerRef=useRef(null)
  const [autoScroll,setAutoScroll]=useState(true)
  useEffect(()=>{if(autoScroll&&bottomRef.current)bottomRef.current.scrollIntoView({behavior:'smooth'})},[logs,autoScroll])
  const handleScroll=()=>{const el=containerRef.current;if(!el)return;setAutoScroll(el.scrollHeight-el.scrollTop<=el.clientHeight+40)}
  return(
    <section style={{background:'#0d1117',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-xl)',overflow:'hidden',display:'flex',flexDirection:'column',height:'380px'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 14px',background:'#161b22',borderBottom:'1px solid var(--border-dim)',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <div style={{display:'flex',gap:'5px'}}>{[['#f85149'],['#e3b341'],['#3fb950']].map(([c],i)=><div key={i} style={{width:'11px',height:'11px',borderRadius:'50%',background:c}}/>)}</div>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text-tertiary)',display:'flex',alignItems:'center',gap:'8px'}}>
            pipeline.log — terminal
            {isRunning&&<span style={{fontSize:'10px',color:'var(--red)',fontWeight:'600',animation:'pulse 1s infinite'}}>● LIVE</span>}
          </span>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)'}}>{logs.length} lines</span>
          <button onClick={()=>setAutoScroll(v=>!v)} style={{fontFamily:'var(--font-mono)',fontSize:'13px',color:autoScroll?'var(--cyan)':'var(--text-tertiary)',background:'none',border:'none',cursor:'pointer',padding:'4px 6px'}}>⤓</button>
          <button onClick={onClear} style={{fontFamily:'var(--font-mono)',fontSize:'13px',color:'var(--text-tertiary)',background:'none',border:'none',cursor:'pointer',padding:'4px 6px'}}>✕</button>
        </div>
      </div>
      <div ref={containerRef} onScroll={handleScroll} style={{flex:1,overflowY:'auto',padding:'12px 16px',display:'flex',flexDirection:'column',gap:'2px'}}>
        {logs.length===0?(
          <div style={{display:'flex',flexDirection:'column',gap:'12px',padding:'16px 0'}}>
            <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
              <span style={{fontFamily:'var(--font-mono)',fontSize:'14px',color:'var(--green)'}}>$</span>
              <div style={{display:'inline-block',width:'8px',height:'16px',background:'var(--text-primary)',animation:'blink 1s step-end infinite'}}/>
            </div>
            <div style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text-tertiary)'}}>Waiting for pipeline run... Press ▶ Run Pipeline to start</div>
          </div>
        ):logs.map(e=><LogLine key={e.id} entry={e}/>)}
        <div ref={bottomRef}/>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 14px',background:'#161b22',borderTop:'1px solid var(--border-dim)',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
          <div style={{width:'6px',height:'6px',borderRadius:'50%',background:isRunning?'var(--green)':'var(--text-tertiary)',animation:isRunning?'pulse 1s infinite':'none'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-tertiary)'}}>{isRunning?'Pipeline executing...':`${logs.length} log entries`}</span>
        </div>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)'}}>{autoScroll?'↓ Auto-scroll on':'⊘ Scrolled up'}</span>
      </div>
    </section>
  )
}
export default LogTerminal
