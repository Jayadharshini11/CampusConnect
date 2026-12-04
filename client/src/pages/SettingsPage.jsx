import { useState } from 'react';
import { authApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

const PREFS_KEY = 'cc_student_prefs';

export const SettingsPage = () => {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem(PREFS_KEY);
      return saved
        ? JSON.parse(saved)
        : {
            visibility: 'campus',
            availability: 'open',
            notifyJoinRequests: true,
            notifyMessages: true,
            notifyEvents: true,
          };
    } catch {
      return {
        visibility: 'campus',
        availability: 'open',
        notifyJoinRequests: true,
        notifyMessages: true,
        notifyEvents: true,
      };
    }
  });

  const updatePref = (key, value) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    setSuccess('Preferences saved.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    setSaving(true);
    try {
      await authApi.changePassword({ currentPassword, newPassword });
      setSuccess('Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to change password'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#EADFD2] rounded-xl p-6 space-y-4">
      <h1 className="text-lg font-bold text-[#211C1A]">Account Settings</h1>
      <p className="text-sm text-[#574B46]">Update your password to keep your account secure.</p>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block text-xs font-medium text-[#211C1A] mb-1">
            Current Password
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#211C1A] mb-1">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
            required
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2 rounded-lg bg-[#C9363E] text-white text-sm font-semibold hover:bg-[#B83235] disabled:opacity-60 flex items-center gap-2"
        >
          {saving && <Spinner size="sm" className="text-white" />}
          Update Password
        </button>
      </form>

      <hr className="border-[#EADFD2] my-6" />

      {/* Student Preferences & Services */}
      <div className="space-y-4 max-w-xl">
        <div>
          <h2 className="text-base font-bold text-[#211C1A]">Student Services & Preferences</h2>
          <p className="text-xs text-[#574B46]">
            Signed in as <span className="font-semibold">{user?.email}</span> ({user?.department || 'Student'})
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#211C1A] mb-1">Profile Visibility</label>
            <select
              value={prefs.visibility}
              onChange={(e) => updatePref('visibility', e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg"
            >
              <option value="campus">Visible to Campus</option>
              <option value="connections">Connections Only</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#211C1A] mb-1">Collaboration Status</label>
            <select
              value={prefs.availability}
              onChange={(e) => updatePref('availability', e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FFF8E7] border border-[#EADFD2] rounded-lg"
            >
              <option value="open">Open to Projects & Hackathons</option>
              <option value="busy">Busy (Exams / Studying)</option>
            </select>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <label className="flex items-center justify-between p-3 rounded-lg bg-[#FFF8E7] border border-[#EADFD2] text-xs font-medium text-[#211C1A] cursor-pointer">
            <span>Notify on Project Join Requests</span>
            <input
              type="checkbox"
              checked={prefs.notifyJoinRequests}
              onChange={(e) => updatePref('notifyJoinRequests', e.target.checked)}
              className="accent-[#C9363E]"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-lg bg-[#FFF8E7] border border-[#EADFD2] text-xs font-medium text-[#211C1A] cursor-pointer">
            <span>Notify on Direct Messages</span>
            <input
              type="checkbox"
              checked={prefs.notifyMessages}
              onChange={(e) => updatePref('notifyMessages', e.target.checked)}
              className="accent-[#C9363E]"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-lg bg-[#FFF8E7] border border-[#EADFD2] text-xs font-medium text-[#211C1A] cursor-pointer">
            <span>Notify on Upcoming Campus Events</span>
            <input
              type="checkbox"
              checked={prefs.notifyEvents}
              onChange={(e) => updatePref('notifyEvents', e.target.checked)}
              className="accent-[#C9363E]"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
