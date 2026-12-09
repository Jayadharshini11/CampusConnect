import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, X, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { projectApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Avatar, Spinner } from '../components/UI';

export const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [joinRequests, setJoinRequests] = useState([]);
  const [joinMessage, setJoinMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isOwner = project?.ownerId?._id === user?._id;
  const isMember = project?.members?.some((m) => m.userId?._id === user?._id);

  const loadDetails = async () => {
    setLoading(true);
    try {
      const res = await projectApi.getById(id);
      const proj = res.data.data.project;
      setProject(proj);

      if (proj.ownerId?._id === user?._id) {
        const reqRes = await projectApi.listJoinRequests(id, { limit: 50 });
        setJoinRequests(reqRes.data.data.items || []);
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load project'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, [id]);

  const handleRequestJoin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await projectApi.requestToJoin(id, joinMessage.trim());
      setSuccess('Join request sent to project owner.');
      setJoinMessage('');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to send join request'));
    }
  };

  const handleRespond = async (requestId, action) => {
    setError('');
    try {
      await projectApi.respondJoinRequest(requestId, action);
      setSuccess(`Join request ${action}ed.`);
      loadDetails();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to respond'));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!project) return <Alert type="error" message={error || 'Project not found'} />;

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => navigate('/projects')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#AAB7C4] hover:text-[#E2E8ED]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </button>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <div className="bg-[#253545] border border-[#34404D] rounded-xl p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-[#E2E8ED]">{project.title}</h1>
            <p className="text-xs text-[#AAB7C4] mt-0.5">
              Owner: {project.ownerId?.name} · {project.members?.length}/{project.maxMembers} members
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#1D2A38] text-[#DCE8F0] capitalize">
            {project.status?.replace('_', ' ')}
          </span>
        </div>

        <p className="text-sm text-[#E2E8ED] leading-relaxed">{project.description}</p>

        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs rounded-md bg-[#1D2A38] border border-[#34404D] text-[#E2E8ED]"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Members */}
        <div className="pt-4 border-t border-[#34404D]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#AAB7C4] mb-3">
            Project Members
          </h2>
          <div className="space-y-2">
            {(project.members || []).map((m) => (
              <div key={m.userId?._id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2.5">
                  <Avatar name={m.userId?.name} size="sm" />
                  <span className="font-medium text-[#E2E8ED]">{m.userId?.name}</span>
                </div>
                <span className="text-xs text-[#AAB7C4] capitalize">{m.role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Join Request Form for non-members */}
        {!isMember && project.status === 'open' && (
          <form onSubmit={handleRequestJoin} className="pt-4 border-t border-[#34404D] space-y-2">
            <label className="block text-xs font-semibold text-[#E2E8ED]">
              Request to Join Project
            </label>
            <div className="flex gap-2">
              <input
                value={joinMessage}
                onChange={(e) => setJoinMessage(e.target.value)}
                placeholder="Briefly share how you can contribute..."
                className="flex-1 px-3 py-2 text-xs border border-[#34404D] rounded-lg"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" /> Request
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Owner Join Requests */}
      {isOwner && (
        <div className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-[#E2E8ED]">
            Join Requests ({joinRequests.length})
          </h2>
          {joinRequests.length === 0 ? (
            <p className="text-xs text-[#AAB7C4]">No join requests yet.</p>
          ) : (
            <div className="space-y-2.5">
              {joinRequests.map((jr) => (
                <div
                  key={jr._id}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#1D2A38] border border-[#34404D]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#E2E8ED]">{jr.requesterId?.name}</p>
                    {jr.message && <p className="text-xs text-[#AAB7C4]">{jr.message}</p>}
                    <span className="text-[11px] font-medium text-[#DCE8F0] capitalize">
                      Status: {jr.status}
                    </span>
                  </div>
                  {jr.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleRespond(jr._id, 'accept')}
                        className="px-3 py-1.5 rounded-lg bg-[#702D38] text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" /> Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRespond(jr._id, 'reject')}
                        className="px-3 py-1.5 rounded-lg bg-[#253545] border border-[#34404D] text-xs font-semibold text-[#AAB7C4] flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
