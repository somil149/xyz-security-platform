import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  glow?: 'cyan' | 'blue' | 'purple' | 'none'
  hover?: boolean
  onClick?: () => void
}

export function GlassCard({ children, className = '', glow = 'none', hover = false, onClick }: GlassCardProps) {
  const glowClass = glow === 'cyan' ? 'glow-cyan' : glow === 'blue' ? 'glow-blue' : ''
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { scale: 1.02, y: -2 } : undefined}
      className={`glass rounded-xl p-4 ${glowClass} ${hover ? 'glass-hover cursor-pointer transition-all duration-300' : ''} ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface MetricCardProps {
  label: string
  value: string | number
  delta?: string
  deltaPositive?: boolean
  icon?: ReactNode
  color?: string
  subtitle?: string
}

export function MetricCard({ label, value, delta, deltaPositive, icon, color = '#00f5ff', subtitle }: MetricCardProps) {
  return (
    <GlassCard hover glow="cyan" className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5" style={{ background: color, filter: 'blur(20px)', transform: 'translate(30%, -30%)' }} />
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium uppercase tracking-widest" style={{ color: '#64748b' }}>{label}</span>
        {icon && <span style={{ color }}>{icon}</span>}
      </div>
      <div className="text-3xl font-bold mb-1" style={{ color }}>{value}</div>
      {subtitle && <div className="text-xs text-slate-500 mb-1">{subtitle}</div>}
      {delta && (
        <div className={`text-xs font-medium ${deltaPositive ? 'text-green-400' : 'text-red-400'}`}>
          {deltaPositive ? '↑' : '↓'} {delta}
        </div>
      )}
    </GlassCard>
  )
}

interface MaturityBadgeProps {
  level: 'Initial' | 'Developing' | 'Defined' | 'Managed' | 'Optimized' | 'Adaptive'
}

const maturityColors: Record<string, string> = {
  Initial: '#ef4444',
  Developing: '#f97316',
  Defined: '#f59e0b',
  Managed: '#3b82f6',
  Optimized: '#00f5ff',
  Adaptive: '#00ff88',
}

export function MaturityBadge({ level }: MaturityBadgeProps) {
  const color = maturityColors[level]
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border"
      style={{ color, borderColor: `${color}40`, background: `${color}15` }}>
      <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: color }} />
      {level}
    </span>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  badge?: string
  icon?: ReactNode
}

export function SectionHeader({ title, subtitle, badge, icon }: SectionHeaderProps) {
  return (
    <div className="mb-8">
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3"
          style={{ background: 'rgba(0,245,255,0.1)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full status-live" style={{ background: '#00f5ff' }} />
          {badge}
        </div>
      )}
      <div className="flex items-center gap-3 mb-2">
        {icon && <span style={{ color: '#00f5ff' }}>{icon}</span>}
        <h1 className="text-3xl font-bold gradient-text">{title}</h1>
      </div>
      {subtitle && <p className="text-slate-400 text-sm max-w-2xl">{subtitle}</p>}
    </div>
  )
}

interface ProgressBarProps {
  value: number
  max?: number
  color?: string
  label?: string
  showValue?: boolean
}

export function ProgressBar({ value, max = 100, color = '#00f5ff', label, showValue = true }: ProgressBarProps) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between text-xs mb-1">
          {label && <span className="text-slate-400">{label}</span>}
          {showValue && <span style={{ color }}>{pct}%</span>}
        </div>
      )}
      <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
        />
      </div>
    </div>
  )
}

export function Divider() {
  return <div className="h-px my-6" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.2), transparent)' }} />
}
