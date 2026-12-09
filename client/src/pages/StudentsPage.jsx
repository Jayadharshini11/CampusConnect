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
  const [intent, setIntent] = useState('All');
  const [students, setStudents] = useState([]);
  const [connections, setConnections] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [sentIds, setSentIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const QUICK_SKILLS = ['React', 'Python', 'Node.js', 'AI/ML', 'UI/UX', 'Java'];
  const QUICK_DEPTS = ['CSE', 'ECE', 'IT', 'MECH'];
  const INTENTS = [
    { label: 'All', keywords: [] },
    { label: 'Hackathon Team', keywords: ['hackathon', 'contest', 'sprint'] },
    { label: 'Project Collaborator', keywords: ['project', 'build', 'collab', 'startup'] },
    { label: 'Study Buddy', keywords: ['study', 'exam', 'dsa', 'prep'] },
    { label: 'Mentorship', keywords: ['mentor', 'guidance', 'learn'] },
  ];

  const loadData = async (overrides = {}) => {
    setLoading(true);
    const nextQ = overrides.q !== undefined ? overrides.q : q;
    const nextDept = overrides.department !== undefined ? overrides.department : department;
    const nextSkill = overrides.skill !== undefined ? overrides.skill : skill;
    try {
      const [usersRes, connRes, reqRes] = await Promise.all([
        userApi.list({
          limit: 30,
          ...(nextQ.trim() ? { q: nextQ.trim() } : {}),
          ...(nextDept.trim() ? { department: nextDept.trim() } : {}),
          ...(nextSkill.trim() ? { skill: nextSkill.trim() } : {}),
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
        <div className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-[#E2E8ED]">
            Pending Connection Requests ({incoming.length})
          </h2>
          <div className="space-y-2.5">
            {incoming.map((req) => (
              <div
                key={req._id}
                className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#1D2A38] border border-[#34404D]"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={req.requesterId?.name} src={req.requesterId?.avatarUrl} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-[#E2E8ED]">{req.requesterId?.name}</p>
                    <p className="text-xs text-[#AAB7C4]">
                      {req.requesterId?.department || 'Student'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRespond(req._id, 'accept')}
                    className="px-3 py-1.5 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:opacity-90 flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRespond(req._id, 'reject')}
                    className="px-3 py-1.5 rounded-lg bg-[#253545] border border-[#34404D] text-xs font-semibold text-[#AAB7C4] hover:text-red-600 flex items-center gap-1"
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
      <div className="bg-[#253545] border border-[#34404D] rounded-xl p-4 space-y-3">
        <form
          onSubmit={handleFilter}
          className="grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name..."
            className="px-3 py-2 text-xs bg-[#1D2A38] border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
          />
          <input
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="Department (e.g. CS)"
            className="px-3 py-2 text-xs bg-[#1D2A38] border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
          />
          <input
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Skill (e.g. React)"
            className="px-3 py-2 text-xs bg-[#1D2A38] border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center justify-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" /> Filter
          </button>
        </form>

        {/* One-Click Skill & Department Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-[#AAB7C4] mr-1">Skills:</span>
          {QUICK_SKILLS.map((s) => {
            const active = skill.toLowerCase() === s.toLowerCase();
            return (
              <button
                key={s}
                type="button"
                onClick={() => {
                  const next = active ? '' : s;
                  setSkill(next);
                  loadData({ skill: next });
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition ${
                  active
                    ? 'bg-[#702D38] text-white border-[#8299AC]'
                    : 'bg-[#1D2A38] text-[#AAB7C4] border-[#34404D] hover:border-[#8299AC]'
                }`}
              >
                {s}
              </button>
            );
          })}
          <span className="text-[11px] font-semibold text-[#AAB7C4] ml-2 mr-1">Dept:</span>
          {QUICK_DEPTS.map((d) => {
            const active = department.toLowerCase() === d.toLowerCase();
            return (
              <button
                key={d}
                type="button"
                onClick={() => {
                  const next = active ? '' : d;
                  setDepartment(next);
                  loadData({ department: next });
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition ${
                  active
                    ? 'bg-[#702D38] text-white border-[#8299AC]'
                    : 'bg-[#1D2A38] text-[#AAB7C4] border-[#34404D] hover:border-[#8299AC]'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>

        {/* Collaboration Intent Filter */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#34404D]">
          <span className="text-[11px] font-semibold text-[#AAB7C4] mr-1">Looking for:</span>
          {INTENTS.map((item) => {
            const active = intent === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setIntent(item.label)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition ${
                  active
                    ? 'bg-[#211C1A] text-white border-[#211C1A]'
                    : 'bg-[#253545] text-[#AAB7C4] border-[#34404D] hover:border-[#211C1A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {(q || department || skill || intent !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setQ('');
                setDepartment('');
                setSkill('');
                setIntent('All');
                loadData({ q: '', department: '', skill: '' });
              }}
              className="ml-auto text-[11px] font-semibold text-[#8299AC] hover:underline"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Students Grid */}
      {(() => {
        const activeIntent = INTENTS.find((i) => i.label === intent);
        const filteredStudents =
          !activeIntent || activeIntent.keywords.length === 0
            ? students
            : students.filter((s) => {
                const haystack = `${s.bio || ''} ${(s.interests || []).join(' ')} ${(s.skills || []).join(' ')}`.toLowerCase();
                return activeIntent.keywords.some((kw) => haystack.includes(kw));
              });

        if (loading) {
          return (
            <div className="flex justify-center py-10">
              <Spinner size="lg" />
            </div>
          );
        }
        if (filteredStudents.length === 0) {
          return (
            <EmptyState
              title="No students found"
              description="Try adjusting your search or filter criteria."
            />
          );
        }
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredStudents.map((s) => {
            const isConnected = connectedUserIds.has(s._id);
            const isSent = sentIds.has(s._id);

            return (
              <div
                key={s._id}
                className="bg-[#253545] border border-[#34404D] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <Avatar name={s.name} src={s.avatarUrl} size="md" />
                    <div className="min-w-0">
                      <Link
                        to={`/profile/${s._id}`}
                        className="text-sm font-semibold text-[#E2E8ED] hover:text-[#8299AC] truncate block"
                      >
                        {s.name}
                      </Link>
                      <p className="text-xs text-[#AAB7C4]">
                        {s.department || 'Student'}
                        {s.graduationYear ? ` · Class of ${s.graduationYear}` : ''}
                      </p>
                    </div>
                  </div>

                  {s.bio && <p className="text-xs text-[#AAB7C4] mt-3 line-clamp-2">{s.bio}</p>}

                  {s.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {s.skills.slice(0, 4).map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 text-[11px] rounded bg-[#1D2A38] border border-[#34404D] text-[#E2E8ED]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#34404D] flex items-center justify-between gap-2">
                  <Link
                    to={`/profile/${s._id}`}
                    className="text-xs font-medium text-[#AAB7C4] hover:text-[#E2E8ED]"
                  >
                    View Profile
                  </Link>

                  {isConnected ? (
                    <Link
                      to={`/chat?userId=${s._id}`}
                      className="px-3 py-1.5 rounded-lg bg-[#1D2A38] text-[#DCE8F0] text-xs font-semibold flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Message
                    </Link>
                  ) : isSent ? (
                    <span className="px-3 py-1.5 rounded-lg bg-[#1D2A38] border border-[#34404D] text-xs font-medium text-[#AAB7C4]">
                      Request Sent
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleConnect(s._id)}
                      className="px-3 py-1.5 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1"
                    >
                      <UserPlus className="w-3.5 h-3.5" /> Connect
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          </div>
        );
      })()}
    </div>
  );
};
