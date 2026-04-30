function StatusBar({buildNumber,lastBuildTime,isRunning}){
  return(
    <footer style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 24px',height:'32px',background:'var(--bg-surface)',borderTop:'1px solid var(--border-dim)',flexShrink:0,gap:'16px',flexWrap:'wrap'}}>
      <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)',display:'flex',alignItems:'center',gap:'5px'}}>
          <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'var(--green)',animation:'pulse 2s infinite'}}/>
          Azure Web App: <span style={{color:'var(--cyan)'}}>cloudops-insight-prod.azurewebsites.net</span>
        </span>
        <span style={{color:'var(--border-dim)',fontSize:'10px'}}>|</span>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)'}}>Region: <span style={{color:'var(--cyan)'}}>East US 2</span></span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)',display:'flex',alignItems:'center',gap:'5px'}}>
          Pipeline #{buildNumber}
          {isRunning
            ?<span style={{fontFamily:'var(--font-mono)',fontSize:'9px',fontWeight:'600',padding:'2px 6px',borderRadius:'3px',color:'var(--amber)',background:'var(--amber-dim)'}}>● Running</span>
            :lastBuildTime
            ?<span style={{fontFamily:'var(--font-mono)',fontSize:'9px',fontWeight:'600',padding:'2px 6px',borderRadius:'3px',color:'var(--green)',background:'var(--green-dim)'}}>✓ Passed</span>
            :<span style={{fontFamily:'var(--font-mono)',fontSize:'9px',fontWeight:'600',padding:'2px 6px',borderRadius:'3px',color:'var(--text-tertiary)',background:'var(--bg-elevated)'}}>○ Idle</span>}
        </span>
        <span style={{color:'var(--border-dim)',fontSize:'10px'}}>|</span>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)'}}>React 18 · Vite · Docker · Azure DevOps</span>
      </div>
    </footer>
  )
}
export default StatusBar
