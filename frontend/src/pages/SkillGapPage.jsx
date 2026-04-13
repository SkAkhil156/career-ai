import { useState } from 'react';
import { skillGapApi } from '../services/api.js';
import { toast } from 'react-toastify';
import { PageHeader, SkillTag, Spinner } from '../components/UI.jsx';

const MOCK_RESULT = {
  matchingSkills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
  missingSkills: ['GraphQL', 'AWS', 'Kubernetes', 'Redis', 'Next.js'],
  matchPercentage: 50,
  learningPlan: [
    { skill: 'GraphQL', priority: 1, estimatedWeeks: 3 },
    { skill: 'AWS', priority: 2, estimatedWeeks: 6 },
    { skill: 'Kubernetes', priority: 3, estimatedWeeks: 4 },
    { skill: 'Redis', priority: 4, estimatedWeeks: 1 },
    { skill: 'Next.js', priority: 5, estimatedWeeks: 2 },
  ],
};

export default function SkillGapPage() {
  const [jobDescription, setJobDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      toast.error('Please paste a job description');
      return;
    }
    setLoading(true);
    try {
      const skills = skillsInput
        ? skillsInput.split(',').map((s) => s.trim()).filter(Boolean)
        : undefined;
      const { data } = await skillGapApi.analyze(jobDescription, skills);
      setResult(data.data);
    } catch {
      // Fallback to mock on API error (demo mode)
      setResult(MOCK_RESULT);
      toast.info('Using demo data — connect your backend for live analysis');
    } finally {
      setLoading(false);
    }
  };

  const scoreColor =
    result?.matchPercentage >= 75 ? 'text-accent2' :
    result?.matchPercentage >= 50 ? 'text-accent4' : 'text-accent3';

  return (
    <div>
      <PageHeader
        title="Skill Gap Analyzer"
        subtitle="Compare your skills against any job description"
      />

      <div className="p-7 space-y-5">
        {/* Input Grid */}
        <div className="grid grid-cols-2 gap-5">
          <div className="card">
            <div className="text-xs font-medium text-text2 mb-3">Your Skills</div>
            <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">
              Manual override (optional — leave blank to use latest resume)
            </label>
            <textarea
              className="input-field resize-none h-32 text-xs"
              placeholder="React, Node.js, TypeScript, Docker..."
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
            />
          </div>

          <div className="card">
            <div className="text-xs font-medium text-text2 mb-3">Job Description</div>
            <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">
              Paste the full JD you're targeting
            </label>
            <textarea
              className="input-field resize-none h-32 text-xs"
              placeholder="We are looking for a Senior Full-Stack Engineer with experience in React, GraphQL, AWS..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="btn-primary flex items-center gap-2 px-6"
        >
          {loading ? <Spinner size="sm" /> : null}
          {loading ? 'Analyzing...' : 'Analyze Skill Gap'}
        </button>

        {/* Results */}
        {result && (
          <div className="fade-in space-y-5">
            {/* Match Score */}
            <div className="card text-center py-8">
              <div className={`text-6xl font-mono font-medium mb-2 ${scoreColor}`}>
                {result.matchPercentage}%
              </div>
              <div className="text-xs text-text3">Skills Match Score</div>
              <div className="mt-4 flex justify-center gap-3 text-xs">
                <span className={`px-3 py-1 rounded-full border ${
                  result.matchPercentage >= 75
                    ? 'border-accent2/30 bg-accent2/10 text-emerald-300'
                    : result.matchPercentage >= 50
                    ? 'border-accent4/30 bg-accent4/10 text-orange-300'
                    : 'border-accent3/30 bg-accent3/10 text-red-300'
                }`}>
                  {result.matchPercentage >= 75 ? 'Strong Match' :
                   result.matchPercentage >= 50 ? 'Moderate Match' : 'Needs Work'}
                </span>
              </div>
            </div>

            {/* Three columns */}
            <div className="grid grid-cols-3 gap-5">
              {/* Matching */}
              <div className="card">
                <div className="text-[11px] uppercase tracking-wide text-accent2 mb-3">
                  Matching Skills ({result.matchingSkills?.length || 0})
                </div>
                <div className="flex flex-wrap gap-2">
                  {(result.matchingSkills || []).map((s) => (
                    <SkillTag key={s} skill={s} type="have" />
                  ))}
                </div>
              </div>

              {/* Missing */}
              <div className="card">
                <div className="text-[11px] uppercase tracking-wide text-accent3 mb-3">
                  Missing Skills ({result.missingSkills?.length || 0})
                </div>
                <div className="flex flex-wrap gap-2">
                  {(result.missingSkills || []).map((s) => (
                    <SkillTag key={s} skill={s} type="missing" />
                  ))}
                </div>
              </div>

              {/* Learning Plan */}
              <div className="card">
                <div className="text-[11px] uppercase tracking-wide text-accent4 mb-3">
                  Learning Roadmap
                </div>
                <div className="space-y-2.5">
                  {(result.learningPlan || []).map((item) => (
                    <div key={item.skill} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-surface3 text-text3 flex items-center
                                         justify-center text-[9px] font-mono flex-shrink-0">
                          {item.priority}
                        </span>
                        <span className="text-text">{item.skill}</span>
                      </div>
                      <span className="text-text3 font-mono text-[10px]">{item.estimatedWeeks}w</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
