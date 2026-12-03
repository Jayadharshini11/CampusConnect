import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { UserPlus, Check, X, MessageSquare, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userApi, connectionApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Avatar, EmptyState, Spinner } from '../components/UI';

export const StudentsPage = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [department, setDepartment] = useState('');
  const [skill, setSkill] = useState('');
  const [students, setStudents] = useState([]);
  const [connections, setConnections] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [sentIds, setSentIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [usersRes, connRes, reqRes] = await Promise.all([
        userApi.list({
          limit: 30,
          ...(q.trim() ? { q: q.trim() } : {}),
          ...(department.trim() ? { department: department.trim() } : {}),
          ...(skill.trim() ? { skill: skill.trim() } : {}),
        }),
        connectionApi.list({ limit: 50 }),
        connectionApi.listRequests({ limit: 50 }),
      ]);
      const list = (usersRes.data.data.items || []).filter((u) => u._id !== user?._id);
      setStudents(list);
      setConnections(connRes.data.data.items || []);
      setIncoming(reqRes.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load students'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user?._id]);

  const handleFilter = (e) => {
    e.preventDefault();
    loadData();
  };

  const connectedUserIds = new Set(
    connections.map((c) =>
      c.requesterId?._id === user?._id ? c.recipientId?._id : c.requesterId?._id
    )
  );

  const handleConnect = async (recipientId) => {
    setError('');
    try {
      await connectionApi.sendRequest(recipientId);
      setSentIds((prev) => new Set(prev).add(recipientId));
      setSuccess('Connection request sent.');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not send request'));
    }
  };

  const handleRespond = async (connectionId, action) => {
    setError('');
    try {
      await connectionApi.respond(connectionId, action);
      setSuccess(`Connection request ${action}ed.`);
      loadData();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to respond'));
    }
  };

  return (
    <div className="space-y-5">
      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      {/* Incoming Requests */}
      {incoming.length > 0 && (
        <div className="bg-white border border-[#EADFD2] rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-[#211C1A]">
            Pending Connection Requests ({incoming.length})
          </h2>
          <div className="space-y-2.5">
            {incoming.map((req) => (
              <div
                key={req._id}
                className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#FFF8E7] border border-[#EADFD2]"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={req.requesterId?.name} src={req.requesterId?.avatarUrl} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-[#211C1A]">{req.requesterId?.name}</p>
                    <p className="text-xs text-[#574B46]">
                      {req.requesterId?.department || 'Student'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRespond(req._id, 'accept')}
                    className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:opacity-90 flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRespond(req._id, 'reject')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#EADFD2] text-xs font-semibold text-[#574B46] hover:text-red-600 flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <form
        onSubmit={handleFilter}
        className="bg-white border border-[#EADFD2] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name..."
          className="px-3 py-2 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
        />
        <input
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department (e.g. CS)"
          className="px-3 py-2 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
        />
        <input
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          placeholder="Skill (e.g. React)"
          className="px-3 py-2 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#C9363E] text-white text-xs font-semibold hover:bg-[#B83235] flex items-center justify-center gap-1.5"
        >
          <Search className="w-3.5 h-3.5" /> Filter
        </button>
      </form>

      {/* Students Grid */}
      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : students.length === 0 ? (
        <EmptyState
          title="No students found"
          description="Try adjusting your search or filter criteria."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {students.map((s) => {
            const isConnected = connectedUserIds.has(s._id);
            const isSent = sentIds.has(s._id);

            return (
              <div
                key={s._id}
                className="bg-white border border-[#EADFD2] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <Avatar name={s.name} src={s.avatarUrl} size="md" />
                    <div className="min-w-0">
                      <Link
                        to={`/profile/${s._id}`}
                        className="text-sm font-semibold text-[#211C1A] hover:text-[#C9363E] truncate block"
                      >
                        {s.name}
                      </Link>
                      <p className="text-xs text-[#574B46]">
                        {s.department || 'Student'}
                        {s.graduationYear ? ` · Class of ${s.graduationYear}` : ''}
                      </p>
                    </div>
                  </div>

                  {s.bio && <p className="text-xs text-[#574B46] mt-3 line-clamp-2">{s.bio}</p>}

                  {s.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {s.skills.slice(0, 4).map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 text-[11px] rounded bg-[#FFF8E7] border border-[#EADFD2] text-[#211C1A]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#EADFD2] flex items-center justify-between gap-2">
                  <Link
                    to={`/profile/${s._id}`}
                    className="text-xs font-medium text-[#574B46] hover:text-[#211C1A]"
                  >
                    View Profile
                  </Link>

                  {isConnected ? (
                    <Link
                      to={`/chat?userId=${s._id}`}
                      className="px-3 py-1.5 rounded-lg bg-[#0F766E]/10 text-[#0F766E] text-xs font-semibold flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Message
                    </Link>
                  ) : isSent ? (
                    <span className="px-3 py-1.5 rounded-lg bg-[#FFF8E7] border border-[#EADFD2] text-xs font-medium text-[#574B46]">
                      Request Sent
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleConnect(s._id)}
                      className="px-3 py-1.5 rounded-lg bg-[#C9363E] text-white text-xs font-semibold hover:bg-[#B83235] flex items-center gap-1"
                    >
                      <UserPlus className="w-3.5 h-3.5" /> Connect
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
