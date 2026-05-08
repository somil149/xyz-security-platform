import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'
import { Activity, Eye, Zap, Shield, AlertTriangle, Brain } from 'lucide-react'
import { GlassCard, SectionHeader, MaturityBadge, ProgressBar, Divider, MetricCard } from '../components/ui'

const alertTrend = [
  { day: 'Mon', total: 1240, triaged: 980, escalated: 42 },
  { day: 'Tue', total: 1380, triaged: 1100, escalated: 38 },
  { day: 'Wed', total: 1120, triaged: 920, escalated: 55 },
  { day: 'Thu', total: 1560, triaged: 1280, escalated: 61 },
  { day: 'Fri', total: 1090, triaged: 890, escalated: 33 },
  { day: 'Sat', total: 780, triaged: 650, escalated: 22 },
  { day: 'Sun', total: 640, triaged: 540, escalated: 18 },
]

const capabilities = [
  { cap: 'SIEM', score: 74, maturity: 'Managed' as const, color: '#00f5ff', desc: 'Unified SIEM with 94% log coverage. Correlation rules tuned. Cost optimization needed.' },
  { cap: 'SOAR', score: 65, maturity: 'Defined' as const, color: '#3b82f6', desc: '45 active playbooks. 68% alert auto-triage. Expanding to identity response.' },
  { cap: 'XDR', score: 71, maturity: 'Managed' as const, color: '#7c3aed', desc: 'XDR platform deployed. Endpoint + cloud telemetry unified. Network XDR in progress.' },
  { cap: 'UEBA', score: 62, maturity: 'Defined' as const, color: '#00ff88', desc: 'User behavior analytics active. Insider threat detection maturing.' },
  { cap: 'Threat Hunting', score: 55, maturity: 'Defined' as const, color: '#f59e0b', desc: 'Structured threat hunting program. 2 hunts/month. Detection-as-code emerging.' },
  { cap: 'Detection Eng.', score: 48, maturity: 'Developing' as const, color: '#f97316', desc: 'Detection-as-code in early stages. MITRE ATT&CK coverage 61%.' },
]

const mitreCoverage = [
  { tactic: 'Initial Access', coverage: 78, color: '#00ff88' },
  { tactic: 'Execution', coverage: 71, color: '#00ff88' },
  { tactic: 'Persistence', coverage: 65, color: '#f59e0b' },
  { tactic: 'Privilege Esc.', coverage: 58, color: '#f59e0b' },
  { tactic: 'Defense Evasion', coverage: 52, color: '#f97316' },
  { tactic: 'Lateral Movement', coverage: 61, color: '#f59e0b' },
  { tactic: 'Exfiltration', coverage: 74, color: '#00ff88' },
  { tactic: 'Impact', coverage: 68, color: '#f59e0b' },
]

const kpis = [
  { label: 'MTTD', value: '4.2h', delta: '31% QoQ', positive: true, color: '#00f5ff' },
  { label: 'MTTR', value: '1.8h', delta: '44% QoQ', positive: true, color: '#00ff88' },
  { label: 'Alert Auto-Triage', value: '68%', delta: '+12% QoQ', positive: true, color: '#3b82f6' },
  { label: 'MITRE Coverage', value: '61%', delta: '+8% QoQ', positive: true, color: '#7c3aed' },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function SecurityOps() {
  return (
    <div>
      <SectionHeader title="Security Operations"
        subtitle="SOC modernization, SIEM/SOAR/XDR strategy, detection engineering, and AI-assisted threat operations."
        badge="SOC Modernization · Detection Engineering · MITRE ATT&CK" icon={<Activity size={28} />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {capabilities.map((c, i) => (
          <motion.div key={c.cap} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard hover className="h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-white">{c.cap}</span>
                <MaturityBadge level={c.maturity} />
              </div>
              <div className="text-2xl font-bold mb-2" style={{ color: c.color }}>{c.score}%</div>
              <ProgressBar value={c.score} color={c.color} showValue={false} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{c.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Eye size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Alert Volume (7 Days)</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={alertTrend}>
              <defs>
                <linearGradient id="gtotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.2} /><stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} />
              <Area type="monotone" dataKey="total" stroke="#00f5ff" fill="url(#gtotal)" strokeWidth={2} name="Total Alerts" />
              <Area type="monotone" dataKey="triaged" stroke="#3b82f6" fill="none" strokeWidth={1.5} name="Auto-Triaged" />
              <Area type="monotone" dataKey="escalated" stroke="#ef4444" fill="none" strokeWidth={1.5} name="Escalated" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">MITRE ATT&CK Coverage</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mitreCoverage} barSize={20} layout="vertical">
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="tactic" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="coverage" radius={[0, 4, 4, 0]}>
                {mitreCoverage.map((m, i) => <Cell key={i} fill={m.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Brain size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">AI-Assisted SOC</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {['AI-powered alert triage (68% automation)', 'LLM-assisted investigation summaries', 'Autonomous threat hunting queries', 'Predictive threat scoring', 'Natural language detection authoring'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#00f5ff' }} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} style={{ color: '#f59e0b' }} />
            <h3 className="text-sm font-bold text-white">Detection Engineering</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {['Detection-as-code pipeline (early stage)', 'SIGMA rule library: 340 rules', 'MITRE ATT&CK mapping: 61% coverage', 'Purple team exercises: quarterly', 'Detection SLA: P1 within 4h'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#f59e0b' }} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} style={{ color: '#ef4444' }} />
            <h3 className="text-sm font-bold text-white">SOC Modernization Gaps</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {['Detection-as-code coverage only 30%', 'No follow-the-sun SOC model', 'SIEM cost optimization needed', 'Identity-centric detection immature', 'Threat intel integration partial'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#ef4444' }} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
