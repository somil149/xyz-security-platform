import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Cloud, Shield, Database, AlertTriangle, Zap } from 'lucide-react'
import { GlassCard, SectionHeader, MaturityBadge, ProgressBar, Divider, MetricCard } from '../components/ui'

const clouds = [
  { name: 'AWS', score: 74, color: '#f59e0b', workloads: 1240, criticalFindings: 8 },
  { name: 'Azure', score: 71, color: '#3b82f6', workloads: 890, criticalFindings: 12 },
  { name: 'GCP', score: 68, color: '#00ff88', workloads: 340, criticalFindings: 5 },
  { name: 'Hybrid', score: 55, color: '#7c3aed', workloads: 210, criticalFindings: 18 },
]

const capabilities = [
  { cap: 'CNAPP', score: 68, maturity: 'Managed' as const, color: '#00f5ff', desc: 'Unified CNAPP platform deployed. CSPM + CWPP integrated. DSPM in pilot.' },
  { cap: 'CSPM', score: 74, maturity: 'Managed' as const, color: '#3b82f6', desc: 'Continuous posture monitoring active. 94% cloud assets covered.' },
  { cap: 'DSPM', score: 42, maturity: 'Developing' as const, color: '#f59e0b', desc: 'Data security posture management in pilot. Sensitive data discovery 40% complete.' },
  { cap: 'CWPP', score: 65, maturity: 'Defined' as const, color: '#00ff88', desc: 'Workload protection deployed. Container runtime security active.' },
  { cap: 'CIEM', score: 58, maturity: 'Defined' as const, color: '#7c3aed', desc: 'Cloud entitlement management active. Excess permissions remediation ongoing.' },
  { cap: 'SASE/SSE', score: 51, maturity: 'Defined' as const, color: '#f97316', desc: 'SASE architecture in design. SSE pilot underway for remote access.' },
]

const findings = [
  { category: 'Misconfigured S3/Blob', count: 34, severity: 'High', color: '#f59e0b' },
  { category: 'Overprivileged IAM Roles', count: 127, severity: 'Critical', color: '#ef4444' },
  { category: 'Unencrypted Data at Rest', count: 18, severity: 'High', color: '#f59e0b' },
  { category: 'Public Exposure', count: 9, severity: 'Critical', color: '#ef4444' },
  { category: 'Missing MFA on Root', count: 3, severity: 'Critical', color: '#ef4444' },
  { category: 'Outdated Container Images', count: 56, severity: 'Medium', color: '#3b82f6' },
]

const kpis = [
  { label: 'Cloud Security Score', value: '71%', delta: '+8% QoQ', positive: true, color: '#00f5ff' },
  { label: 'Critical Findings', value: '43', delta: '-22% QoQ', positive: true, color: '#ef4444' },
  { label: 'Cloud Assets Covered', value: '94%', delta: '+6% QoQ', positive: true, color: '#00ff88' },
  { label: 'Compliance Score', value: '82%', delta: '+4% QoQ', positive: true, color: '#3b82f6' },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function CloudSecurity() {
  return (
    <div>
      <SectionHeader title="Cloud Security Posture"
        subtitle="Multi-cloud governance, CNAPP strategy, and unified cloud security architecture across AWS, Azure, and GCP."
        badge="CNAPP · CSPM · DSPM · CWPP · CIEM" icon={<Cloud size={28} />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      {/* Multi-cloud posture */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {clouds.map((c, i) => (
          <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard hover className="text-center">
              <div className="text-xs text-slate-500 mb-2">{c.name}</div>
              <div className="text-3xl font-bold mb-2" style={{ color: c.color }}>{c.score}%</div>
              <ProgressBar value={c.score} color={c.color} showValue={false} />
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-1.5 rounded" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="text-slate-500">Workloads</div>
                  <div className="font-bold text-white">{c.workloads.toLocaleString()}</div>
                </div>
                <div className="p-1.5 rounded" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="text-slate-500">Critical</div>
                  <div className="font-bold" style={{ color: '#ef4444' }}>{c.criticalFindings}</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Capability tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {capabilities.map((cap, i) => (
          <motion.div key={cap.cap} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard hover className="h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-white">{cap.cap}</span>
                <MaturityBadge level={cap.maturity} />
              </div>
              <div className="text-2xl font-bold mb-2" style={{ color: cap.color }}>{cap.score}%</div>
              <ProgressBar value={cap.score} color={cap.color} showValue={false} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{cap.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} style={{ color: '#ef4444' }} />
            <h3 className="text-sm font-bold text-white">Top Cloud Security Findings</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={findings} barSize={20} layout="vertical">
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={160} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {findings.map((f, i) => <Cell key={i} fill={f.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Cloud Security Maturity</h3>
          </div>
          <div className="space-y-3">
            {capabilities.map(c => <ProgressBar key={c.cap} label={c.cap} value={c.score} color={c.color} />)}
          </div>
        </GlassCard>
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { title: 'Platform Consolidation', icon: Zap, color: '#00f5ff', items: ['Consolidate 3 CSPM tools into unified CNAPP', 'Eliminate duplicate CWPP agents', 'Unify cloud telemetry pipeline', 'Single pane of glass for multi-cloud'] },
          { title: 'Critical Remediations', icon: AlertTriangle, color: '#ef4444', items: ['Remediate 127 overprivileged IAM roles', 'Enforce MFA on all cloud root accounts', 'Encrypt all data at rest (18 gaps)', 'Remove 9 publicly exposed resources'] },
          { title: 'Strategic Roadmap', icon: Database, color: '#00ff88', items: ['DSPM production deployment (Q2)', 'SASE architecture completion (Q3)', 'CIEM automation (Q3)', 'Cloud security posture target: 88% (Q4)'] },
        ].map(section => (
          <GlassCard key={section.title}>
            <div className="flex items-center gap-2 mb-4">
              <section.icon size={16} style={{ color: section.color }} />
              <h3 className="text-sm font-bold text-white">{section.title}</h3>
            </div>
            <ul className="space-y-2">
              {section.items.map(item => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-400">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: section.color }} />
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
