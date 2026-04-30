import {useState} from 'react'
import {DEVOPS_TOOLS} from '../utils/mockData'
function ToolCard({tool,isSelected,onClick}){
  const [h,setH]=useState(false)
  return(
    <div onClick={()=>onClick(tool)} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{flex:1,border:`1px solid ${isSelected?`${tool.color}80`:h?'var(--border-mid)':'var(--border-dim)'}`,background:isSelected?`${tool.color}10`:h?'var(--bg-hover)':'var(--bg-elevated)',borderRadius:'var(--radius-lg)',padding:'14px',display:'flex',flexDirection:'column',gap:'8px',cursor:'pointer',transform:h||isSelected?'translateY(-2px)':'none',boxShadow:isSelected?`0 4px 20px ${tool.color}20`:h?'0 4px 16px rgba(0,0,0,0.3)':'none',transition:'all 0.2s ease'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{width:'38px',height:'38px',borderRadius:'var(--radius-md)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'20px',color:tool.color,background:`${tool.color}15`,border:`1px solid ${tool.color}30`,boxShadow:(h||isSelected)?`0 0 12px ${tool.color}30`:'none'}}>{tool.icon}</div>
        <div style={{fontSize:'12px',width:'20px',height:'20px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:tool.status==='active'?'var(--green)':'var(--text-tertiary)',background:tool.status==='active'?'var(--green-dim)':'var(--bg-surface)'}}>{tool.status==='active'?'●':'○'}</div>
      </div>
      <span style={{fontFamily:'var(--font-display)',fontSize:'13px',fontWeight:'600',color:'var(--text-primary)'}}>{tool.name}</span>
      <span style={{fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-tertiary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>{tool.category}</span>
      <span style={{fontSize:'11px',color:'var(--text-secondary)',lineHeight:1.4}}>{tool.desc}</span>
    </div>
  )
}
function ToolsGrid(){
  const [cat,setCat]=useState('All')
  const [sel,setSel]=useState(null)
  const cats=['All','CI/CD','Containerization','Orchestration','IaC','Build','Scripting','VCS','OS','Planning']
  const filtered=cat==='All'?DEVOPS_TOOLS:DEVOPS_TOOLS.filter(t=>t.category===cat)
  return(
    <section style={{background:'var(--bg-surface)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-xl)',padding:'24px',display:'flex',flexDirection:'column',gap:'20px'}}>
      <div>
        <h3 style={{fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:'600',color:'var(--text-primary)',display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}}><span style={{color:'var(--purple)'}}>▣</span>DevOps Tools Stack</h3>
        <p style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-tertiary)'}}>{DEVOPS_TOOLS.filter(t=>t.status==='active').length} tools active · Click any tool to explore</p>
      </div>
      <div style={{display:'flex',gap:'4px',flexWrap:'wrap'}}>
        {cats.map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:cat===c?'var(--purple)':'var(--text-secondary)',background:cat===c?'var(--purple-dim)':'var(--bg-elevated)',border:`1px solid ${cat===c?'rgba(163,113,247,0.4)':'var(--border-dim)'}`,borderRadius:'var(--radius-sm)',padding:'5px 12px',cursor:'pointer'}}>
            {c}
          </button>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:'12px'}}>
        {filtered.map(t=><ToolCard key={t.name} tool={t} isSelected={sel?.name===t.name} onClick={setSel}/>)}
      </div>
      {sel&&(
        <div onClick={()=>setSel(null)} style={{position:'fixed',inset:0,background:'rgba(8,12,20,0.85)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,animation:'fadeIn 0.2s ease'}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'var(--bg-card)',border:`1px solid ${sel.color}50`,borderRadius:'var(--radius-xl)',padding:'28px',width:'420px',maxWidth:'90vw',position:'relative',animation:'fadeInUp 0.3s ease',display:'flex',flexDirection:'column',gap:'16px'}}>
            <button onClick={()=>setSel(null)} style={{position:'absolute',top:'16px',right:'16px',background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',color:'var(--text-secondary)',width:'28px',height:'28px',borderRadius:'var(--radius-sm)',cursor:'pointer',fontSize:'12px'}}>✕</button>
            <div style={{display:'flex',gap:'14px',alignItems:'center'}}>
              <div style={{width:'52px',height:'52px',borderRadius:'var(--radius-lg)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'28px',color:sel.color,background:`${sel.color}15`,border:`1px solid ${sel.color}30`}}>{sel.icon}</div>
              <div>
                <div style={{fontFamily:'var(--font-display)',fontSize:'22px',fontWeight:'700',color:sel.color,lineHeight:1.2}}>{sel.name}</div>
                <div style={{fontFamily:'var(--font-mono)',fontSize:'11px',color:'var(--text-tertiary)',letterSpacing:'0.06em',textTransform:'uppercase'}}>{sel.category}</div>
              </div>
            </div>
            <p style={{fontSize:'14px',color:'var(--text-secondary)',lineHeight:1.6}}>{sel.desc}</p>
            <div style={{background:'var(--bg-elevated)',border:'1px solid var(--border-dim)',borderRadius:'var(--radius-md)',padding:'14px'}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:'10px',color:'var(--text-tertiary)',letterSpacing:'0.08em',textTransform:'uppercase',marginBottom:'8px'}}>Role in This Project</div>
              <div style={{fontSize:'13px',color:'var(--text-secondary)',lineHeight:1.6}}>Core component of the DevOps ecosystem. Integrated into the CI/CD pipeline and visualized in this dashboard to demonstrate {sel.category} concepts in production.</div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
export default ToolsGrid
