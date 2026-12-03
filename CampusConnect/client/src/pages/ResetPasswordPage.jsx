import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { authApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState(searchParams.get('token') || '');
  const [newPassword, setNewPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await authApi.resetPassword({ token: token.trim(), newPassword });
      setSuccess(res.data.message);
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to reset password'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-[#EADFD2] rounded-2xl p-8 shadow-sm">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#211C1A] mb-6">
          <span className="w-8 h-8 rounded-lg bg-[#C9363E] text-white flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </span>
          <span>CampusConnect</span>
        </Link>

        <h1 className="text-2xl font-bold text-[#211C1A]">Reset password</h1>
        <p className="text-sm text-[#574B46] mt-1 mb-6">
          Paste your reset token and choose a new password.
        </p>

        <Alert type="error" message={error} onClose={() => setError('')} />
        <Alert type="success" message={success} />

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-[#211C1A] mb-1">Reset Token</label>
            <input
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste reset token"
              className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#211C1A] mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Min 8 characters"
              className="w-full px-3.5 py-2.5 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              required
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#C9363E] text-white text-sm font-semibold hover:bg-[#B83235] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting && <Spinner size="sm" className="text-white" />}
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};
