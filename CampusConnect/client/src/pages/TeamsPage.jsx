import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, UsersRound } from 'lucide-react';
import { teamApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, EmptyState, Spinner } from '../components/UI';

export const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const loadTeams = async () => {
    setLoading(true);
    try {
      const res = await teamApi.list({ limit: 30 });
      setTeams(res.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load teams'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeams();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await teamApi.create({ name: name.trim(), description: description.trim() || undefined });
      setName('');
      setDescription('');
      setShowForm(false);
      loadTeams();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create team'));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#211C1A]">Teams</h1>
          <p className="text-xs text-[#574B46]">Organize members and collaborate on campus.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-lg bg-[#C9363E] text-white text-xs font-semibold hover:bg-[#B83235] flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Team
        </button>
      </div>

      <Alert type="error" message={error} onClose={() => setError('')} />

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-white border border-[#EADFD2] rounded-xl p-5 space-y-3"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Team name"
            className="w-full px-3.5 py-2 text-sm border border-[#EADFD2] rounded-lg"
            required
          />
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Team description (optional)"
            className="w-full px-3.5 py-2 text-sm border border-[#EADFD2] rounded-lg"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs text-[#574B46]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#C9363E] text-white text-xs font-semibold"
            >
              Save Team
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : teams.length === 0 ? (
        <EmptyState
          icon={UsersRound}
          title="No teams yet"
          description="Create a team to organize your project collaborators."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {teams.map((t) => (
            <Link
              key={t._id}
              to={`/teams/${t._id}`}
              className="bg-white border border-[#EADFD2] rounded-xl p-5 hover:border-[#C9363E]/40 transition-colors"
            >
              <h2 className="text-base font-semibold text-[#211C1A]">{t.name}</h2>
              {t.description && (
                <p className="text-xs text-[#574B46] mt-1 line-clamp-2">{t.description}</p>
              )}
              <p className="text-xs text-[#0F766E] font-medium mt-3">
                Leader: {t.leaderId?.name || 'Student'} · {t.members?.length || 1} members
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
