import { useEffect, useState } from 'react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell,
} from 'recharts';
import { dashboardApi } from '../services/api.js';
import { PageHeader, MetricCard, ProgressBar, AISuggestion, Spinner } from '../components/UI.jsx';

const MOCK_DASHBOARD = {
  resumeScore: 78,
  resumeSkills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Docker', 'PostgreSQL'],
  missingSkills: ['GraphQL', 'Kubernetes', 'AWS', 'Redis', 'System Design'],
  jobStats: { Applied: 5, Interview: 4, Rejected: 2, Offer: 1 },
  totalApplications: 12,
  weeklyData: [
    { week: 'W1', applications: 1, interviews: 0 },
    { week: 'W2', applications: 2, interviews: 0 },
    { week: 'W3', applications: 2, interviews: 1 },
    { week: 'W4', applications: 3, interviews: 1 },
    { week: 'W5', applications: 2, interviews: 1 },
    { week: 'W6', applications: 2, interviews: 1 },
  ],
  suggestions: [
    { type: 'skill', title: 'Prioritize System Design', body: 'Dedicate 2 hours/day for 4 weeks to DDIA. Practice on system-design-primer.' },
    { type: 'resume', title: 'Quantify your impact', body: 'Add measurable outcomes to at least 5 bullet points using the Action + Metric + Result formula.' },
    { type: 'interview', title: 'Interview rate is strong at 33%', body: 'Focus on converting interviews to offers. Prepare STAR stories and research engineering blogs.' },
  ],
  interviewReadinessScore: 70,
};

const RADAR_DATA = [
  { skill: 'React', you: 90, target: 85 },
  { skill: 'Node.js', you: 80, target: 85 },
  { skill: 'TypeScript', you: 85, target: 80 },
  { skill: 'System Design', you: 45, target: 80 },
  { skill: 'AWS', you: 30, target: 75 },
  { skill: 'DevOps', you: 65, target: 70 },
];

const PIE_COLORS = ['#6c63ff', '#00d4aa', '#ff6b6b', '#ffa94d'];

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .get()
      .then((res) => setData(res.data.data))
      .catch(() => setData(MOCK_DASHBOARD))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const d = data || MOCK_DASHBOARD;
  const pieData = Object.entries(d.jobStats).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Your career intelligence overview" />

      <div className="p-7">
        {/* Metric Row */}
        <div className="grid grid-cols-4 gap-3.5 mb-6">
          <MetricCard label="ATS Score" value={`${d.resumeScore}%`} change="+12% this week" color="text-accent" />
          <MetricCard label="Applications" value={d.totalApplications} change={`${d.jobStats.Applied} pending`} />
          <MetricCard label="Interviews" value={d.jobStats.Interview} change={`${Math.round((d.jobStats.Interview / d.totalApplications) * 100)}% rate`} color="text-accent2" />
          <MetricCard label="Offers" value={d.jobStats.Offer} change="Keep going!" changeType="up" color="text-accent4" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-2 gap-5 mb-5">
          {/* Line Chart */}
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4 flex justify-between">
              Application Pipeline
              <span className="text-text3">Last 6 weeks</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={d.weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2f4a" />
                <XAxis dataKey="week" tick={{ fill: '#8b90a8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#8b90a8', fontSize: 11 }} allowDecimals={false} />
                <Tooltip contentStyle={{ background: '#1c2030', border: '1px solid #2a2f4a', borderRadius: 8 }} labelStyle={{ color: '#e8eaf0' }} />
                <Line type="monotone" dataKey="applications" stroke="#6c63ff" strokeWidth={2} dot={{ r: 3 }} name="Applications" />
                <Line type="monotone" dataKey="interviews" stroke="#00d4aa" strokeWidth={2} dot={{ r: 3 }} name="Interviews" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4">Application Status</div>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1c2030', border: '1px solid #2a2f4a', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-3">
                {pieData.map((item, i) => (
                  <ProgressBar
                    key={item.name}
                    value={(item.value / d.totalApplications) * 100}
                    color={['bg-accent', 'bg-accent2', 'bg-accent3', 'bg-accent4'][i]}
                    label={item.name}
                    secondLabel={item.value}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-2 gap-5 mb-5">
          {/* Radar */}
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4 flex justify-between">
              Skills Radar
              <span className="text-text3">vs Target Role</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="#2a2f4a" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#8b90a8', fontSize: 11 }} />
                <Radar name="You" dataKey="you" stroke="#6c63ff" fill="#6c63ff" fillOpacity={0.2} />
                <Radar name="Target" dataKey="target" stroke="#00d4aa" fill="#00d4aa" fillOpacity={0.1} />
                <Tooltip contentStyle={{ background: '#1c2030', border: '1px solid #2a2f4a', borderRadius: 8 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Missing Skills */}
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4">Top Missing Skills</div>
            {(d.missingSkills || []).slice(0, 5).map((skill, i) => {
              const urgency = i < 2 ? 'text-accent3' : i < 4 ? 'text-accent4' : 'text-accent';
              const value = [85, 65, 55, 40, 25][i] || 30;
              const barColor = i < 2 ? 'bg-accent3' : i < 4 ? 'bg-accent4' : 'bg-accent';
              return (
                <ProgressBar key={skill} label={skill} secondLabel={
                  <span className={urgency}>{['High', 'High', 'Medium', 'Medium', 'Low'][i]}</span>
                } value={value} color={barColor} />
              );
            })}
          </div>
        </div>

        {/* AI Suggestions */}
        {d.suggestions?.length > 0 && (
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-4 flex items-center gap-2">
              AI Suggestions
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-accent/15 border border-accent/30 text-purple-300">
                Powered by AI
              </span>
            </div>
            {d.suggestions.map((s, i) => (
              <AISuggestion key={i} title={s.title} body={s.body} type={s.type} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
