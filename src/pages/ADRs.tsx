import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react'
import { GlassCard, SectionHeader, Divider } from '../components/ui'

const adrs = [
  {
    id: 'ADR-001', title: 'Zero Trust Architecture Adoption', status: 'Accepted', color: '#00ff88',
    context: 'XYZ Corporation operates a hybrid environment with 50,000+ employees, legacy on-prem systems, and multi-cloud workloads. Traditional perimeter-based security is insufficient for modern threat landscape.',
    decision: 'Adopt NIST 800-207 aligned Zero Trust Architecture with identity as the primary control plane. Implement in phases: Identity → Device → Network → Application → Data.',
    alternatives: ['Perimeter enhancement (rejected: insufficient for cloud-first)', 'SASE-only approach (rejected: incomplete coverage)', 'Micro-perimeter model (rejected: operational complexity)'],
    tradeoffs: 'Increased implementation complexity and user friction during transition. Mitigated by phased rollout and change management program.',
    businessImpact: 'Reduces breach blast radius by estimated 80%. Enables secure hybrid work. Reduces VPN infrastructure costs by $600K/yr.',
    securityImpact: 'Eliminates implicit trust. Continuous verification for all access. Least privilege enforced at every layer.',
  },
  {
    id: 'ADR-002', title: 'CNAPP Platform Strategy', status: 'Accepted', color: '#00ff88',
    context: 'Current state: 3 separate CSPM tools, 2 CWPP solutions, no DSPM, no CIEM. Tool sprawl causing alert fatigue, coverage gaps, and $2.4M annual redundant spend.',
    decision: 'Consolidate to single CNAPP platform (Wiz selected via competitive PoC). Provides unified CSPM + CWPP + DSPM + CIEM + Kubernetes security in single platform.',
    alternatives: ['Best-of-breed point tools (rejected: integration complexity)', 'Cloud-native tools only (rejected: multi-cloud coverage gaps)', 'MSSP-managed (rejected: loss of internal capability)'],
    tradeoffs: 'Vendor lock-in risk. Mitigated by contractual exit clauses and data portability requirements.',
    businessImpact: 'Saves $1.2M/yr through tool consolidation. Reduces analyst context-switching. Single pane of glass for multi-cloud.',
    securityImpact: 'Unified telemetry improves MTTD for cloud incidents by 40%. DSPM closes data visibility gap.',
  },
  {
    id: 'ADR-003', title: 'AI Governance Architecture', status: 'Proposed', color: '#f59e0b',
    context: '47 unsanctioned AI tools detected in enterprise. No AI governance framework. Prompt injection exposure at 87/100. Agentic AI adoption accelerating without controls.',
    decision: 'Implement layered AI governance: AI Governance Council (policy) → AI Inventory (discovery) → Policy Enforcement (CASB/DLP) → Runtime Monitoring (telemetry) → Trust Scoring (behavioral).',
    alternatives: ['Block all AI tools (rejected: business impact)', 'Allowlist only (rejected: shadow AI continues)', 'Vendor-managed governance (rejected: insufficient control)'],
    tradeoffs: 'Governance overhead for AI teams. Mitigated by self-service approval workflows and AI Champions program.',
    businessImpact: 'Reduces AI-related data leakage exposure from $12M to $2M annually. Enables safe AI adoption at scale.',
    securityImpact: 'Closes prompt injection exposure. Provides AI runtime visibility. Enables agentic AI governance.',
  },
  {
    id: 'ADR-004', title: 'Identity-First Security Architecture', status: 'Accepted', color: '#00ff88',
    context: 'Identity is the new perimeter. Current state: fragmented IAM, legacy PAM, no passwordless strategy, 3,400+ unmanaged machine identities.',
    decision: 'Adopt identity-first architecture: Unified IDP (Entra ID) → PAM modernization (CyberArk) → Passwordless (FIDO2) → Machine identity management (HashiCorp Vault) → ITDR (SentinelOne).',
    alternatives: ['Federated multi-IDP (rejected: complexity)', 'Cloud-only identity (rejected: hybrid coverage)', 'Legacy PAM retention (rejected: insufficient for modern threats)'],
    tradeoffs: 'Migration complexity from legacy systems. Mitigated by parallel-run strategy and phased cutover.',
    businessImpact: 'Eliminates $4.2M wire fraud risk (AiTM attacks). Reduces identity-related incidents by 60%.',
    securityImpact: 'Phishing-resistant MFA eliminates credential theft vector. JIT/JEA reduces privileged access exposure.',
  },
  {
    id: 'ADR-005', title: 'SIEM Modernization Strategy', status: 'In Review', color: '#3b82f6',
    context: 'Current SIEM: high cost, alert fatigue (1,200+ daily alerts), 6-month data retention, limited cloud telemetry. MTTD at 4.2h — target is sub-1h.',
    decision: 'Migrate to cloud-native SIEM/XDR platform. Evaluate Microsoft Sentinel + Defender XDR vs Splunk Cloud vs CrowdStrike Falcon. Decision pending PoC results.',
    alternatives: ['Retain current SIEM with optimization (under evaluation)', 'MSSP-managed SIEM (rejected: loss of detection capability)', 'XDR-only without SIEM (rejected: compliance requirements)'],
    tradeoffs: 'Migration risk and data continuity. Parallel-run required for 90 days minimum.',
    businessImpact: 'Estimated $800K/yr savings. Improved MTTD target: sub-1h. Reduced analyst burnout.',
    securityImpact: 'Unified XDR telemetry. AI-assisted triage. Better cloud detection coverage.',
  },
]

function ADRCard({ adr }: { adr: typeof adrs[0] }) {
  const [open, setOpen] = useState(false)
  return (
    <GlassCard hover onClick={() => setOpen(!open)} className="cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: `${adr.color}20`, border: `1px solid ${adr.color}30` }}>
            <FileText size={16} style={{ color: adr.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-mono" style={{ color: '#64748b' }}>{adr.id}</span>
              <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: `${adr.color}20`, color: adr.color }}>{adr.status}</span>
            </div>
            <p className="text-sm font-bold text-white">{adr.title}</p>
          </div>
        </div>
        <div className="ml-3 flex-shrink-0 text-slate-500">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <Divider />
            <div className="space-y-4 mt-2">
              {[
                { label: 'Context', content: adr.context, color: '#64748b' },
                { label: 'Decision', content: adr.decision, color: '#00f5ff' },
                { label: 'Tradeoffs', content: adr.tradeoffs, color: '#f59e0b' },
                { label: 'Business Impact', content: adr.businessImpact, color: '#00ff88' },
                { label: 'Security Impact', content: adr.securityImpact, color: '#3b82f6' },
              ].map(section => (
                <div key={section.label}>
                  <div className="text-xs font-semibold mb-1" style={{ color: section.color }}>{section.label}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{section.content}</p>
                </div>
              ))}
              <div>
                <div className="text-xs font-semibold mb-2" style={{ color: '#f97316' }}>Alternatives Considered</div>
                <ul className="space-y-1">
                  {adr.alternatives.map((alt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle size={12} className="mt-0.5 flex-shrink-0" style={{ color: '#64748b' }} />{alt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export function ADRs() {
  return (
    <div>
      <SectionHeader title="Architecture Decision Records"
        subtitle="Professional ADR repository documenting key architectural decisions, alternatives, tradeoffs, and business impact."
        badge="Engineering Standards · Architecture Governance" icon={<FileText size={28} />} />
      <div className="space-y-4">
        {adrs.map(adr => <ADRCard key={adr.id} adr={adr} />)}
      </div>
    </div>
  )
}
