import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Users } from 'lucide-react';
import { projectApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { Alert, EmptyState, Spinner } from '../components/UI';

export const ProjectsPage = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    techStack: '',
    tags: '',
    maxMembers: '5',
    repoUrl: '',
  });
  const [creating, setCreating] = useState(false);
  const [requestedIds, setRequestedIds] = useState(new Set());

  const handleQuickJoin = async (e, projectId) => {
    e.preventDefault();
    e.stopPropagation();
    setError('');
    try {
      await projectApi.requestToJoin(projectId, 'Hi! I would love to join this project.');
      setRequestedIds((prev) => new Set(prev).add(projectId));
      setSuccess('Join request sent to the project owner!');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not send join request'));
    }
  };

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await projectApi.list({
        limit: 30,
        ...(q.trim() ? { q: q.trim() } : {}),
        ...(status ? { status } : {}),
      });
      setProjects(res.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load projects'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [status]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setCreating(true);
    try {
      await projectApi.create({
        title: form.title.trim(),
        description: form.description.trim(),
        techStack: form.techStack.split(',').map((s) => s.trim()).filter(Boolean),
        tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
        maxMembers: Number(form.maxMembers) || 5,
        repoUrl: form.repoUrl.trim() || undefined,
      });
      setForm({ title: '', description: '', techStack: '', tags: '', maxMembers: '5', repoUrl: '' });
      setShowForm(false);
      loadProjects();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create project'));
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#E2E8ED]">Campus Projects</h1>
          <p className="text-xs text-[#AAB7C4]">Discover student-led projects or start your own.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      <Alert type="error" message={error} onClose={() => setError('')} />

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-3"
        >
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Project title"
            className="w-full px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            required
          />
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe the project goals and what help you need (min 10 chars)..."
            className="w-full px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
              placeholder="Tech stack (e.g. React, Node.js)"
              className="px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            />
            <input
              type="number"
              min={1}
              max={50}
              value={form.maxMembers}
              onChange={(e) => setForm({ ...form, maxMembers: e.target.value })}
              placeholder="Max members"
              className="px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-medium text-[#AAB7C4]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] disabled:opacity-60"
            >
              {creating ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Status Filter */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          loadProjects();
        }}
        className="bg-[#253545] border border-[#34404D] rounded-xl p-4 flex flex-wrap gap-3"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects..."
          className="flex-1 min-w-[180px] px-3 py-2 text-xs bg-[#1D2A38] border border-[#34404D] rounded-lg"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 text-xs bg-[#1D2A38] border border-[#34404D] rounded-lg"
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold flex items-center gap-1"
        >
          <Search className="w-3.5 h-3.5" /> Search
        </button>
      </form>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Create the first project on your campus to start collaborating."
        />
      ) : (
        <div className="space-y-4">
          {projects.map((p) => {
            const isOwner = p.ownerId?._id === user?._id;
            const isTeammate = p.members?.some((m) => m.userId?._id === user?._id || m.userId === user?._id);
            const memberCount = p.members?.length || 1;
            const spotsLeft = Math.max(0, (p.maxMembers || 1) - memberCount);
            const isRequested = requestedIds.has(p._id);

            return (
            <Link
              key={p._id}
              to={`/projects/${p._id}`}
              className="block bg-[#253545] border border-[#34404D] rounded-xl p-5 hover:border-[#8299AC] transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-semibold text-[#E2E8ED]">{p.title}</h2>
                    {isOwner && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#702D38]/30 text-[#8299AC]">
                        Owner
                      </span>
                    )}
                    {!isOwner && isTeammate && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#1D2A38] text-[#DCE8F0]">
                        Teammate
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#AAB7C4] mt-0.5">
                    By {p.ownerId?.name || 'Student'}
                  </p>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-[#1D2A38] text-[#DCE8F0] capitalize">
                  {p.status?.replace('_', ' ')}
                </span>
              </div>
              <p className="text-sm text-[#AAB7C4] mt-2 line-clamp-2">{p.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {(p.techStack || []).slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] rounded bg-[#1D2A38] border border-[#34404D] text-[#E2E8ED]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 text-xs text-[#AAB7C4]">
                    <Users className="w-3.5 h-3.5" />
                    {memberCount}/{p.maxMembers} members
                    {spotsLeft > 0 ? (
                      <span className="text-[#DCE8F0] font-medium">({spotsLeft} spots left)</span>
                    ) : (
                      <span className="text-[#AAB7C4]">(Full)</span>
                    )}
                  </span>
                  {!isOwner && !isTeammate && spotsLeft > 0 && (
                    <button
                      type="button"
                      disabled={isRequested}
                      onClick={(e) => handleQuickJoin(e, p._id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        isRequested
                          ? 'bg-[#EADFD2] text-[#AAB7C4] cursor-default'
                          : 'bg-[#702D38] text-white hover:bg-[#863845]'
                      }`}
                    >
                      {isRequested ? 'Request Sent' : 'Request to Join'}
                    </button>
                  )}
                </div>
              </div>
            </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
