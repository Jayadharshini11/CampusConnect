import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Edit3, MessageSquare, Code2, ExternalLink, Flag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userApi, authApi, connectionApi, reportApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Avatar, Spinner } from '../components/UI';

export const ProfilePage = () => {
  const { id } = useParams();
  const { user: currentUser, setUser: setCurrentUser } = useAuth();
  const isOwn = !id || id === currentUser?._id;

  const [profile, setProfile] = useState(null);
  const [connectionsCount, setConnectionsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    name: '',
    department: '',
    graduationYear: '',
    bio: '',
    skills: '',
    interests: '',
    avatarUrl: '',
    githubUrl: '',
    linkedinUrl: '',
  });

  useEffect(() => {
    let mounted = true;
    const loadProfile = async () => {
      setLoading(true);
      setError('');
      try {
        const res = isOwn ? await authApi.getMe() : await userApi.getById(id);
        const u = res.data.data.user;
        if (!mounted) return;
        setProfile(u);
        setForm({
          name: u.name || '',
          department: u.department || '',
          graduationYear: u.graduationYear || '',
          bio: u.bio || '',
          skills: (u.skills || []).join(', '),
          interests: (u.interests || []).join(', '),
          avatarUrl: u.avatarUrl || '',
          githubUrl: u.githubUrl || '',
          linkedinUrl: u.linkedinUrl || '',
        });

        if (isOwn) {
          const connRes = await connectionApi.list({ limit: 1 });
          if (mounted) setConnectionsCount(connRes.data.data.pagination?.total || 0);
        }
      } catch (err) {
        if (mounted) setError(getErrorMessage(err, 'Failed to load profile'));
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadProfile();
    return () => {
      mounted = false;
    };
  }, [id, isOwn]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const payload = {
        name: form.name.trim(),
        department: form.department.trim(),
        graduationYear: form.graduationYear ? Number(form.graduationYear) : undefined,
        bio: form.bio.trim(),
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        interests: form.interests.split(',').map((s) => s.trim()).filter(Boolean),
        avatarUrl: form.avatarUrl.trim(),
        githubUrl: form.githubUrl.trim(),
        linkedinUrl: form.linkedinUrl.trim(),
      };
      const res = await userApi.updateMe(payload);
      const updated = res.data.data.user;
      setProfile(updated);
      setCurrentUser(updated);
      setEditing(false);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update profile'));
    }
  };

  const handleReportUser = async () => {
    const reason = window.prompt('Reason for reporting this user (min 5 characters):');
    if (!reason || reason.trim().length < 5) return;
    try {
      await reportApi.create({
        targetType: 'user',
        targetId: profile._id,
        reason: reason.trim(),
      });
      setSuccess('Report submitted to campus moderators.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to submit report'));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!profile) {
    return <Alert type="error" message={error || 'Profile not found'} />;
  }

  return (
    <div className="space-y-5">
      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <div className="bg-[#253545] border border-[#34404D] rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <Avatar name={profile.name} src={profile.avatarUrl} size="xl" />
            <div>
              <h1 className="text-xl font-bold text-[#E2E8ED]">{profile.name}</h1>
              <p className="text-sm text-[#AAB7C4]">
                {profile.department || 'Student'}
                {profile.graduationYear ? ` · Class of ${profile.graduationYear}` : ''}
              </p>
              {profile.collegeId?.name && (
                <p className="text-xs font-medium text-[#DCE8F0] mt-1">
                  {profile.collegeId.name} ({profile.collegeId.code})
                </p>
              )}
              {isOwn && (
                <p className="text-xs text-[#AAB7C4] mt-1">{connectionsCount} Connections</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isOwn ? (
              <button
                type="button"
                onClick={() => setEditing(!editing)}
                className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {editing ? 'Cancel' : 'Edit Profile'}
              </button>
            ) : (
              <>
                <Link
                  to={`/chat?userId=${profile._id}`}
                  className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Message
                </Link>
                <button
                  type="button"
                  onClick={handleReportUser}
                  className="p-2 rounded-lg border border-[#34404D] text-[#AAB7C4] hover:text-red-600"
                  title="Report user"
                >
                  <Flag className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="mt-6 pt-6 border-t border-[#34404D] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#E2E8ED] mb-1">Full Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#E2E8ED] mb-1">Department</label>
                <input
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#E2E8ED] mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  value={form.graduationYear}
                  onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#E2E8ED] mb-1">
                  Avatar URL
                </label>
                <input
                  type="url"
                  value={form.avatarUrl}
                  onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#E2E8ED] mb-1">Bio</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#E2E8ED] mb-1">
                Skills (comma-separated)
              </label>
              <input
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#E2E8ED] mb-1">
                Interests (comma-separated)
              </label>
              <input
                value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#E2E8ED] mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#E2E8ED] mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={form.linkedinUrl}
                  onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#34404D] rounded-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#702D38] text-white text-sm font-semibold hover:bg-[#863845]"
            >
              Save Changes
            </button>
          </form>
        ) : (
          <div className="mt-6 pt-6 border-t border-[#34404D] space-y-5">
            {profile.bio && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#AAB7C4]">
                  About
                </h2>
                <p className="text-sm text-[#E2E8ED] mt-1.5 leading-relaxed">{profile.bio}</p>
              </div>
            )}

            {profile.skills?.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#AAB7C4]">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-[#702D38]/30 text-[#8299AC]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {profile.interests?.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#AAB7C4]">
                  Interests
                </h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.interests.map((i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-[#1D2A38] border border-[#34404D] text-[#E2E8ED]"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(profile.githubUrl || profile.linkedinUrl) && (
              <div className="flex items-center gap-4 pt-2">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2E8ED] hover:text-[#8299AC]"
                  >
                    <Code2 className="w-4 h-4" /> GitHub
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2E8ED] hover:text-[#8299AC]"
                  >
                    <ExternalLink className="w-4 h-4" /> LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
