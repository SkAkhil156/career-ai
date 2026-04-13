import { useState, useEffect } from 'react';
import { jobsApi } from '../services/api.js';
import { toast } from 'react-toastify';
import {
  PageHeader, StatusBadge, Modal, Spinner, EmptyState,
} from '../components/UI.jsx';

const STATUSES = ['Applied', 'Interview', 'Rejected', 'Offer'];

const EMPTY_FORM = {
  company: '', role: '', status: 'Applied', date: new Date().toISOString().split('T')[0],
  notes: '', jobUrl: '', salary: '',
};

const MOCK_JOBS = [
  { _id: '1', company: 'Stripe', role: 'Senior SWE', status: 'Offer', date: '2025-03-15', notes: 'Great culture fit' },
  { _id: '2', company: 'Notion', role: 'Full-Stack Engineer', status: 'Interview', date: '2025-03-10' },
  { _id: '3', company: 'Linear', role: 'Backend Engineer', status: 'Interview', date: '2025-03-05' },
  { _id: '4', company: 'Figma', role: 'SWE II', status: 'Rejected', date: '2025-02-28' },
  { _id: '5', company: 'Vercel', role: 'Platform Engineer', status: 'Applied', date: '2025-02-20' },
];

export default function JobTrackerPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');

  const fetchJobs = async () => {
    try {
      const { data } = await jobsApi.getAll(filterStatus ? { status: filterStatus } : {});
      setJobs(data.data);
    } catch {
      setJobs(MOCK_JOBS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, [filterStatus]);

  const openAdd = () => { setEditJob(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (job) => {
    setEditJob(job);
    setForm({
      company: job.company, role: job.role, status: job.status,
      date: job.date?.split('T')[0] || '',
      notes: job.notes || '', jobUrl: job.jobUrl || '', salary: job.salary || '',
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.company.trim() || !form.role.trim()) {
      toast.error('Company and role are required');
      return;
    }
    setSaving(true);
    try {
      if (editJob) {
        const { data } = await jobsApi.update(editJob._id, form);
        setJobs((prev) => prev.map((j) => j._id === editJob._id ? data.data : j));
        toast.success('Application updated');
      } else {
        const { data } = await jobsApi.create(form);
        setJobs((prev) => [data.data, ...prev]);
        toast.success('Application added');
      }
      setModalOpen(false);
    } catch {
      // Demo: update local state
      if (editJob) {
        setJobs((prev) => prev.map((j) => j._id === editJob._id ? { ...j, ...form } : j));
      } else {
        setJobs((prev) => [{ _id: Date.now().toString(), ...form }, ...prev]);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this application?')) return;
    try {
      await jobsApi.delete(id);
      toast.success('Deleted');
    } catch {
      // Demo mode
    }
    setJobs((prev) => prev.filter((j) => j._id !== id));
  };

  const statusCounts = STATUSES.reduce((acc, s) => {
    acc[s] = jobs.filter((j) => j.status === s).length;
    return acc;
  }, {});

  const statusDotColors = {
    Applied: 'bg-accent', Interview: 'bg-accent2',
    Rejected: 'bg-accent3', Offer: 'bg-accent4',
  };

  return (
    <div>
      <PageHeader
        title="Job Tracker"
        subtitle={`${jobs.length} applications tracked`}
        action={
          <button onClick={openAdd} className="btn-primary text-xs px-4">
            + Add Application
          </button>
        }
      />

      <div className="p-7 space-y-5">
        {/* Status Summary */}
        <div className="grid grid-cols-4 gap-3">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(filterStatus === s ? '' : s)}
              className={`metric-card text-left transition-all
                ${filterStatus === s ? 'border-accent/50 bg-accent/5' : 'hover:border-border/80'}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${statusDotColors[s]}`} />
                <div className="text-[11px] text-text3 uppercase tracking-wide">{s}</div>
              </div>
              <div className="text-2xl font-mono font-medium">{statusCounts[s]}</div>
            </button>
          ))}
        </div>

        {/* Filter indicator */}
        {filterStatus && (
          <div className="flex items-center gap-2 text-xs text-text3">
            Showing: <StatusBadge status={filterStatus} />
            <button onClick={() => setFilterStatus('')} className="text-accent hover:underline">
              Clear filter
            </button>
          </div>
        )}

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-12"><Spinner /></div>
          ) : jobs.length === 0 ? (
            <EmptyState
              icon="💼"
              title="No applications yet"
              body="Start tracking your job applications to get insights"
              action={
                <button onClick={openAdd} className="btn-primary text-xs">
                  Add First Application
                </button>
              }
            />
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['Company', 'Role', 'Status', 'Date', 'Notes', ''].map((h) => (
                    <th key={h} className="text-left text-[10px] uppercase tracking-widest text-text3
                                          py-3 px-4 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id} className="border-b border-border last:border-0 hover:bg-surface2/50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium">{job.company}</td>
                    <td className="py-3 px-4 text-sm text-text2">{job.role}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="py-3 px-4 text-xs text-text3 font-mono">
                      {job.date ? new Date(job.date).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric',
                      }) : '—'}
                    </td>
                    <td className="py-3 px-4 text-xs text-text3 max-w-[160px] truncate">
                      {job.notes || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(job)}
                          className="btn-outline text-[11px] px-3 py-1"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(job._id)}
                          className="text-[11px] px-3 py-1 rounded-lg border border-border
                                     text-accent3/70 hover:text-accent3 hover:border-accent3/30 transition-all"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editJob ? 'Edit Application' : 'Add Application'}
      >
        <div className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">Company *</label>
              <input
                className="input-field" placeholder="Anthropic"
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">Role *</label>
              <input
                className="input-field" placeholder="Senior Engineer"
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">Status</label>
              <select
                className="select-field"
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">Date</label>
              <input
                type="date" className="input-field"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">Job URL</label>
            <input
              className="input-field" placeholder="https://..."
              value={form.jobUrl}
              onChange={(e) => setForm((f) => ({ ...f, jobUrl: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-[11px] text-text3 uppercase tracking-wide mb-1.5">Notes</label>
            <textarea
              className="input-field resize-none h-20 text-xs"
              placeholder="Recruiter name, interview notes..."
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={handleSave} disabled={saving}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {saving ? <Spinner size="sm" /> : null}
              {editJob ? 'Save Changes' : 'Add Application'}
            </button>
            <button
              onClick={() => setModalOpen(false)}
              className="btn-outline px-5"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
