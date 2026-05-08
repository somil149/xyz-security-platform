import { motion } from 'framer-motion'
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'
import { AlertTriangle, TrendingUp, Shield, DollarSign } from 'lucide-react'
import { GlassCard, SectionHeader, Divider, MetricCard } from '../components/ui'

const riskMatrix = [
  { name: 'AI Governance Gap', likelihood: 9, impact: 9, color: '#ef4444' },
  { name: 'Ransomware', likelihood: 7, impact: 10, color: '#ef4444' },
  { name: 'Cloud Misconfiguration', likelihood: 8, impact: 7, color: '#ef4444' },
  { name: 'Identity Takeover', likelihood: 7, impact: 8, color: '#ef4444' },
  { name: 'Supply Chain Attack', likelihood: 5, impact: 9, color: '#f97316' },
  { name: 'Insider Threat', likelihood: 4, impact: 7, color: '#f59e0b' },
  { name: 'API Breach', likelihood: 6, impact: 6, color: '#f97316' },
  { name: 'DDoS', likelihood: 5, impact: 5, color: '#f59e0b' },
]

const cyberEconomics = [
  { category: 'Breach Cost Avoided', value: 18.4, color: '#00ff88' },
  { category: 'Downtime Reduction', value: 6.2, color: '#00f5ff' },
  { category: 'Tool Consolidation', value: 3.8, color: '#3b82f6' },
  { category: 'Compliance Savings', value: 2.1, color: '#7c3aed' },
  { category: 'Productivity Gain', value: 4.5, color: '#00ff88' },
]

const kpis = [
  { label: 'Cyber Risk Score', value: '42/100', delta: '-18pts QoQ', positive: true, color: '#00f5ff' },
  { label: 'Risk Reduction ROI', value: '340%', delta: 'AI Governance', positive: true, color: '#00ff88' },
  { label: 'Compliance Score', value: '82%', delta: '+4% QoQ', positive: true, color: '#3b82f6' },
  { label: 'Annual Risk Exposure', value: '$34M', delta: '-$8M QoQ', positive: true, color: '#f59e0b' },
]

const ttStyle = { background: '#0d1f3c', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 8, fontSize: 12 }

export function RiskGovernance() {
  return (
    <div>
      <SectionHeader title="Risk Governance"
        subtitle="Enterprise risk management, cyber economics, risk quantification, and board-level risk reporting."
        badge="NIST CSF · ISO 27001 · Enterprise Risk Management" icon={<AlertTriangle size={28} />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <MetricCard label={k.label} value={k.value} delta={k.delta} deltaPositive={k.positive} color={k.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} style={{ color: '#ef4444' }} />
            <h3 className="text-sm font-bold text-white">Enterprise Risk Matrix</h3>
            <span className="ml-auto text-xs text-slate-500">Likelihood vs Impact</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
              <XAxis type="number" dataKey="likelihood" name="Likelihood" domain={[0, 10]}
                tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: 'Likelihood', position: 'bottom', fill: '#64748b', fontSize: 11 }} />
              <YAxis type="number" dataKey="impact" name="Impact" domain={[0, 10]}
                tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: 'Impact', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }} />
              <Tooltip contentStyle={ttStyle} cursor={{ strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.1)' }}
                content={({ payload }) => payload?.[0] ? (
                  <div style={ttStyle} className="p-2">
                    <div className="font-semibold text-white">{payload[0].payload.name}</div>
                    <div className="text-slate-400">Likelihood: {payload[0].payload.likelihood}/10</div>
                    <div className="text-slate-400">Impact: {payload[0].payload.impact}/10</div>
                  </div>
                ) : null} />
              <Scatter data={riskMatrix} fill="#00f5ff">
                {riskMatrix.map((r, i) => (
                  <Cell key={i} fill={r.color} fillOpacity={0.8} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <DollarSign size={16} style={{ color: '#00ff88' }} />
            <h3 className="text-sm font-bold text-white">Cyber Economics ($M Annual Value)</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={cyberEconomics} barSize={28} layout="vertical">
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={140} />
              <Tooltip contentStyle={ttStyle} formatter={(v) => [`$${v}M`, 'Value']} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {cyberEconomics.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.8} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} style={{ color: '#00f5ff' }} />
            <h3 className="text-sm font-bold text-white">Top Enterprise Risks</h3>
          </div>
          <div className="space-y-3">
            {riskMatrix.slice(0, 5).map((r) => (
              <div key={r.name} className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{r.name}</span>
                <span className="px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: `${r.color}20`, color: r.color }}>
                  {r.likelihood * r.impact >= 63 ? 'Critical' : r.likelihood * r.impact >= 42 ? 'High' : 'Medium'}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} style={{ color: '#00ff88' }} />
            <h3 className="text-sm font-bold text-white">Board Talking Points</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {[
              'Cyber risk reduced 30% YoY through Zero Trust investment',
              'AI governance gap represents $12M annual exposure',
              'Security transformation delivering 340% ROI on AI governance',
              'MTTD improved 31% — faster breach detection',
              'Cloud security posture at 71% — on track for 88% target',
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#00ff88' }} />
                {point}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <DollarSign size={16} style={{ color: '#f59e0b' }} />
            <h3 className="text-sm font-bold text-white">Tool Rationalization</h3>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            {[
              'Consolidate 3 CSPM tools → 1 CNAPP: save $1.2M/yr',
              'Retire legacy SIEM → modern XDR: save $800K/yr',
              'Consolidate 5 endpoint tools → 2: save $600K/yr',
              'Unify identity platforms: save $400K/yr',
              'Total consolidation opportunity: $3.8M/yr',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#f59e0b' }} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
