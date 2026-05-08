import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Fingerprint, User, Shield, Lock, Zap, AlertTriangle } from 'lucide-react'
import { GlassCard, SectionHeader, MaturityBadge, ProgressBar, Divider, MetricCard } from '../components/ui'

const domains = [
  { domain: 'IAM Modernization', score: 68, maturity: 'Managed' as const, color: '#00f5ff', desc: 'SSO deployed enterprise-wide. SCIM provisioning 80% complete. Legacy IAM decommission in progress.' },
  { domain: 'PAM', score: 62, maturity: 'Defined' as const, color: '#3b82f6', desc: 'Privileged access vaulting active. Session recording for 70% of privileged accounts.' },
  { domain: 'Passwordless', score: 44, maturity: 'Developing' as const, color: '#7c3aed', desc: 'FIDO2/WebAuthn pilot for 15% of workforce. Phishing-resistant MFA roadmap defined.' },
  { domain: 'Machine Identities', score: 38, maturity: 'Developing' as const, color: '#ef4444', desc: 'Service account sprawl. 3,400+ machine identities unmanaged. Secrets rotation partial.' },
  { domain: 'CIEM', score: 55, maturity: 'Defined' as const, color: '#f59e0b', desc: 'Cloud entitlement management active. Excess permissions remediation ongoing.' },
  { domain: 'Identity Threat Det.', score: 51, maturity: 'Defined' as const, color: '#00ff88', desc: 'ITDR platform deployed. Behavioral identity analytics maturing. UEBA integrated.' },
]

const identityRisks = [
  { risk: 'Orphaned Accounts', count: 847, color: '#ef4444' },
  { risk: 'Excess Privileges', count: 2340, color: '#f97316' },
  { risk: 'Stale MFA', count: 412, color: '#f59e0b' },
  { risk: 'Shared Accounts', count: 156, color: '#ef4444' },
  { risk: 'Unmanaged SvcAccts', count: 3400, color: '#ef4444' },
  { risk: 'Expired Certs', count: 89, color: '#f59e0b' },
]

const kpis = [
  { label: 'IAM Maturity Score', value: '68%', delta: '+9% QoQ', positive: true, color: '#00f5ff' },
  { label: 'Privileged Accounts', value: '1,240', delta: '-18% QoQ', positive: true, color: '#3b82f6' },
  { label: 'MFA Coverage', value: '94%', delta: '+6% QoQ', positive: true, color: '#00ff88' },
  { label: 'Machine Identities', value: '3,400+', delta: 'Unmanaged', positive: false, color: '#ef4444' },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function Identity() {
  return (
    <div>
      <SectionHeader title="Identity-First Security"
        subtitle="IAM/PAM modernization, passwordless strategy, machine identities, and identity threat detection."
        badge="Identity-Centric Architecture · Zero Trust Identity Pillar" icon={<Fingerprint size={28} />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {domains.map((d, i) => (
          <motion.div key={d.domain} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard hover className="h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-white">{d.domain}</span>
                <MaturityBadge level={d.maturity} />
              </div>
              <div className="text-2xl font-bold mb-2" style={{ color: d.color }}>{d.score}%</div>
              <ProgressBar value={d.score} color={d.color} showValue={false} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{d.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} style={{ color: '#ef4444' }} />
            <h3 className="text-sm font-bold text-white">Identity Risk Inventory</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={identityRisks} barSize={24} layout="vertical">
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="risk" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={130} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {identityRisks.map((r, i) => <Cell key={i} fill={r.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Domain Maturity Overview</h3>
          </div>
          <div className="space-y-3">
            {domains.map(d => <ProgressBar key={d.domain} label={d.domain} value={d.score} color={d.color} />)}
          </div>
        </GlassCard>
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Lock size={16} style={{ color: '#7c3aed' }} />
            <h3 className="text-sm font-bold text-white">Passwordless Roadmap</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {[
              { phase: 'Q1', action: 'FIDO2 pilot expand to 30% workforce' },
              { phase: 'Q2', action: 'Phishing-resistant MFA for all privileged users' },
              { phase: 'Q3', action: 'Passwordless for all SaaS applications' },
              { phase: 'Q4', action: 'Full passwordless for 80% of workforce' },
            ].map(item => (
              <div key={item.phase} className="flex items-center gap-3">
                <span className="text-xs font-bold w-6 flex-shrink-0" style={{ color: '#7c3aed' }}>{item.phase}</span>
                <span>{item.action}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <User size={16} style={{ color: '#ef4444' }} />
            <h3 className="text-sm font-bold text-white">Machine Identity Crisis</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {['3,400+ unmanaged service accounts', 'No automated secrets rotation', 'AI agent identities ungoverned', 'Certificate lifecycle unmanaged', 'Non-human identity sprawl critical'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#ef4444' }} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} style={{ color: '#00ff88' }} />
            <h3 className="text-sm font-bold text-white">JIT/JEA Strategy</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {['JIT access for 40% of privileged roles', 'JEA enforcement for admin tasks', 'Time-bound access for cloud consoles', 'Approval workflows for sensitive access', 'Target: 90% JIT coverage by Q4'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#00ff88' }} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
