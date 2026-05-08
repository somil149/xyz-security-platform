import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ChevronDown, ChevronUp, Star, Brain, Shield, Cloud, GitBranch } from 'lucide-react'
import { GlassCard, SectionHeader, Divider } from '../components/ui'

const questions = [
  {
    id: 1, category: 'Zero Trust Strategy', icon: Shield, color: '#00f5ff', level: 'Principal Architect',
    question: 'How would you design a Zero Trust architecture for a 50,000-employee global enterprise with legacy on-prem systems and multi-cloud?',
    guidance: 'Start with identity as the control plane. Emphasize phased approach: identity pillar first (SSO, MFA, PAM), then device trust, then network microsegmentation. Address legacy systems via proxy-based access rather than rip-and-replace. Highlight NIST 800-207 alignment and CISA ZT Maturity Model as governance framework.',
    technical: 'Discuss: Identity provider federation (Entra ID/Okta), SASE for network layer, CNAPP for cloud workloads, microsegmentation via NSX/Illumio, JIT/JEA for privileged access, continuous verification via UEBA.',
    executive: 'Frame as business risk reduction: "Zero Trust reduces breach blast radius by 80% and enables secure hybrid work without VPN complexity." Quantify: $X reduction in breach cost, Y% reduction in lateral movement incidents.',
    leadership: 'Demonstrate: stakeholder alignment across IT, security, and business; phased roadmap with quick wins; executive sponsorship strategy; change management for developer and user experience.',
  },
  {
    id: 2, category: 'AI/GenAI Governance', icon: Brain, color: '#7c3aed', level: 'Senior Director',
    question: 'The CISO asks you to build an enterprise AI governance framework from scratch in 90 days. What is your approach?',
    guidance: 'Day 1-30: Discovery — AI asset inventory, shadow AI detection, risk assessment. Day 31-60: Policy — AI usage policy, acceptable use, data classification for AI. Day 61-90: Controls — DLP integration, CASB for AI tools, runtime monitoring pilot.',
    technical: 'AI inventory tooling (Nightfall, Securiti), CASB for SaaS AI (Netskope, Zscaler), prompt injection testing, MITRE ATLAS mapping, NIST AI RMF alignment, ISO 42001 roadmap.',
    executive: 'Business framing: "47 unsanctioned AI tools represent $12M annual data leakage exposure. Governance framework reduces this to $2M within 90 days while enabling safe AI adoption." Position as enabler, not blocker.',
    leadership: 'Form AI Governance Council (CISO, CTO, Legal, Privacy, Business). Establish AI risk appetite. Create AI Champions program. Align with board on AI risk tolerance.',
  },
  {
    id: 3, category: 'Cloud Security', icon: Cloud, color: '#3b82f6', level: 'Principal Architect',
    question: 'How do you approach CNAPP strategy for an enterprise with AWS, Azure, and GCP with 2,400 cloud workloads?',
    guidance: 'Unified CNAPP over point tools. Evaluate: Wiz, Prisma Cloud, Defender for Cloud. Key capabilities: CSPM + CWPP + DSPM + CIEM in single platform. Avoid tool sprawl — consolidation is the goal.',
    technical: 'CSPM for posture, CWPP for runtime workload protection, DSPM for data discovery, CIEM for entitlement management, Kubernetes security, IaC scanning integration into CI/CD, unified telemetry to SIEM.',
    executive: 'ROI: Consolidating 3 CSPM tools into 1 CNAPP saves $1.2M/yr and reduces analyst context-switching. Single pane of glass improves MTTD by 40% for cloud incidents.',
    leadership: 'Vendor selection process: RFP, PoC with real workloads, security team buy-in, platform engineering partnership. Phased migration to avoid coverage gaps.',
  },
  {
    id: 4, category: 'DevSecOps', icon: GitBranch, color: '#00ff88', level: 'Senior Director',
    question: 'How do you build a Security Champions program that actually works at scale across 200 development teams?',
    guidance: 'Champions need: time allocation (10-15% of sprint), training (OWASP, secure coding), tooling (SAST in IDE), recognition (career path impact), and community (monthly meetups, Slack channel).',
    technical: 'Tooling: IDE plugins (Snyk, Semgrep), security training platforms (Secure Code Warrior), threat modeling tools (OWASP Threat Dragon), metrics dashboard for each team.',
    executive: 'Business case: Security Champions reduce cost-to-fix by 6x (fix in dev vs fix in prod). 200 champions = $4M annual savings in remediation costs. Faster release velocity as security is embedded, not a gate.',
    leadership: 'Executive sponsorship from CTO and CISO. Champions recognized in performance reviews. Quarterly security awards. Clear career path: Champion → Security Architect track.',
  },
  {
    id: 5, category: 'Executive Communication', icon: Star, color: '#f59e0b', level: 'Board Level',
    question: 'The board asks: "Are we secure enough?" How do you respond?',
    guidance: 'Never say yes or no. Frame as risk management: "We are managing cyber risk at an acceptable level for our business." Provide context: industry benchmarks, maturity trajectory, investment vs risk reduction.',
    technical: 'Support with data: MTTD/MTTR trends, maturity scores vs industry peers, framework alignment percentages, incident trend (improving), investment ROI.',
    executive: '"Our security posture has improved 30% YoY. We are in the top quartile of our industry peer group. Our remaining gaps — AI governance and identity modernization — are funded and on track. We are never 100% secure, but we are managing risk at board-approved levels."',
    leadership: 'Demonstrate: business alignment, risk quantification, investment stewardship, continuous improvement mindset, no fear of transparency about gaps.',
  },
]

function QuestionCard({ q }: { q: typeof questions[0] }) {
  const [open, setOpen] = useState(false)
  return (
    <GlassCard hover onClick={() => setOpen(!open)} className="cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: `${q.color}20`, border: `1px solid ${q.color}30` }}>
            <q.icon size={16} style={{ color: q.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-semibold" style={{ color: q.color }}>{q.category}</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', color: '#64748b' }}>{q.level}</span>
            </div>
            <p className="text-sm font-medium text-white leading-relaxed">{q.question}</p>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
              {[
                { label: 'Strategic Guidance', content: q.guidance, color: '#00f5ff' },
                { label: 'Technical Depth', content: q.technical, color: '#3b82f6' },
                { label: 'Executive Framing', content: q.executive, color: '#00ff88' },
                { label: 'Leadership Positioning', content: q.leadership, color: '#7c3aed' },
              ].map(section => (
                <div key={section.label} className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${section.color}15` }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: section.color }}>{section.label}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export function InterviewPrep() {
  return (
    <div>
      <SectionHeader title="Strategic Scenario Library"
        subtitle="Senior Director and Principal Architect scenario library with strategic guidance, technical depth, and executive framing."
        badge="Principal Architect · Senior Director · Board Level" icon={<MessageSquare size={28} />} />
      <div className="space-y-4">
        {questions.map(q => <QuestionCard key={q.id} q={q} />)}
      </div>
    </div>
  )
}
