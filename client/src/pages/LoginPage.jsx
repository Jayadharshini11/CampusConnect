import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const LoginPage = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
      return;
    }
    const oauthError = searchParams.get('error');
    if (oauthError) {
      setError('❌ Google sign-in failed. Please try again.');
    }
  }, [user, navigate, searchParams]);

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
      setTimeout(() => navigate('/'), 700);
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
      style={{ background: 'linear-gradient(120deg, #101820, #1D2A38, #101820)' }}
    >
      <div className="w-full max-w-md bg-[#253545] border border-[#34404D] rounded-2xl p-8 shadow-sm">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#E2E8ED] mb-6">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#702D38] to-[#863845] text-white flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </span>
          <span>CampusConnect</span>
        </Link>

        <h1 className="text-2xl font-bold text-[#E2E8ED]">Welcome back</h1>
        <p className="text-sm text-[#AAB7C4] mt-1 mb-6">
          Sign in to your campus community account.
        </p>

        <Alert type="error" message={error} onClose={() => setError('')} />
        <Alert type="success" message={success} onClose={() => setSuccess('')} />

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

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-[#E2E8ED]">Password</label>
              <Link to="/forgot-password" className="text-xs font-medium text-[#8299AC] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 pr-10 text-sm border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AAB7C4] hover:text-[#E2E8ED]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#702D38] text-white text-sm font-semibold hover:bg-[#863845] disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
          >
            {submitting && <Spinner size="sm" className="text-white" />}
            {submitting ? 'Signing in...' : 'Login'}
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#34404D]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#253545] px-2 text-[#AAB7C4]">or</span>
            </div>
          </div>

          <a
            href={`${API_URL}/auth/google`}
            className="w-full py-2.5 px-4 rounded-lg border border-[#34404D] bg-[#253545] hover:bg-[#1D2A38] text-sm font-semibold text-[#E2E8ED] flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
            </svg>
            Continue with Google
          </a>
        </form>

        <p className="text-sm text-[#AAB7C4] text-center mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-[#8299AC] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
