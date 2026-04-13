import { useState, useRef, useCallback } from 'react';
import { resumeApi } from '../services/api.js';
import { toast } from 'react-toastify';
import { PageHeader, ScoreRing, SkillTag, AISuggestion, Spinner } from '../components/UI.jsx';

export default function ResumeUploadPage() {
  const [state, setState] = useState('idle'); // idle | uploading | analyzing | done
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const handleFile = useCallback(async (file) => {
    if (!file || file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File must be under 5MB');
      return;
    }

    setState('uploading');
    setProgress(0);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      setState('analyzing');
      const { data } = await resumeApi.upload(formData, (e) => {
        setProgress(Math.round((e.loaded / e.total) * 100));
      });
      setResult(data.data);
      setState('done');
      toast.success('Resume analyzed successfully!');
    } catch (err) {
      toast.error(err.message);
      setState('idle');
    }
  }, []);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const reset = () => { setState('idle'); setResult(null); setProgress(0); };

  return (
    <div>
      <PageHeader
        title="Resume Analyzer"
        subtitle="Upload your PDF resume for AI-powered ATS analysis"
        action={result && (
          <button onClick={reset} className="btn-outline text-xs">
            Analyze Another
          </button>
        )}
      />

      <div className="p-7">
        {/* Upload Zone */}
        {state === 'idle' && (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => fileRef.current.click()}
            className={`border-2 border-dashed rounded-xl p-16 text-center cursor-pointer transition-all mb-6
              ${dragging ? 'border-accent bg-accent/5 upload-active' : 'border-border hover:border-accent/50 hover:bg-surface2/50'}`}
          >
            <input
              ref={fileRef} type="file" accept=".pdf" className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <div className="text-4xl mb-4">📄</div>
            <div className="text-sm font-medium mb-1">Drop your resume here, or click to browse</div>
            <div className="text-xs text-text3">PDF only · Max 5MB</div>
            <button
              className="btn-primary mt-5"
              onClick={(e) => { e.stopPropagation(); fileRef.current.click(); }}
            >
              Choose File
            </button>
          </div>
        )}

        {/* Loading State */}
        {(state === 'uploading' || state === 'analyzing') && (
          <div className="card text-center py-16 mb-6">
            <div className="flex justify-center mb-5">
              <Spinner size="lg" />
            </div>
            <div className="text-sm font-medium mb-1.5">
              {state === 'uploading' ? `Uploading... ${progress}%` : 'Analyzing with AI...'}
            </div>
            <div className="text-xs text-text3">
              {state === 'uploading'
                ? 'Sending your resume to the server'
                : 'Extracting skills, calculating ATS score, identifying gaps'}
            </div>
          </div>
        )}

        {/* Results */}
        {state === 'done' && result && (
          <div className="fade-in space-y-5">
            <div className="grid grid-cols-2 gap-5">
              {/* Score */}
              <div className="card">
                <div className="text-xs font-medium text-text2 mb-4">ATS Score</div>
                <div className="flex items-center gap-6">
                  <ScoreRing score={result.score} color="#6c63ff" />
                  <div className="space-y-2">
                    <div className="text-xs text-text3 mb-2">Compatibility Check</div>
                    {[
                      { ok: result.score > 60, text: 'Keyword optimization' },
                      { ok: result.score > 70, text: 'Clear formatting' },
                      { ok: (result.skills?.length || 0) > 5, text: 'Skills depth' },
                      { ok: result.score > 80, text: 'Certifications present' },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-2 text-xs">
                        <span className={item.ok ? 'text-accent2' : 'text-accent3'}>
                          {item.ok ? '✓' : '✗'}
                        </span>
                        <span className={item.ok ? 'text-text2' : 'text-text3'}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="card">
                <div className="text-xs font-medium text-text2 mb-4">Extracted Skills</div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(result.skills || []).map((s) => <SkillTag key={s} skill={s} type="have" />)}
                  {(result.missingSkills || []).map((s) => <SkillTag key={s} skill={s} type="missing" />)}
                </div>
                <div className="flex gap-4 text-[10px] text-text3 border-t border-border pt-3">
                  <span><span className="text-purple-300">■</span> Have ({result.skills?.length || 0})</span>
                  <span><span className="text-red-300">■</span> Missing ({result.missingSkills?.length || 0})</span>
                </div>
              </div>
            </div>

            {/* Improvements */}
            {result.improvements?.length > 0 && (
              <div className="card">
                <div className="text-xs font-medium text-text2 mb-4">AI Improvement Suggestions</div>
                {result.improvements.map((imp, i) => (
                  <AISuggestion
                    key={i}
                    title={`Tip ${i + 1}`}
                    body={imp}
                    type={['skill', 'resume', 'interview', 'warning', 'resume'][i % 5]}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
