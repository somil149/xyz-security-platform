import { Bell, Search, Shield, Clock } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Executive Dashboard', subtitle: 'Enterprise Security Command Center' },
  '/zero-trust': { title: 'Zero Trust Architecture', subtitle: 'Identity-Centric Security Transformation' },
  '/ai-governance': { title: 'AI/GenAI Governance', subtitle: 'Agentic AI Risk & Trust Management' },
  '/cloud-security': { title: 'Cloud Security Posture', subtitle: 'Multi-Cloud Governance & CNAPP Strategy' },
  '/devsecops': { title: 'DevSecOps Maturity', subtitle: 'Secure SDLC & Pipeline Security' },
  '/security-ops': { title: 'Security Operations', subtitle: 'SOC Modernization & Detection Engineering' },
  '/identity': { title: 'Identity-First Security', subtitle: 'IAM/PAM Modernization & Machine Identities' },
  '/roadmap': { title: 'Strategic Roadmap', subtitle: '30/90/180/365-Day Transformation Timeline' },
  '/risk-governance': { title: 'Risk Governance', subtitle: 'Enterprise Risk Management & Cyber Economics' },
  '/scenarios': { title: 'Scenario Simulations', subtitle: 'Enterprise Threat Simulation & Response' },
  '/interview-prep': { title: 'Strategic Scenario Library', subtitle: 'Senior Director & Principal Architect Scenarios' },
  '/adrs': { title: 'Architecture Decisions', subtitle: 'ADR Repository & Engineering Standards' },
}

export function TopBar() {
  const location = useLocation()
  const page = pageTitles[location.pathname] || pageTitles['/']
  const now = new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })

  return (
    <header className="fixed top-0 right-0 left-16 lg:left-60 z-20 flex items-center justify-between px-6 py-3"
      style={{ background: 'rgba(2,8,23,0.9)', borderBottom: '1px solid rgba(0,245,255,0.08)', backdropFilter: 'blur(20px)', height: 64 }}>
      <div>
        <h2 className="text-sm font-bold text-white">{page.title}</h2>
        <p className="text-xs text-slate-500">{page.subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-500"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <Search size={12} />
          <span>Search platform...</span>
          <kbd className="px-1 rounded text-xs" style={{ background: 'rgba(255,255,255,0.05)' }}>⌘K</kbd>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock size={12} />
          <span className="hidden sm:block">{now}</span>
        </div>
        <button className="relative p-2 rounded-lg text-slate-500 hover:text-cyan-400 transition-colors"
          style={{ background: 'rgba(255,255,255,0.03)' }}>
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: '#ef4444' }} />
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.15)' }}>
          <Shield size={14} style={{ color: '#00f5ff' }} />
          <span className="text-xs font-semibold" style={{ color: '#00f5ff' }}>CISO Portal</span>
        </div>
      </div>
    </header>
  )
}
