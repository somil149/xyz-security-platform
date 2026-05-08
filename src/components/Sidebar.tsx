import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Shield, Brain, Cloud, GitBranch, Activity,
  Fingerprint, Map, AlertTriangle, FlaskConical, MessageSquare,
  FileText, ChevronRight, Zap, Menu, X
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { path: '/', label: 'Executive Dashboard', icon: LayoutDashboard, group: 'Overview' },
  { path: '/zero-trust', label: 'Zero Trust', icon: Shield, group: 'Domains' },
  { path: '/ai-governance', label: 'AI/GenAI Governance', icon: Brain, group: 'Domains' },
  { path: '/cloud-security', label: 'Cloud Security', icon: Cloud, group: 'Domains' },
  { path: '/devsecops', label: 'DevSecOps', icon: GitBranch, group: 'Domains' },
  { path: '/security-ops', label: 'Security Operations', icon: Activity, group: 'Domains' },
  { path: '/identity', label: 'Identity-First', icon: Fingerprint, group: 'Domains' },
  { path: '/roadmap', label: 'Strategic Roadmap', icon: Map, group: 'Strategy' },
  { path: '/risk-governance', label: 'Risk Governance', icon: AlertTriangle, group: 'Strategy' },
  { path: '/scenarios', label: 'Scenario Simulations', icon: FlaskConical, group: 'Strategy' },
  { path: '/interview-prep', label: 'Strategic Scenario Library', icon: MessageSquare, group: 'Prep' },
  { path: '/adrs', label: 'Architecture Decisions', icon: FileText, group: 'Prep' },
]

const groups = ['Overview', 'Domains', 'Strategy', 'Prep']

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setCollapsed(true)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed left-0 top-0 h-screen z-30 flex flex-col overflow-hidden"
        style={{ background: 'rgba(10,22,40,0.95)', borderRight: '1px solid rgba(0,245,255,0.1)', backdropFilter: 'blur(20px)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'rgba(0,245,255,0.1)' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #00f5ff, #0066ff)', boxShadow: '0 0 15px rgba(0,245,255,0.4)' }}>
            <Zap size={16} className="text-black" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <div className="text-xs font-bold gradient-text leading-tight">XYZ CORP</div>
                <div className="text-xs text-slate-500 leading-tight">Cyber Command</div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto text-slate-500 hover:text-cyan-400 transition-colors flex-shrink-0"
          >
            {collapsed ? <Menu size={16} /> : <X size={16} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {groups.map(group => {
            const items = navItems.filter(i => i.group === group)
            return (
              <div key={group} className="mb-4">
                <AnimatePresence>
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="px-2 mb-1 text-xs font-semibold uppercase tracking-widest text-slate-600"
                    >
                      {group}
                    </motion.div>
                  )}
                </AnimatePresence>
                {items.map(item => {
                  const active = location.pathname === item.path
                  return (
                    <NavLink key={item.path} to={item.path}>
                      <motion.div
                        whileHover={{ x: 2 }}
                        className="flex items-center gap-3 px-2 py-2 rounded-lg mb-0.5 transition-all duration-200 group relative"
                        style={{
                          background: active ? 'rgba(0,245,255,0.1)' : 'transparent',
                          color: active ? '#00f5ff' : '#64748b',
                          border: active ? '1px solid rgba(0,245,255,0.2)' : '1px solid transparent',
                        }}
                      >
                        {active && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full"
                            style={{ background: '#00f5ff', boxShadow: '0 0 8px #00f5ff' }}
                          />
                        )}
                        <item.icon size={16} className="flex-shrink-0" />
                        <AnimatePresence>
                          {!collapsed && (
                            <motion.span
                              initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                              className="text-xs font-medium truncate"
                            >
                              {item.label}
                            </motion.span>
                          )}
                        </AnimatePresence>
                        {!collapsed && active && <ChevronRight size={12} className="ml-auto" />}
                      </motion.div>
                    </NavLink>
                  )
                })}
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t" style={{ borderColor: 'rgba(0,245,255,0.1)' }}>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full status-live" style={{ background: '#00ff88' }} />
                  <span className="text-xs text-slate-500">All Systems Operational</span>
                </div>
                <div className="text-xs text-slate-600 mt-1">v2.0.0 · Enterprise Edition</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>
    </>
  )
}
