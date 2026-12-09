  import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { authApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await authApi.forgotPassword({ email: email.trim() });
      setSuccess(res.data?.message || 'Password reset instructions sent to your email.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to process request'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1D2A38] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#253545] border border-[#34404D] rounded-2xl p-8 shadow-sm">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#E2E8ED] mb-6">
          <span className="w-8 h-8 rounded-lg bg-[#702D38] text-white flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </span>
          <span>CampusConnect</span>
        </Link>

        <h1 className="text-2xl font-bold text-[#E2E8ED]">Forgot password</h1>
        <p className="text-sm text-[#AAB7C4] mt-1 mb-6">
          Enter your email to receive password reset instructions.
        </p>

        <Alert type="error" message={error} onClose={() => setError('')} />
        <Alert type="success" message={success} />

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-[#E2E8ED] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu"
              className="w-full px-3.5 py-2.5 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
              required
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#702D38] text-white text-sm font-semibold hover:bg-[#863845] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting && <Spinner size="sm" className="text-white" />}
            Send Reset Instructions
          </button>
        </form>

        <div className="flex justify-between text-sm text-[#AAB7C4] mt-6">
          <Link to="/login" className="text-[#8299AC] hover:underline">
            Back to Login
          </Link>
          <Link to="/reset-password" className="text-[#8299AC] hover:underline">
            Have a reset token?
          </Link>
        </div>
      </div>
    </div>
  );
};
