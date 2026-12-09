import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const OnboardingPage = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    avatarUrl: user?.avatarUrl || '',
    bio: user?.bio || '',
    skills: (user?.skills || []).join(', '),
    interests: (user?.interests || []).join(', '),
    githubUrl: user?.githubUrl || '',
    linkedinUrl: user?.linkedinUrl || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        avatarUrl: form.avatarUrl.trim(),
        bio: form.bio.trim(),
        skills: form.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        interests: form.interests
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        githubUrl: form.githubUrl.trim(),
        linkedinUrl: form.linkedinUrl.trim(),
      };
      const res = await userApi.updateMe(payload);
      setUser(res.data.data.user);
      navigate('/feed');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to save profile'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1D2A38] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl bg-[#253545] border border-[#34404D] rounded-2xl p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-[#E2E8ED]">Complete your student profile</h1>
        <p className="text-sm text-[#AAB7C4] mt-1 mb-6">
          Help classmates and project leads discover your skills and interests.
        </p>

        <Alert type="error" message={error} onClose={() => setError('')} />

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-[#E2E8ED] mb-1">
              Profile Picture URL (optional)
            </label>
            <input
              type="url"
              value={form.avatarUrl}
              onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
              placeholder="https://example.com/avatar.jpg"
              className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#E2E8ED] mb-1">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell your campus about what you're learning and building..."
              className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#E2E8ED] mb-1">
              Skills (comma-separated)
            </label>
            <input
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              placeholder="React, Node.js, Python, UI/UX"
              className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#E2E8ED] mb-1">
              Interests (comma-separated)
            </label>
            <input
              value={form.interests}
              onChange={(e) => setForm({ ...form, interests: e.target.value })}
              placeholder="Hackathons, AI, Open Source"
              className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#E2E8ED] mb-1">GitHub URL</label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                placeholder="https://github.com/username"
                className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#E2E8ED] mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                placeholder="https://linkedin.com/in/username"
                className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => navigate('/feed')}
              className="text-sm font-medium text-[#AAB7C4] hover:text-[#E2E8ED]"
            >
              Skip for now
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-lg bg-[#702D38] text-white text-sm font-semibold hover:bg-[#863845] disabled:opacity-60 flex items-center gap-2"
            >
              {saving && <Spinner size="sm" className="text-white" />}
              Save & Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
