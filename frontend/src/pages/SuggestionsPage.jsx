import { useState, useEffect } from 'react';
import { dashboardApi } from '../services/api.js';
import { PageHeader, ScoreRing, ProgressBar, AISuggestion, Spinner } from '../components/UI.jsx';

const MOCK = {
  interviewReadinessScore: 70,
  suggestions: [
    {
      type: 'skill',
      title: 'Prioritize System Design',
      body: 'Dedicate 2h/day for 4 weeks to "Designing Data-Intensive Applications". Practice on system-design-primer on GitHub.',
      priority: 'high',
    },
    {
      type: 'skill',
      title: 'Build a public GraphQL + Redis project',
      body: 'Recruiters at top companies heavily weigh GitHub activity. One side project fills two skill gaps and creates a portfolio piece simultaneously.',
      priority: 'high',
    },
    {
      type: 'interview',
      title: 'Your interview rate (33%) is strong',
      body: 'Focus on converting interviews to offers. Prepare STAR stories and research engineering blogs at your target companies.',
      priority: 'medium',
    },
    {
      type: 'resume',
      title: 'Strengthen resume action verbs',
      body: 'Add "Led", "Architected", "Scaled" to your bullet points. Include "cross-functional" at least once — it appears in 91% of senior SWE JDs.',
      priority: 'medium',
    },
    {
      type: 'resume',
      title: 'Add measurable impact to 5 bullets',
      body: 'Replace "worked on APIs" with "built 12 REST APIs serving 50K+ daily requests, reducing latency by 40%". Metrics convert eyeballs to interviews.',
      priority: 'medium',
    },
  ],
  resumeScore: 78,
};

const READINESS_BREAKDOWN = [
  { label: 'Technical Skills', value: 80, color: 'bg-accent2' },
  { label: 'System Design', value: 55, color: 'bg-accent4' },
  { label: 'Behavioral / STAR', value: 75, color: 'bg-accent' },
  { label: 'Domain Knowledge', value: 70, color: 'bg-accent2' },
];

const LEARNING_GOALS = [
  { label: 'GraphQL Fundamentals', value: 100, done: true },
  { label: 'AWS Cloud Practitioner', value: 60, done: false },
  { label: 'Kubernetes Basics', value: 25, done: false },
  { label: 'Mock Interviews (3/5)', value: 60, done: false },
  { label: 'System Design Cases (4/10)', value: 40, done: false },
];

export default function SuggestionsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .get()
      .then((res) => setData(res.data.data))
      .catch(() => setData(MOCK))
      .finally(() => setLoading(false));
  }, []);

  const d = data || MOCK;

  const scoreColor =
    d.interviewReadinessScore >= 80 ? '#00d4aa' :
    d.interviewReadinessScore >= 60 ? '#ffa94d' : '#ff6b6b';

  const priorityBadge = (p) => {
    if (p === 'high') return <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent3/10 text-red-300 border border-accent3/20">High</span>;
    if (p === 'medium') return <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent4/10 text-orange-300 border border-accent4/20">Medium</span>;
    return <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-purple-300 border border-accent/20">Low</span>;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="AI Suggestions"
        subtitle="Personalized career coaching powered by AI"
        action={
          <span className="px-3 py-1 rounded-full text-[10px] bg-accent/15 border border-accent/30 text-purple-300">
            Powered by Claude
          </span>
        }
      />

      <div className="p-7 space-y-5">
        {/* Score Row */}
        <div className="grid grid-cols-2 gap-5">
          {/* Interview Readiness */}
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4">Interview Readiness</div>
            <div className="flex items-center gap-6">
              <ScoreRing score={d.interviewReadinessScore} color={scoreColor} size={110} />
              <div className="flex-1 space-y-1">
                {READINESS_BREAKDOWN.map((item) => (
                  <ProgressBar
                    key={item.label}
                    label={item.label}
                    secondLabel={`${item.value}%`}
                    value={item.value}
                    color={item.color}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Goals */}
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4 flex justify-between">
              Weekly Learning Goals
              <span className="text-text3 font-normal">
                {LEARNING_GOALS.filter((g) => g.done).length}/{LEARNING_GOALS.length} complete
              </span>
            </div>
            <div className="space-y-2">
              {LEARNING_GOALS.map((goal) => (
                <div key={goal.label}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-xs">
                      <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0
                        ${goal.done
                          ? 'bg-accent2 border-accent2'
                          : 'border-border'
                        }`}>
                        {goal.done && (
                          <svg viewBox="0 0 10 10" className="w-2 h-2">
                            <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                          </svg>
                        )}
                      </div>
                      <span className={goal.done ? 'text-text3 line-through' : 'text-text2'}>{goal.label}</span>
                    </div>
                    <span className="text-[10px] text-text3 font-mono">{goal.value}%</span>
                  </div>
                  <div className="progress-bar ml-5">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${goal.done ? 'bg-accent2' : 'bg-accent'}`}
                      style={{ width: `${goal.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resume Score Summary */}
        {d.resumeScore > 0 && (
          <div className="card flex items-center gap-6">
            <ScoreRing score={d.resumeScore} color="#6c63ff" size={80} />
            <div>
              <div className="text-sm font-medium mb-1">Resume ATS Score</div>
              <div className="text-xs text-text3">
                {d.resumeScore >= 80
                  ? 'Excellent! Your resume is well-optimized for ATS systems.'
                  : d.resumeScore >= 65
                  ? 'Good score. A few improvements could push you to 80+.'
                  : 'Needs work. Upload a refined resume for a better score.'}
              </div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-xs text-text3 mb-1">Target Score</div>
              <div className="text-2xl font-mono font-medium text-accent2">85+</div>
            </div>
          </div>
        )}

        {/* AI Suggestions Cards */}
        <div className="card">
          <div className="text-xs font-medium text-text2 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              Personalised Career Suggestions
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-accent/15 border border-accent/30 text-purple-300">
                AI
              </span>
            </div>
            <span className="text-text3 font-normal">{d.suggestions?.length || 0} suggestions</span>
          </div>

          <div className="space-y-0">
            {(d.suggestions || []).map((s, i) => (
              <div key={i} className="ai-suggestion items-start">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${
                  s.type === 'skill' ? 'bg-accent' :
                  s.type === 'resume' ? 'bg-accent2' :
                  s.type === 'interview' ? 'bg-accent4' : 'bg-accent3'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-text">{s.title}</span>
                    {s.priority && priorityBadge(s.priority)}
                  </div>
                  <div className="text-xs leading-relaxed text-text2">{s.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources CTA */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: '📚', title: 'Learning Resources', body: 'Curated courses for your skill gaps', color: 'border-accent/30 bg-accent/5' },
            { icon: '🎯', title: 'Mock Interviews', body: 'Practice with AI-generated questions', color: 'border-accent2/30 bg-accent2/5' },
            { icon: '📝', title: 'Resume Templates', body: 'ATS-optimized templates for your role', color: 'border-accent4/30 bg-accent4/5' },
          ].map((card) => (
            <div key={card.title} className={`rounded-xl p-4 border cursor-pointer hover:opacity-90 transition-opacity ${card.color}`}>
              <div className="text-2xl mb-2">{card.icon}</div>
              <div className="text-sm font-medium mb-1">{card.title}</div>
              <div className="text-xs text-text3">{card.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
