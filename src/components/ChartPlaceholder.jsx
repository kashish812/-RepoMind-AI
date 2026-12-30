import {
  Area,
  AreaChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function ChartPlaceholder({ title, subtitle, chartType, icon: Icon, message }) {
  return (
    <article className="chart-card">
      <div className="chart-heading">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span className="chart-menu" aria-hidden="true">•••</span>
      </div>
      <div className={`chart-visual chart-${chartType}`}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={[]} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9b7bff" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#9b7bff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#24263a" strokeDasharray="3 5" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71738a', fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71738a', fontSize: 10 }} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#9b7bff" strokeWidth={2} fill="url(#activityFill)" />
            </AreaChart>
          ) : (
            <PieChart>
              <Tooltip />
              <Pie data={[]} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="82%" />
            </PieChart>
          )}
        </ResponsiveContainer>
        <div className="chart-empty-state">
          <span className="chart-empty-icon"><Icon size={17} /></span>
          <strong>{message}</strong>
          <span>Analyze a profile to populate this chart.</span>
        </div>
      </div>
      <div className="chart-footer">
        <span className="chart-footer-dot" /> Waiting for profile data
      </div>
    </article>
  )
}

export default ChartPlaceholder
