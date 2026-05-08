import { motion } from 'framer-motion'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell } from 'recharts'
import { Shield, AlertTriangle, TrendingUp, Activity, Zap, Eye, Lock, Globe } from 'lucide-react'
import { GlassCard, MetricCard, SectionHeader, ProgressBar, Divider } from '../components/ui'

const radarData = [
  { domain: 'Zero Trust', current: 62, target: 90 },
  { domain: 'AI Governance', current: 38, target: 85 },
  { domain: 'Cloud Security', current: 71, target: 92 },
  { domain: 'DevSecOps', current: 55, target: 88 },
  { domain: 'Identity', current: 68, target: 95 },
  { domain: 'SecOps', current: 74, target: 90 },
]

const riskTrend = [
  { month: 'Jul', critical: 12, high: 34, medium: 67 },
  { month: 'Aug', critical: 9, high: 28, medium: 71 },
  { month: 'Sep', critical: 14, high: 31, medium: 58 },
  { month: 'Oct', critical: 7, high: 22, medium: 63 },
  { month: 'Nov', critical: 5, high: 19, medium: 55 },
  { month: 'Dec', critical: 4, high: 15, medium: 48 },
]

const domainMaturity = [
  { domain: 'Zero Trust', score: 62, color: '#00f5ff' },
  { domain: 'Cloud Sec', score: 71, color: '#3b82f6' },
  { domain: 'Identity', score: 68, color: '#7c3aed' },
  { domain: 'SecOps', score: 74, color: '#00ff88' },
  { domain: 'DevSecOps', score: 55, color: '#f59e0b' },
  { domain: 'AI Gov', score: 38, color: '#ef4444' },
]

const kris = [
  { label: 'Mean Time to Detect', value: '4.2h', delta: '31% QoQ', positive: true, color: '#00f5ff' },
  { label: 'Mean Time to Respond', value: '1.8h', delta: '44% QoQ', positive: true, color: '#00ff88' },
  { label: 'Critical Vulnerabilities', value: '4', delta: '67% QoQ', positive: true, color: '#f59e0b' },
  { label: 'Identity Risk Score', value: '23/100', delta: '18pts QoQ', positive: true, color: '#7c3aed' },
]

const statusItems = [
  { icon: Shield, label: 'Security Posture', value: 'Managed', color: '#3b82f6' },
  { icon: AlertTriangle, label: 'Active Threats', value: '4 Critical', color: '#ef4444' },
  { icon: TrendingUp, label: 'Transformation', value: '68% Complete', color: '#00ff88' },
  { icon: Activity, label: 'SOC Health', value: 'Operational', color: '#00f5ff' },
]

const frameworks = [
  { name: 'NIST CSF', pct: 78 }, { name: 'NIST 800-207', pct: 62 }, { name: 'ISO 27001', pct: 84 },
  { name: 'MITRE ATT&CK', pct: 71 }, { name: 'CIS Controls', pct: 88 }, { name: 'OWASP SAMM', pct: 55 },
  { name: 'NIST AI RMF', pct: 34 },
]

const priorities = [
  { label: 'AI Governance Framework', urgency: 'Critical', color: '#ef4444' },
  { label: 'Identity Threat Detection', urgency: 'High', color: '#f59e0b' },
  { label: 'CNAPP Consolidation', urgency: 'High', color: '#f59e0b' },
  { label: 'Zero Trust Network Seg.', urgency: 'Medium', color: '#3b82f6' },
  { label: 'DevSecOps Pipeline Sec.', urgency: 'Medium', color: '#3b82f6' },
]

