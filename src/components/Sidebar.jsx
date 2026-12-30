import {
  Activity,
  Bot,
  ChevronLeft,
  Code2,
  LayoutDashboard,
  Settings2,
  Sparkles,
} from 'lucide-react'

const navigation = [
  { label: 'Dashboard', id: 'dashboard', icon: LayoutDashboard },
  { label: 'Profile Analysis', id: 'profile-analysis', icon: Activity },
  { label: 'Repository Insights', id: 'repository-insights', icon: Code2 },
  { label: 'AI Insights', id: 'ai-insights', icon: Bot },
  { label: 'Settings', id: 'settings', icon: Settings2 },
]

function Sidebar({ activeSection, isOpen, onNavigate, onClose }) {
  function navigateTo(id) {
    onNavigate(id)
    onClose()
  }

  return (
    <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <span className="brand-mark"><Code2 size={18} /></span>
        <span className="brand-name">DevScope</span>
        <button className="sidebar-collapse icon-button" aria-label="Close navigation" onClick={onClose}>
          <ChevronLeft size={18} />
        </button>
      </div>

      <div className="workspace-card">
        <span className="workspace-card-icon"><Sparkles size={16} /></span>
        <div>
          <span className="workspace-card-label">WORKSPACE</span>
          <strong>Developer analytics</strong>
        </div>
        <span className="workspace-card-menu">•••</span>
      </div>

      <div className="nav-label">MENU</div>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map(({ label, id, icon: Icon }) => (
          <a
            key={id}
            className={`nav-link${activeSection === id ? ' nav-link-active' : ''}`}
            href={`#${id}`}
            onClick={() => navigateTo(id)}
          >
            <Icon size={17} strokeWidth={1.8} />
            <span>{label}</span>
            {id === 'ai-insights' && <span className="nav-new">NEW</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help-icon"><Sparkles size={16} /></div>
        <strong>Make your work visible.</strong>
        <p>Understand the story behind your code.</p>
      </div>

      <div className="sidebar-profile">
        <div className="profile-avatar">D</div>
        <div className="profile-copy">
          <strong>Developer</strong>
          <span>Personal workspace</span>
        </div>
        <span className="profile-menu">•••</span>
      </div>
    </aside>
  )
}

export default Sidebar
