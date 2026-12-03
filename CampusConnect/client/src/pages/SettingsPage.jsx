import { useState } from 'react';
import { authApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const SettingsPage = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
    </div>
  );
};
