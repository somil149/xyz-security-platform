import { motion } from 'framer-motion'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import { Shield, User, Monitor, Network, Database, Brain, Eye, Zap } from 'lucide-react'
import { GlassCard, SectionHeader, MaturityBadge, ProgressBar, Divider } from '../components/ui'

const pillars = [
  { icon: User, label: 'Identity', score: 68, maturity: 'Managed' as const, color: '#00f5ff', desc: 'MFA deployed, PAM in progress. JIT access 40% coverage. Passwordless roadmap defined.' },
  { icon: Monitor, label: 'Device', score: 61, maturity: 'Defined' as const, color: '#3b82f6', desc: 'MDM enforced for 85% endpoints. Device health attestation partially implemented.' },
  { icon: Network, label: 'Network', score: 52, maturity: 'Defined' as const, color: '#7c3aed', desc: 'Microsegmentation 35% complete. SASE pilot underway. Legacy perimeter still dominant.' },
  { icon: Database, label: 'Application', score: 71, maturity: 'Managed' as const, color: '#00ff88', desc: 'API gateway enforced. WAAP deployed. App-level auth modernization 70% complete.' },
  { icon: Database, label: 'Data', score: 58, maturity: 'Defined' as const, color: '#f59e0b', desc: 'DLP deployed. DSPM pilot in progress. Data classification 60% complete.' },
  { icon: Brain, label: 'AI/Agents', score: 31, maturity: 'Developing' as const, color: '#ef4444', desc: 'AI trust boundaries undefined. Agentic AI governance absent. Critical gap.' },
  { icon: Eye, label: 'Visibility', score: 74, maturity: 'Managed' as const, color: '#00f5ff', desc: 'SIEM/XDR unified telemetry. UEBA deployed. Behavioral analytics maturing.' },
  { icon: Zap, label: 'Automation', score: 63, maturity: 'Defined' as const, color: '#3b82f6', desc: 'SOAR playbooks 45 active. Policy-as-code 30% coverage. Detection-as-code emerging.' },
]

const heatmapData = [
  { capability: 'Continuous Verification', identity: 72, device: 58, network: 41, app: 76, data: 55 },
  { capability: 'Least Privilege', identity: 65, device: 70, network: 48, app: 68, data: 62 },
  { capability: 'Microsegmentation', identity: 80, device: 55, network: 35, app: 60, data: 45 },
  { capability: 'Behavioral Analytics', identity: 68, device: 52, network: 44, app: 58, data: 40 },
  { capability: 'JIT/JEA Access', identity: 55, device: 48, network: 38, app: 65, data: 50 },
]

const phases = [
  { title: 'Immediate (0-90 days)', color: '#ef4444', items: ['Deploy AI trust boundary framework', 'Accelerate JIT/JEA to 80% coverage', 'Complete SASE pilot to production', 'Enforce device health attestation'] },
  { title: 'Near-Term (90-180 days)', color: '#f59e0b', items: ['Microsegmentation to 70% coverage', 'Passwordless rollout Phase 1', 'DSPM production deployment', 'Behavioral analytics tuning'] },
  { title: 'Strategic (180-365 days)', color: '#00ff88', items: ['Full Zero Trust architecture validation', 'Agentic AI governance framework', 'Continuous compliance automation', 'CISA ZT Maturity Level 4 target'] },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

function HeatCell({ value }: { value: number }) {
  const color = value >= 70 ? '#00ff88' : value >= 55 ? '#f59e0b' : value >= 40 ? '#f97316' : '#ef4444'
  return (
    <td className="p-2 text-center">
      <div className="inline-flex items-center justify-center w-12 h-8 rounded text-xs font-bold"
        style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>{value}</div>
    </td>
  )
}

export function ZeroTrust() {
  return (
    <div>
      <SectionHeader title="Zero Trust Architecture"
        subtitle="Identity-centric security transformation across all pillars. Continuous verification, least privilege, and assume-breach posture."
        badge="NIST 800-207 · CISA ZT Maturity Model" icon={<Shield size={28} />} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {pillars.map((p, i) => (
          <motion.div key={p.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard hover className="h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${p.color}20`, border: `1px solid ${p.color}30` }}>
                  <p.icon size={16} style={{ color: p.color }} />
                </div>
                <MaturityBadge level={p.maturity} />
              </div>
              <div className="text-sm font-bold text-white mb-1">{p.label} Pillar</div>
              <div className="text-2xl font-bold mb-2" style={{ color: p.color }}>{p.score}%</div>
              <ProgressBar value={p.score} color={p.color} showValue={false} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{p.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <h3 className="text-sm font-bold text-white mb-4">Zero Trust Pillar Maturity Radar</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={pillars.map(p => ({ pillar: p.label, score: p.score }))}>
              <PolarGrid stroke="rgba(255,255,255,0.05)" />
              <PolarAngleAxis dataKey="pillar" tick={{ fill: '#64748b', fontSize: 11 }} />
              <Radar dataKey="score" stroke="#00f5ff" fill="#00f5ff" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
        <GlassCard>
          <h3 className="text-sm font-bold text-white mb-4">Pillar Score Comparison</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={pillars} barSize={24}>
              <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {pillars.map((p, i) => <Cell key={i} fill={p.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <GlassCard className="mb-6">
        <h3 className="text-sm font-bold text-white mb-4">Zero Trust Capability Heatmap</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="text-left p-2 text-slate-500 font-medium">Capability</th>
                {['Identity', 'Device', 'Network', 'Application', 'Data'].map(h => (
                  <th key={h} className="p-2 text-slate-500 font-medium text-center">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapData.map(row => (
                <tr key={row.capability} className="border-t" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  <td className="p-2 text-slate-400 font-medium">{row.capability}</td>
                  <HeatCell value={row.identity} />
                  <HeatCell value={row.device} />
                  <HeatCell value={row.network} />
                  <HeatCell value={row.app} />
                  <HeatCell value={row.data} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {phases.map(phase => (
          <GlassCard key={phase.title}>
            <div className="text-xs font-bold mb-3 px-2 py-1 rounded-full inline-block"
              style={{ background: `${phase.color}20`, color: phase.color }}>{phase.title}</div>
            <ul className="space-y-2">
              {phase.items.map(item => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-400">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: phase.color }} />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
