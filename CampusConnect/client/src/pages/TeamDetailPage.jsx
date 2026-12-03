import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { teamApi, userApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Avatar, Spinner } from '../components/UI';

export const TeamDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [team, setTeam] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [role, setRole] = useState('member');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isLeader = team?.leaderId?._id === user?._id;

  const loadTeam = async () => {
    setLoading(true);
    try {
      const [teamRes, usersRes] = await Promise.all([
        teamApi.getById(id),
        userApi.list({ limit: 50 }),
      ]);
      setTeam(teamRes.data.data.team);
      setStudents(usersRes.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load team'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeam();
  }, [id]);

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!selectedUserId) return;
    setError('');
    try {
      await teamApi.addMember(id, { userId: selectedUserId, role: role.trim() || 'member' });
      setSuccess('Member added to team.');
      setSelectedUserId('');
      loadTeam();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to add member'));
    }
  };

  const handleRemoveMember = async (userId) => {
    setError('');
    try {
      await teamApi.removeMember(id, userId);
      setSuccess('Member removed.');
      loadTeam();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to remove member'));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!team) return <Alert type="error" message={error || 'Team not found'} />;

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => navigate('/teams')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#574B46] hover:text-[#211C1A]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Teams
      </button>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <div className="bg-white border border-[#EADFD2] rounded-xl p-6 space-y-4">
        <div>
          <h1 className="text-xl font-bold text-[#211C1A]">{team.name}</h1>
          {team.description && <p className="text-sm text-[#574B46] mt-1">{team.description}</p>}
          <p className="text-xs font-medium text-[#0F766E] mt-2">
            Team Leader: {team.leaderId?.name}
          </p>
        </div>

        <div className="pt-4 border-t border-[#EADFD2] space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#574B46]">
            Members ({team.members?.length || 0})
          </h2>
          {(team.members || []).map((m) => {
            const memberId = m.userId?._id;
            const canRemove =
              (isLeader && memberId !== team.leaderId?._id) ||
              (memberId === user?._id && !isLeader);

            return (
              <div
                key={memberId}
                className="flex items-center justify-between p-3 rounded-lg bg-[#FFF8E7] border border-[#EADFD2]"
              >
                <div className="flex items-center gap-2.5">
                  <Avatar name={m.userId?.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-[#211C1A]">{m.userId?.name}</p>
                    <p className="text-xs text-[#574B46] capitalize">{m.role}</p>
                  </div>
                </div>
                {canRemove && (
                  <button
                    type="button"
                    onClick={() => handleRemoveMember(memberId)}
                    className="p-1.5 rounded-lg text-[#574B46] hover:text-red-600"
                    title="Remove member"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {isLeader && (
          <form onSubmit={handleAddMember} className="pt-4 border-t border-[#EADFD2] space-y-2">
            <label className="block text-xs font-semibold text-[#211C1A]">Add Team Member</label>
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="flex-1 min-w-[180px] px-3 py-2 text-xs border border-[#EADFD2] rounded-lg"
                required
              >
                <option value="">Select a student...</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name} ({s.department || 'Student'})
                  </option>
                ))}
              </select>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Role (e.g. Frontend)"
                className="px-3 py-2 text-xs border border-[#EADFD2] rounded-lg"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#C9363E] text-white text-xs font-semibold flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
