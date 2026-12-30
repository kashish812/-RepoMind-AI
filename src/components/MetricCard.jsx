import { ArrowUpRight } from 'lucide-react'

function MetricCard({ label, icon: Icon, note }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className="metric-icon"><Icon size={17} strokeWidth={1.8} /></span>
        <span className="metric-context"><ArrowUpRight size={14} /></span>
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value" aria-label={`${label}: not available`}>—</div>
      <div className="metric-note"><span className="metric-note-dot" />{note}</div>
      <div className="metric-progress"><span /></div>
    </article>
  )
}

export default MetricCard
