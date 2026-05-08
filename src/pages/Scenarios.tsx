import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FlaskConical, AlertTriangle, Shield, Eye, ChevronDown, ChevronUp } from 'lucide-react'
import { GlassCard, SectionHeader, Divider } from '../components/ui'

const scenarios = [
  {
    id: 1, title: 'Ransomware Attack', severity: 'Critical', color: '#ef4444',
    context: 'A sophisticated ransomware group exploits an unpatched VPN vulnerability to gain initial access. They move laterally using stolen credentials, encrypt 40% of file servers, and exfiltrate 2TB of sensitive data before detection.',
    detection: ['SIEM alert: unusual SMB lateral movement at 02:14 AM', 'EDR behavioral detection: mass file encryption pattern', 'UEBA: anomalous admin account activity from unusual geo'],
    response: ['Isolate affected segments via SOAR playbook (automated)', 'Activate IR retainer — engage forensics team', 'Executive crisis bridge — CISO, CTO, Legal, Comms', 'Preserve forensic evidence before remediation', 'Assess backup integrity and initiate recovery'],
    lessons: ['JIT access would have prevented lateral movement', 'Network microsegmentation would have contained blast radius', 'Immutable backups critical — 3-2-1-1-0 strategy needed'],
    boardMsg: 'Ransomware incident contained within 4 hours. Zero data loss due to immutable backup strategy. Estimated $8M breach cost avoided through rapid detection and response.',
  },
  {
    id: 2, title: 'AI Prompt Injection Incident', severity: 'High', color: '#f97316',
    context: 'An attacker embeds malicious instructions in a document processed by the enterprise AI assistant. The AI executes unauthorized actions, exfiltrating sensitive HR data to an external endpoint.',
    detection: ['AI runtime monitoring: anomalous output pattern detected', 'DLP alert: sensitive data in AI response payload', 'API gateway: unusual external data transfer from AI service'],
    response: ['Suspend affected AI service immediately', 'Preserve AI interaction logs for forensic analysis', 'Identify scope of data exfiltration', 'Notify DPO — assess regulatory notification requirements', 'Implement input validation and output filtering'],
    lessons: ['AI runtime monitoring is non-negotiable', 'Input sanitization must be enforced at AI gateway layer', 'AI services need least-privilege data access', 'Human-in-the-loop required for sensitive data operations'],
    boardMsg: 'Novel AI attack vector exploited. Incident highlights critical need for AI governance investment. Immediate controls deployed. AI governance framework fast-tracked.',
  },
  {
    id: 3, title: 'Cloud Breach Investigation', severity: 'Critical', color: '#ef4444',
    context: 'Threat actor compromises a developer\'s AWS access keys via a public GitHub repository. They spin up crypto-mining infrastructure and attempt to access S3 buckets containing customer PII.',
    detection: ['AWS GuardDuty: unusual EC2 instance launch in non-standard region', 'CSPM alert: new IAM role with admin permissions created', 'CloudTrail: S3 bucket access from unknown IP'],
    response: ['Revoke compromised credentials immediately', 'Terminate unauthorized EC2 instances', 'Audit all IAM changes in past 30 days', 'Assess S3 access logs for data exfiltration', 'Rotate all developer AWS credentials'],
    lessons: ['Secrets scanning in CI/CD would have prevented exposure', 'CIEM would have flagged excessive IAM permissions', 'CloudTrail alerting needs real-time SIEM integration'],
    boardMsg: 'Cloud credential compromise detected and contained in 2.5 hours. No customer data exfiltrated. Secrets management program accelerated as priority initiative.',
  },
  {
    id: 4, title: 'Identity Takeover Attack', severity: 'High', color: '#f59e0b',
    context: 'Adversary conducts targeted phishing campaign against finance executives. Compromises CFO account via adversary-in-the-middle attack bypassing legacy MFA. Attempts $4.2M wire transfer.',
    detection: ['ITDR: impossible travel alert — CFO login from two continents', 'UEBA: anomalous financial system access pattern', 'Email security: wire transfer request flagged by AI model'],
    response: ['Force session termination and credential reset', 'Block wire transfer — notify finance team', 'Engage identity forensics — review all CFO activity 30 days', 'Notify executive team and legal', 'Deploy phishing-resistant MFA for all executives immediately'],
    lessons: ['Legacy MFA (SMS/TOTP) insufficient against AiTM attacks', 'FIDO2/WebAuthn is the only phishing-resistant option', 'ITDR is essential for executive account protection'],
    boardMsg: '$4.2M wire fraud attempt blocked. Zero financial loss. Incident accelerates passwordless MFA rollout for all executives. Board-level awareness training initiated.',
  },
]

function ScenarioCard({ scenario }: { scenario: typeof scenarios[0] }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <GlassCard hover onClick={() => setExpanded(!expanded)} className="cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: `${scenario.color}20`, border: `1px solid ${scenario.color}30` }}>
            <FlaskConical size={16} style={{ color: scenario.color }} />
          </div>
          <div>
            <div className="text-sm font-bold text-white">{scenario.title}</div>
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: `${scenario.color}20`, color: scenario.color }}>{scenario.severity}</span>
          </div>
        </div>
        {expanded ? <ChevronUp size={16} className="text-slate-500 flex-shrink-0" /> : <ChevronDown size={16} className="text-slate-500 flex-shrink-0" />}
      </div>
      <p className="text-xs text-slate-400 leading-relaxed mb-3">{scenario.context}</p>
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <Divider />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Eye size={12} style={{ color: '#00f5ff' }} />
                  <span className="text-xs font-semibold text-white">Detection Signals</span>
                </div>
                <ul className="space-y-1">
                  {scenario.detection.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#00f5ff' }} />{d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={12} style={{ color: '#00ff88' }} />
                  <span className="text-xs font-semibold text-white">Response Actions</span>
                </div>
                <ul className="space-y-1">
                  {scenario.response.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#00ff88' }} />{r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={12} style={{ color: '#f59e0b' }} />
                  <span className="text-xs font-semibold text-white">Lessons Learned</span>
                </div>
                <ul className="space-y-1">
                  {scenario.lessons.map((l, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#f59e0b' }} />{l}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'rgba(0,245,255,0.05)', border: '1px solid rgba(0,245,255,0.1)' }}>
                <div className="text-xs font-semibold text-cyan-400 mb-1">Board Communication</div>
                <p className="text-xs text-slate-400 leading-relaxed">{scenario.boardMsg}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export function Scenarios() {
  return (
    <div>
      <SectionHeader title="Scenario Simulations"
        subtitle="Enterprise threat simulation library with detection strategies, response workflows, and executive communication templates."
        badge="Threat Simulation · Incident Response · Executive Comms" icon={<FlaskConical size={28} />} />
      <div className="space-y-4">
        {scenarios.map(s => <ScenarioCard key={s.id} scenario={s} />)}
      </div>
    </div>
  )
}