const fade = { hidden: { opacity: 0, y: 20 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08 } }) }
const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function ExecutiveDashboard() {
  return (
    <div>
      <SectionHeader
        title="Enterprise Security Command Center"
        subtitle="Real-time visibility into XYZ Corporation's security posture, transformation progress, and risk landscape."
        badge="LIVE · Executive View"
        icon={<Shield size={28} />}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {statusItems.map((item, i) => (
          <motion.div key={item.label} custom={i} variants={fade} initial="hidden" animate="visible">
            <GlassCard className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}>
                <item.icon size={16} style={{ color: item.color }} />
              </div>
              <div>
                <div className="text-xs text-slate-500">{item.label}</div>
                <div className="text-sm font-bold" style={{ color: item.color }}>{item.value}</div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kris.map((k, i) => (
          <motion.div key={k.label} custom={i + 4} variants={fade} initial="hidden" animate="visible">
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Security Maturity Radar</h3>
              <p className="text-xs text-slate-500">Current vs Target State</p>
            </div>
            <div className="flex gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#00f5ff' }} />Current</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#7c3aed' }} />Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.05)" />
              <PolarAngleAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Radar name="Current" dataKey="current" stroke="#00f5ff" fill="#00f5ff" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="Target" dataKey="target" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.08} strokeWidth={1} strokeDasharray="4 4" />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Risk Trend (6 Months)</h3>
              <p className="text-xs text-slate-500">Critical / High / Medium findings</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(0,255,136,0.1)', color: '#00ff88' }}>Improving</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={riskTrend}>
              <defs>
                <linearGradient id="gcrit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ghigh" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} /><stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} />
              <Area type="monotone" dataKey="medium" stroke="#3b82f6" fill="url(#ghigh)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="high" stroke="#f59e0b" fill="url(#ghigh)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="critical" stroke="#ef4444" fill="url(#gcrit)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <GlassCard className="lg:col-span-2">
          <h3 className="text-sm font-bold text-white mb-4">Domain Maturity Scores</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={domainMaturity} barSize={28}>
              <XAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {domainMaturity.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
        <GlassCard>
          <h3 className="text-sm font-bold text-white mb-4">Maturity Overview</h3>
          <div className="space-y-3">
            {domainMaturity.map(d => <ProgressBar key={d.domain} label={d.domain} value={d.score} color={d.color} />)}
          </div>
        </GlassCard>
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Eye size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Executive Transformation Narrative</h3>
          </div>
          <div className="space-y-3 text-sm text-slate-400 leading-relaxed">
            <p>XYZ Corporation has made <span className="text-cyan-400 font-semibold">significant strides</span> in its enterprise security transformation journey, elevating overall maturity from <span className="text-amber-400">Developing (Level 2)</span> to <span className="text-blue-400">Managed (Level 4)</span> across core domains over 18 months.</p>
            <p>The <span className="text-cyan-400 font-semibold">Zero Trust initiative</span> is progressing at 62% completion, with identity pillar and network microsegmentation as primary focus areas. Cloud security posture leads at 71%, driven by CNAPP adoption and unified telemetry strategy.</p>
            <p>The most critical gap remains <span className="text-red-400 font-semibold">AI/GenAI Governance</span> at 38% maturity — representing the highest business risk given accelerating enterprise AI adoption without commensurate governance controls.</p>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Priority Actions</h3>
          </div>
          <div className="space-y-3">
            {priorities.map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{item.label}</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: `${item.color}20`, color: item.color }}>{item.urgency}</span>
              </div>
            ))}
          </div>
          <Divider />
          <div className="flex items-center gap-2">
            <Lock size={14} style={{ color: '#00ff88' }} />
            <span className="text-xs text-slate-500">Board briefing: Q1 2026</span>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <Globe size={16} style={{ color: '#00f5ff' }} />
          <h3 className="text-sm font-bold text-white">Framework Alignment Status</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {frameworks.map(f => {
            const c = f.pct >= 75 ? '#00ff88' : f.pct >= 55 ? '#f59e0b' : '#ef4444'
            return (
              <div key={f.name} className="text-center">
                <div className="text-lg font-bold mb-1" style={{ color: c }}>{f.pct}%</div>
                <div className="text-xs text-slate-500">{f.name}</div>
                <div className="mt-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <div className="h-full rounded-full" style={{ width: `${f.pct}%`, background: c }} />
                </div>
              </div>
            )
          })}
        </div>
      </GlassCard>
    </div>
  )
}
