import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'
import { Brain, AlertTriangle, Eye, Shield, Zap, Lock } from 'lucide-react'
import { GlassCard, SectionHeader, MaturityBadge, ProgressBar, Divider, MetricCard } from '../components/ui'

const riskAreas = [
  { area: 'Prompt Injection', exposure: 87, color: '#ef4444' },
  { area: 'Shadow AI Usage', exposure: 74, color: '#f97316' },
  { area: 'Data Leakage', exposure: 68, color: '#f59e0b' },
  { area: 'Model Poisoning', exposure: 52, color: '#f59e0b' },
  { area: 'Agentic Autonomy', exposure: 91, color: '#ef4444' },
  { area: 'Supply Chain AI', exposure: 63, color: '#f97316' },
]

const governanceDomains = [
  { domain: 'AI Inventory', score: 42, maturity: 'Developing' as const, color: '#f59e0b', desc: 'Partial AI asset registry. Shadow AI untracked. No automated discovery.' },
  { domain: 'Policy Enforcement', score: 35, maturity: 'Developing' as const, color: '#ef4444', desc: 'AI usage policies exist but not enforced. No technical controls.' },
  { domain: 'Runtime Monitoring', score: 28, maturity: 'Initial' as const, color: '#ef4444', desc: 'No AI runtime telemetry. Blind spots in model behavior monitoring.' },
  { domain: 'Trust Scoring', score: 31, maturity: 'Initial' as const, color: '#ef4444', desc: 'No AI trust scoring framework. Human-AI interaction unaudited.' },
  { domain: 'Red Teaming', score: 44, maturity: 'Developing' as const, color: '#f59e0b', desc: 'Ad-hoc AI red teaming. No structured adversarial testing program.' },
  { domain: 'Vendor Risk', score: 55, maturity: 'Defined' as const, color: '#3b82f6', desc: 'AI vendor assessments in place. Third-party model risk partially addressed.' },
]

const radarData = governanceDomains.map(d => ({ domain: d.domain, score: d.score }))

const shadowAI = [
  { tool: 'ChatGPT / GPT-4', users: 1240, risk: 'High', color: '#ef4444' },
  { tool: 'GitHub Copilot', users: 890, risk: 'Medium', color: '#f59e0b' },
  { tool: 'Gemini / Bard', users: 430, risk: 'High', color: '#ef4444' },
  { tool: 'Claude', users: 310, risk: 'Medium', color: '#f59e0b' },
  { tool: 'Midjourney', users: 180, risk: 'Low', color: '#3b82f6' },
  { tool: 'Perplexity', users: 220, risk: 'Medium', color: '#f59e0b' },
]

const kpis = [
  { label: 'AI Governance Maturity', value: '38%', delta: 'Critical Gap', positive: false, color: '#ef4444' },
  { label: 'Shadow AI Tools Detected', value: '47', delta: '+12 this month', positive: false, color: '#f97316' },
  { label: 'Prompt Injection Exposure', value: '87/100', delta: 'Critical Risk', positive: false, color: '#ef4444' },
  { label: 'AI Policy Coverage', value: '23%', delta: 'Needs Immediate Action', positive: false, color: '#f59e0b' },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function AIGovernance() {
  return (
    <div>
      <SectionHeader title="AI/GenAI Governance"
        subtitle="Agentic AI risk management, shadow AI governance, trust scoring, and runtime observability framework."
        badge="NIST AI RMF · ISO 42001 · MITRE ATLAS" icon={<Brain size={28} />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {governanceDomains.map((d, i) => (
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
            <h3 className="text-sm font-bold text-white">AI Risk Exposure by Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={riskAreas} barSize={28} layout="vertical">
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="area" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={110} />
              <Tooltip contentStyle={ttStyle} />
              <Bar dataKey="exposure" radius={[0, 4, 4, 0]}>
                {riskAreas.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Eye size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Governance Maturity Radar</h3>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.05)" />
              <PolarAngleAxis dataKey="domain" tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar dataKey="score" stroke="#ef4444" fill="#ef4444" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <GlassCard className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={16} style={{ color: '#f97316' }} />
          <h3 className="text-sm font-bold text-white">Shadow AI Discovery</h3>
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>47 tools detected</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                {['AI Tool', 'Active Users', 'Risk Level', 'Data Exposure', 'Governance Status'].map(h => (
                  <th key={h} className="text-left p-2 text-slate-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shadowAI.map(row => (
                <tr key={row.tool} className="border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  <td className="p-2 text-white font-medium">{row.tool}</td>
                  <td className="p-2 text-slate-400">{row.users.toLocaleString()}</td>
                  <td className="p-2">
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{ background: `${row.color}20`, color: row.color }}>{row.risk}</span>
                  </td>
                  <td className="p-2 text-slate-400">Uncontrolled</td>
                  <td className="p-2"><span className="text-red-400">Ungoverned</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">AI Governance Roadmap</h3>
          </div>
          <div className="space-y-3">
            {[
              { phase: '30 Days', action: 'AI asset inventory & shadow AI discovery', color: '#ef4444' },
              { phase: '60 Days', action: 'AI usage policy enforcement & DLP integration', color: '#f97316' },
              { phase: '90 Days', action: 'AI runtime monitoring & telemetry pipeline', color: '#f59e0b' },
              { phase: '180 Days', action: 'AI trust scoring & behavioral governance', color: '#3b82f6' },
              { phase: '365 Days', action: 'Agentic AI governance framework & ISO 42001 alignment', color: '#00ff88' },
            ].map(item => (
              <div key={item.phase} className="flex items-center gap-3">
                <span className="text-xs font-bold w-16 flex-shrink-0" style={{ color: item.color }}>{item.phase}</span>
                <span className="text-xs text-slate-400">{item.action}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Lock size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">AI Security Reference Architecture</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {[
              { layer: 'AI Governance Council', desc: 'Cross-functional oversight, policy, risk acceptance' },
              { layer: 'AI Inventory & Discovery', desc: 'Automated AI asset registry, shadow AI detection' },
              { layer: 'Policy Enforcement Layer', desc: 'DLP, CASB, browser isolation for AI tools' },
              { layer: 'Runtime Monitoring', desc: 'Prompt logging, output filtering, behavioral telemetry' },
              { layer: 'Trust Scoring Engine', desc: 'Model trust scores, human-AI interaction audit' },
              { layer: 'Red Team / Adversarial', desc: 'Structured AI red teaming, MITRE ATLAS mapping' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#00f5ff' }} />
                <div>
                  <div className="font-semibold text-white">{item.layer}</div>
                  <div className="text-slate-500">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
