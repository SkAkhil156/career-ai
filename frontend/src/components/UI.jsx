// ── Spinner ───────────────────────────────────────────────────
export const Spinner = ({ size = 'md', color = 'accent' }) => {
  const sizes = { sm: 'w-4 h-4 border', md: 'w-7 h-7 border-2', lg: 'w-10 h-10 border-2' };
  return (
    <div className={`${sizes[size]} border-border border-t-${color} rounded-full spinner`} />
  );
};

// ── Page Header ───────────────────────────────────────────────
export const PageHeader = ({ title, subtitle, action }) => (
  <div className="px-7 py-5 border-b border-border bg-surface sticky top-0 z-10 flex items-center justify-between">
    <div>
      <h1 className="text-base font-medium">{title}</h1>
      {subtitle && <p className="text-xs text-text3 mt-0.5">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

// ── Metric Card ───────────────────────────────────────────────
export const MetricCard = ({ label, value, change, changeType = 'up', color }) => (
  <div className="metric-card">
    <div className="text-[11px] text-text3 uppercase tracking-wide mb-2">{label}</div>
    <div className={`text-3xl font-medium font-mono ${color || 'text-text'}`}>{value}</div>
    {change && (
      <div className={`text-[11px] mt-1 ${changeType === 'up' ? 'text-accent2' : 'text-accent3'}`}>
        {change}
      </div>
    )}
  </div>
);

// ── Progress Bar ──────────────────────────────────────────────
export const ProgressBar = ({ value, color = 'bg-accent', label, secondLabel }) => (
  <div className="mb-3.5">
    {(label || secondLabel) && (
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-text2">{label}</span>
        <span className="text-text3">{secondLabel}</span>
      </div>
    )}
    <div className="progress-bar">
      <div
        className={`h-full rounded-full transition-all duration-700 ${color}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  </div>
);

// ── Skill Tag ─────────────────────────────────────────────────
export const SkillTag = ({ skill, type = 'have' }) => {
  const classes = {
    have: 'skill-tag-have',
    missing: 'skill-tag-missing',
    learning: 'skill-tag-learning',
  };
  return <span className={classes[type] || classes.have}>{skill}</span>;
};

// ── Status Badge ──────────────────────────────────────────────
export const StatusBadge = ({ status }) => {
  const classes = {
    Applied: 'status-badge status-applied',
    Interview: 'status-badge status-interview',
    Rejected: 'status-badge status-rejected',
    Offer: 'status-badge status-offer',
  };
  return <span className={classes[status] || 'status-badge status-applied'}>{status}</span>;
};

// ── AI Suggestion Card ────────────────────────────────────────
export const AISuggestion = ({ title, body, type = 'skill' }) => {
  const dotColors = {
    skill: 'bg-accent',
    resume: 'bg-accent2',
    interview: 'bg-accent4',
    warning: 'bg-accent3',
  };
  return (
    <div className="ai-suggestion">
      <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${dotColors[type] || dotColors.skill}`} />
      <div className="text-sm leading-relaxed text-text2">
        <strong className="text-text">{title} — </strong>{body}
      </div>
    </div>
  );
};

// ── Score Ring ────────────────────────────────────────────────
export const ScoreRing = ({ score, color = '#6c63ff', size = 100 }) => {
  const r = 42;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - score / 100);
  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#1c2030" strokeWidth="10" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke={color} strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-mono font-bold text-xl leading-none" style={{ color }}>{score}</div>
        <div className="text-[9px] text-text3 mt-0.5">/ 100</div>
      </div>
    </div>
  );
};

// ── Empty State ───────────────────────────────────────────────
export const EmptyState = ({ icon, title, body, action }) => (
  <div className="text-center py-16">
    <div className="text-4xl mb-4">{icon}</div>
    <div className="text-sm font-medium mb-1">{title}</div>
    <div className="text-xs text-text3 mb-5">{body}</div>
    {action}
  </div>
);

// ── Modal ─────────────────────────────────────────────────────
export const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-surface border border-border rounded-2xl p-7 w-[480px] max-w-[95vw] fade-in">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-medium">{title}</h2>
          <button onClick={onClose} className="text-text3 hover:text-text transition-colors text-lg leading-none">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};
