import { HashRouter, Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { ExecutiveDashboard } from './pages/ExecutiveDashboard'
import { ZeroTrust } from './pages/ZeroTrust'
import { AIGovernance } from './pages/AIGovernance'
import { CloudSecurity } from './pages/CloudSecurity'
import { DevSecOps } from './pages/DevSecOps'
import { SecurityOps } from './pages/SecurityOps'
import { Identity } from './pages/Identity'
import { Roadmap } from './pages/Roadmap'
import { RiskGovernance } from './pages/RiskGovernance'
import { Scenarios } from './pages/Scenarios'
import { InterviewPrep } from './pages/InterviewPrep'
import { ADRs } from './pages/ADRs'

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen cyber-grid scanline">
      <Sidebar />
      <TopBar />
      <main className="transition-all duration-300" style={{ marginLeft: 240, paddingTop: 64 }}>
        <div className="p-6 max-w-screen-2xl">
          {children}
        </div>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout><ExecutiveDashboard /></Layout>} />
        <Route path="/zero-trust" element={<Layout><ZeroTrust /></Layout>} />
        <Route path="/ai-governance" element={<Layout><AIGovernance /></Layout>} />
        <Route path="/cloud-security" element={<Layout><CloudSecurity /></Layout>} />
        <Route path="/devsecops" element={<Layout><DevSecOps /></Layout>} />
        <Route path="/security-ops" element={<Layout><SecurityOps /></Layout>} />
        <Route path="/identity" element={<Layout><Identity /></Layout>} />
        <Route path="/roadmap" element={<Layout><Roadmap /></Layout>} />
        <Route path="/risk-governance" element={<Layout><RiskGovernance /></Layout>} />
        <Route path="/scenarios" element={<Layout><Scenarios /></Layout>} />
        <Route path="/interview-prep" element={<Layout><InterviewPrep /></Layout>} />
        <Route path="/adrs" element={<Layout><ADRs /></Layout>} />
      </Routes>
    </HashRouter>
  )
}
