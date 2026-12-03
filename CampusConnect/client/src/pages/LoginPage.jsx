import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!email.trim() || !password) {
      setError('❌ Email and password are required.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      setSuccess('🎉 Login successful! Redirecting...');
      setTimeout(() => navigate('/feed'), 700);
    } catch (err) {
      const msg = getErrorMessage(err, 'Invalid email or password');
      setError(`❌ ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: 'linear-gradient(120deg, #FFF8E7, #FDF1DD, #FCE8E4)' }}
    >
      <div className="w-full max-w-md bg-white border border-[#EADFD2] rounded-2xl p-8 shadow-sm">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#211C1A] mb-6">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B83235] to-[#C9363E] text-white flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </span>
          <span>CampusConnect</span>
        </Link>

        <h1 className="text-2xl font-bold text-[#211C1A]">Welcome back</h1>
        <p className="text-sm text-[#574B46] mt-1 mb-6">
          Sign in to your campus community account.
        </p>

        <Alert type="error" message={error} onClose={() => setError('')} />
        <Alert type="success" message={success} onClose={() => setSuccess('')} />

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

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-[#211C1A]">Password</label>
              <Link to="/forgot-password" className="text-xs font-medium text-[#C9363E] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 pr-10 text-sm border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#756761] hover:text-[#211C1A]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#C9363E] text-white text-sm font-semibold hover:bg-[#B83235] disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
          >
            {submitting && <Spinner size="sm" className="text-white" />}
            {submitting ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="text-sm text-[#574B46] text-center mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-[#C9363E] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
