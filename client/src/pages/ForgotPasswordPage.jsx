import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { authApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const ForgotPasswordPage = () => {
  const [method, setMethod] = useState('email');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const payload =
        method === 'email'
          ? { email: email.trim() }
          : { email: email.trim(), mobile: mobile.trim() };
      const res = await authApi.forgotPassword(payload);
      setSuccess(
        res.data?.message ||
          (method === 'email'
            ? 'Password reset instructions sent to your email.'
            : 'Verification code sent to your mobile number.')
      );
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to process request'));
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

        <h1 className="text-2xl font-bold text-[#211C1A]">Forgot password</h1>
        <p className="text-sm text-[#574B46] mt-1 mb-4">
          Verify your email or mobile number to reset your password.
        </p>

        <div className="grid grid-cols-2 gap-2 mb-5 p-1 bg-[#FFF8E7] rounded-lg border border-[#EADFD2]">
          <button
            type="button"
            onClick={() => setMethod('email')}
            className={`py-1.5 text-xs font-semibold rounded-md transition ${
              method === 'email' ? 'bg-[#C9363E] text-white' : 'text-[#574B46]'
            }`}
          >
            Email
          </button>
          <button
            type="button"
            onClick={() => setMethod('mobile')}
            className={`py-1.5 text-xs font-semibold rounded-md transition ${
              method === 'mobile' ? 'bg-[#C9363E] text-white' : 'text-[#574B46]'
            }`}
          >
            Mobile Number
          </button>
        </div>

        <Alert type="error" message={error} onClose={() => setError('')} />
        <Alert type="success" message={success} />

        {method === 'mobile' && (
          <div className="mb-3">
            <label className="block text-xs font-medium text-[#211C1A] mb-1">Mobile Number</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              required
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-[#211C1A] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu"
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
            Send Reset Instructions
          </button>
        </form>

        <div className="flex justify-between text-sm text-[#574B46] mt-6">
          <Link to="/login" className="text-[#C9363E] hover:underline">
            Back to Login
          </Link>
          <Link to="/reset-password" className="text-[#C9363E] hover:underline">
            Have a reset token?
          </Link>
        </div>
      </div>
    </div>
  );
};
