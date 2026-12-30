import { useState } from 'react'
import {
  ArrowUpRight,
  GitFork,
  GitPullRequest,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import MetricCard from './components/MetricCard.jsx'
import ChartPlaceholder from './components/ChartPlaceholder.jsx'
import './App.css'

const metrics = [
  { label: 'Total repositories', icon: GitFork, note: 'Public repositories' },
  { label: 'Followers', icon: Users, note: 'People following' },
  { label: 'Following', icon: GitPullRequest, note: 'People followed' },
  { label: 'Total stars', icon: Star, note: 'Stars across repositories' },
]

function App() {
  const [username, setUsername] = useState('')
  const [notice, setNotice] = useState('')
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  function handleAnalyze(event) {
    event.preventDefault()
    if (!username.trim()) {
      setNotice('Enter a GitHub username to get started.')
      return
    }

    setNotice('GitHub API integration is not connected yet. No data was requested.')
  }

  return (
    <div className="app-shell">
      {isSidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <Sidebar
        activeSection={activeSection}
        isOpen={isSidebarOpen}
        onNavigate={setActiveSection}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-shell">
        <header className="topbar">
          <button
            className="icon-button menu-button"
            aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsSidebarOpen((isOpen) => !isOpen)}
          >
            {isSidebarOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <a className="topbar-brand" href="#dashboard" aria-label="DevScope dashboard">
            <span className="brand-mark"><GitFork size={17} /></span>
            <span>DevScope</span>
          </a>
          <div className="topbar-spacer" />
          <div className="workspace-label">
            <span className="workspace-avatar">D</span>
            <span className="workspace-name">Developer workspace</span>
            <span className="online-dot" />
          </div>
        </header>

        <main className="page-content">
          <section className="page-heading" id="dashboard">
            <div>
              <div className="eyebrow"><span /> OVERVIEW <span className="eyebrow-divider">/</span> DASHBOARD</div>
              <h1>Your GitHub, <span>decoded.</span></h1>
              <p className="page-subtitle">A clearer view of your open-source footprint.</p>
            </div>
            <div className="date-chip"><span className="date-dot" /> Live workspace</div>
          </section>

          <section className="search-panel" id="profile-analysis" aria-labelledby="search-heading">
            <div className="search-copy">
              <span className="search-icon-wrap"><Sparkles size={18} /></span>
              <div>
                <h2 id="search-heading">Analyze a GitHub profile</h2>
                <p>Start with a username to see repositories, activity, and more.</p>
              </div>
            </div>
            <form className="search-form" onSubmit={handleAnalyze}>
              <label className="sr-only" htmlFor="github-username">GitHub username</label>
              <span className="input-prefix">@</span>
              <input
                id="github-username"
                type="text"
                autoComplete="off"
                placeholder="Enter a GitHub username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value)
                  setNotice('')
                }}
              />
              <button className="analyze-button" type="submit">
                Analyze profile <ArrowUpRight size={16} />
              </button>
            </form>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </section>

          <section className="metrics-grid" aria-label="Profile statistics">
            {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
          </section>

          <section className="analytics-section" id="repository-insights">
            <div className="section-heading">
              <div>
                <div className="section-kicker">YOUR ACTIVITY</div>
                <h2>Repository insights</h2>
              </div>
              <span className="period-chip">Profile data required</span>
            </div>
            <div className="charts-grid">
              <ChartPlaceholder
                title="Repository activity"
                subtitle="A snapshot of your repository landscape"
                chartType="area"
                icon={GitFork}
                message="Repository analytics will appear here"
              />
              <ChartPlaceholder
                title="Languages"
                subtitle="How your code is written"
                chartType="pie"
                icon={GitPullRequest}
                message="Language breakdown will appear here"
              />
            </div>
          </section>

          <section className="ai-section" id="ai-insights">
            <div className="ai-orb"><Sparkles size={21} /></div>
            <div className="ai-content">
              <div className="ai-title-row">
                <div>
                  <div className="section-kicker ai-kicker">INTELLIGENCE, WHEN YOU’RE READY</div>
                  <h2>AI insights</h2>
                </div>
                <span className="coming-soon"><span /> Awaiting profile</span>
              </div>
              <p className="ai-description">
                Get thoughtful summaries of your projects, strengths, and growth opportunities.
                Insights will be generated after a profile is analyzed and AI is connected.
              </p>
              <div className="ai-placeholder">
                <ShieldCheck size={17} />
                <span>No AI analysis has been run.</span>
              </div>
            </div>
          </section>

          <section className="settings-note" id="settings">
            <span className="settings-icon"><ShieldCheck size={16} /></span>
            <div>
              <strong>Privacy by design</strong>
              <span>Profile data and AI integrations are not connected in this frontend preview.</span>
            </div>
          </section>

          <footer className="page-footer">
            <span>DevScope <span className="footer-separator">·</span> GitHub profile analytics</span>
            <span>Built for your next big idea <span className="footer-sparkle">✦</span></span>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
