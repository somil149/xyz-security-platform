import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { GitBranch, Zap, AlertTriangle, Code } from 'lucide-react'
import { GlassCard, SectionHeader, MaturityBadge, ProgressBar, Divider, MetricCard } from '../components/ui'

const pipelineStages = [
  { stage: 'Pre-Commit', score: 72, color: '#00f5ff', tools: ['Gitleaks', 'Pre-commit hooks', 'Secrets scanning'] },
  { stage: 'Build', score: 68, color: '#3b82f6', tools: ['SAST (CodeQL)', 'SCA (Dependabot)', 'License scanning'] },
  { stage: 'Test', score: 61, color: '#7c3aed', tools: ['DAST (OWASP ZAP)', 'Container scan (Trivy)', 'IaC scan'] },
  { stage: 'Artifact', score: 74, color: '#00ff88', tools: ['SBOM generation', 'Image signing', 'Registry scanning'] },
  { stage: 'Deploy', score: 55, color: '#f59e0b', tools: ['Policy-as-code', 'Runtime protection', 'Drift detection'] },
  { stage: 'Runtime', score: 48, color: '#f97316', tools: ['RASP', 'eBPF monitoring', 'Behavioral detection'] },
]

const sdlcDomains = [
  { domain: 'Secrets Management', score: 71, maturity: 'Managed' as const, color: '#00f5ff' },
  { domain: 'Dependency Governance', score: 65, maturity: 'Defined' as const, color: '#3b82f6' },
  { domain: 'SBOM Strategy', score: 52, maturity: 'Defined' as const, color: '#7c3aed' },
  { domain: 'Container Security', score: 68, maturity: 'Managed' as const, color: '#00ff88' },
  { domain: 'IaC Security', score: 58, maturity: 'Defined' as const, color: '#f59e0b' },
  { domain: 'Security Champions', score: 44, maturity: 'Developing' as const, color: '#f97316' },
]

const kpis = [
  { label: 'Pipeline Security Score', value: '63%', delta: '+11% QoQ', positive: true, color: '#00f5ff' },
  { label: 'Secrets Leaked (30d)', value: '2', delta: '-85% QoQ', positive: true, color: '#00ff88' },
  { label: 'Vuln Fix SLA (P1)', value: '18h', delta: '-40% QoQ', positive: true, color: '#f59e0b' },
  { label: 'SBOM Coverage', value: '52%', delta: '+18% QoQ', positive: true, color: '#3b82f6' },
]

const toolchain = [
  { category: 'SAST', tools: 'CodeQL, Semgrep', status: 'Active', color: '#00ff88' },
  { category: 'SCA', tools: 'Dependabot, Snyk', status: 'Active', color: '#00ff88' },
  { category: 'Secrets', tools: 'Gitleaks, TruffleHog', status: 'Active', color: '#00ff88' },
  { category: 'Container', tools: 'Trivy, Grype', status: 'Active', color: '#00ff88' },
  { category: 'IaC', tools: 'Checkov, tfsec', status: 'Partial', color: '#f59e0b' },
  { category: 'DAST', tools: 'OWASP ZAP', status: 'Partial', color: '#f59e0b' },
  { category: 'RASP', tools: 'Not deployed', status: 'Gap', color: '#ef4444' },
  { category: 'SBOM', tools: 'Syft (pilot)', status: 'Pilot', color: '#3b82f6' },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function DevSecOps() {
  return (
    <div>
      <SectionHeader title="DevSecOps Maturity"
        subtitle="Secure SDLC, pipeline security, secrets management, SBOM strategy, and developer security enablement."
        badge="OWASP SAMM · NIST SSDF · Supply Chain Security" icon={<GitBranch size={28} />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      {/* Pipeline stages */}
      <GlassCard className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <GitBranch size={16} style={{ color: '#00f5ff' }} />
          <h3 className="text-sm font-bold text-white">CI/CD Pipeline Security Coverage</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {pipelineStages.map((s, i) => (
            <motion.div key={s.stage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <div className="p-3 rounded-lg text-center" style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${s.color}30` }}>
                <div className="text-xs text-slate-500 mb-2">{s.stage}</div>
                <div className="text-xl font-bold mb-2" style={{ color: s.color }}>{s.score}%</div>
                <div className="h-1 rounded-full mb-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                </div>
                <div className="space-y-1">
                  {s.tools.map(t => (
                    <div key={t} className="text-xs text-slate-500 truncate">{t}</div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <h3 className="text-sm font-bold text-white mb-4">SDLC Security Domain Scores</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sdlcDomains} barSize={24}>
              <XAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {sdlcDomains.map((d, i) => <Cell key={i} fill={d.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Code size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Security Toolchain Status</h3>
          </div>
          <div className="space-y-2">
            {toolchain.map(t => (
              <div key={t.category} className="flex items-center justify-between text-xs">
                <span className="text-slate-400 w-24">{t.category}</span>
                <span className="text-slate-500 flex-1 mx-2">{t.tools}</span>
                <span className="px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: `${t.color}20`, color: t.color }}>{t.status}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {sdlcDomains.map((d, i) => (
          <motion.div key={d.domain} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard hover>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white">{d.domain}</span>
                <MaturityBadge level={d.maturity} />
              </div>
              <ProgressBar value={d.score} color={d.color} />
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} style={{ color: '#f59e0b' }} />
            <h3 className="text-sm font-bold text-white">Critical Gaps</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {[
              'RASP not deployed — runtime application self-protection gap',
              'Security Champions program at 44% — developer enablement insufficient',
              'SBOM coverage at 52% — supply chain visibility incomplete',
              'IaC security scanning partial — Terraform/Helm gaps remain',
              'DAST coverage limited to 30% of APIs',
            ].map((gap, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#ef4444' }} />
                {gap}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} style={{ color: '#00ff88' }} />
            <h3 className="text-sm font-bold text-white">Transformation Priorities</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {[
              'Deploy RASP across all production Java/.NET services',
              'Scale Security Champions to 1 per team (target: 80 champions)',
              'Complete SBOM pipeline for all container images',
              'Implement detection-as-code for pipeline anomalies',
              'Achieve OWASP SAMM Level 3 by Q4',
            ].map((item, i) => (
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
