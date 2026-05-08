import { motion } from 'framer-motion'
import { Map, CheckCircle, Circle, Clock, Zap } from 'lucide-react'
import { GlassCard, SectionHeader, Divider } from '../components/ui'

const phases = [
  {
    phase: '30 Days', label: 'Immediate Wins', color: '#ef4444',
    items: [
      { domain: 'AI Governance', action: 'Launch AI asset inventory & shadow AI discovery', status: 'In Progress' },
      { domain: 'Identity', action: 'Remediate 847 orphaned accounts', status: 'In Progress' },
      { domain: 'Cloud', action: 'Remediate 127 overprivileged IAM roles', status: 'Planned' },
      { domain: 'DevSecOps', action: 'Enable Gitleaks on all repos', status: 'Complete' },
      { domain: 'SecOps', action: 'Tune SIEM correlation rules (reduce false positives 30%)', status: 'In Progress' },
    ]
  },
  {
    phase: '90 Days', label: 'Foundation', color: '#f97316',
    items: [
      { domain: 'Zero Trust', action: 'Accelerate JIT/JEA to 80% privileged coverage', status: 'Planned' },
      { domain: 'AI Governance', action: 'Deploy AI usage policy enforcement & DLP integration', status: 'Planned' },
      { domain: 'Cloud', action: 'DSPM production deployment', status: 'Planned' },
      { domain: 'DevSecOps', action: 'SBOM pipeline for all container images', status: 'Planned' },
      { domain: 'Identity', action: 'Phishing-resistant MFA for all privileged users', status: 'Planned' },
    ]
  },
  {
    phase: '180 Days', label: 'Acceleration', color: '#f59e0b',
    items: [
      { domain: 'Zero Trust', action: 'Microsegmentation to 70% coverage', status: 'Planned' },
      { domain: 'AI Governance', action: 'AI runtime monitoring & telemetry pipeline', status: 'Planned' },
      { domain: 'Cloud', action: 'SASE architecture completion', status: 'Planned' },
      { domain: 'SecOps', action: 'Detection-as-code coverage to 60%', status: 'Planned' },
      { domain: 'Identity', action: 'Passwordless for all SaaS applications', status: 'Planned' },
    ]
  },
  {
    phase: '365 Days', label: 'Transformation', color: '#00ff88',
    items: [
      { domain: 'Zero Trust', action: 'CISA Zero Trust Maturity Level 4 validation', status: 'Planned' },
      { domain: 'AI Governance', action: 'ISO 42001 alignment & agentic AI governance', status: 'Planned' },
      { domain: 'Cloud', action: 'Cloud security posture target: 88%', status: 'Planned' },
      { domain: 'DevSecOps', action: 'OWASP SAMM Level 3 certification', status: 'Planned' },
      { domain: 'Identity', action: '80% workforce passwordless', status: 'Planned' },
    ]
  },
]

const statusIcon = (s: string) => {
  if (s === 'Complete') return <CheckCircle size={14} style={{ color: '#00ff88' }} />
  if (s === 'In Progress') return <Clock size={14} style={{ color: '#f59e0b' }} />
  return <Circle size={14} style={{ color: '#64748b' }} />
}

const vision = [
  { year: 'Year 1', title: 'Foundation & Quick Wins', desc: 'Zero Trust foundation, AI governance framework, cloud posture improvement, identity modernization baseline.' },
  { year: 'Year 2', title: 'Acceleration & Integration', desc: 'Full Zero Trust deployment, AI governance maturity, unified security platform, detection engineering at scale.' },
  { year: 'Year 3', title: 'Optimization & Leadership', desc: 'Adaptive security posture, autonomous threat response, AI-native security operations, industry-leading maturity.' },
]

export function Roadmap() {
  return (
    <div>
      <SectionHeader title="Strategic Transformation Roadmap"
        subtitle="30/90/180/365-day transformation timeline with 3-year future-state vision and business-aligned milestones."
        badge="Enterprise Transformation · Board-Level Strategy" icon={<Map size={28} />} />

      {/* Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {phases.map((phase, i) => (
          <motion.div key={phase.phase} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${phase.color}20`, border: `1px solid ${phase.color}40` }}>
                  <span className="text-xs font-bold" style={{ color: phase.color }}>{phase.phase}</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{phase.label}</div>
                  <div className="text-xs text-slate-500">{phase.items.length} initiatives</div>
                </div>
              </div>
              <div className="space-y-3">
                {phase.items.map(item => (
                  <div key={item.action} className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0">{statusIcon(item.status)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold" style={{ color: phase.color }}>{item.domain}</div>
                      <div className="text-xs text-slate-400 leading-relaxed">{item.action}</div>
                    </div>
                    <span className="text-xs px-1.5 py-0.5 rounded flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.04)', color: '#64748b' }}>{item.status}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <Divider />

      {/* 3-year vision */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={16} style={{ color: '#00f5ff' }} />
          <h3 className="text-sm font-bold text-white">3-Year Future-State Vision</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {vision.map((v, i) => (
            <motion.div key={v.year} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard hover>
                <div className="text-xs font-bold mb-1" style={{ color: '#00f5ff' }}>{v.year}</div>
                <div className="text-sm font-bold text-white mb-2">{v.title}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Investment priorities */}
      <GlassCard>
        <h3 className="text-sm font-bold text-white mb-4">Security Investment Prioritization</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { area: 'AI Governance', investment: '$2.4M', roi: '340%', priority: 1, color: '#ef4444' },
            { area: 'Zero Trust', investment: '$4.1M', roi: '280%', priority: 2, color: '#f59e0b' },
            { area: 'Identity Modernization', investment: '$1.8M', roi: '420%', priority: 3, color: '#3b82f6' },
            { area: 'SOC Modernization', investment: '$3.2M', roi: '260%', priority: 4, color: '#00ff88' },
          ].map(item => (
            <div key={item.area} className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${item.color}20` }}>
              <div className="text-xs text-slate-500 mb-1">Priority #{item.priority}</div>
              <div className="text-sm font-bold text-white mb-2">{item.area}</div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Investment: <span className="text-white font-semibold">{item.investment}</span></span>
                <span style={{ color: item.color }}>ROI: {item.roi}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
