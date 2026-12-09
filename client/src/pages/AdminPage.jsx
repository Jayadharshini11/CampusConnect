import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminApi, userApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Spinner } from '../components/UI';

export const AdminPage = () => {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';

  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState('');
  const [collegeForm, setCollegeForm] = useState({ name: '', code: '', city: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, usersRes] = await Promise.all([
        isSuperAdmin ? adminApi.getPlatformAnalytics() : adminApi.getCollegeAnalytics(),
        userApi.list({ limit: 50, ...(search.trim() ? { q: search.trim() } : {}) }),
      ]);
      setAnalytics(analyticsRes.data.data.analytics);
      setUsers(usersRes.data.data.items || []);

      if (isSuperAdmin) {
        const colRes = await adminApi.listColleges({ limit: 50 });
        setColleges(colRes.data.data.items || []);
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load admin dashboard'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleToggleSuspend = async (targetUser) => {
    setError('');
    try {
      await adminApi.suspendUser(targetUser._id, !targetUser.isSuspended);
      setSuccess(
        `${targetUser.name} ${targetUser.isSuspended ? 'unsuspended' : 'suspended'}.`
      );
      loadAdminData();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update user status'));
    }
  };

  const handleCreateCollege = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await adminApi.createCollege({
        name: collegeForm.name.trim(),
        code: collegeForm.code.trim().toUpperCase(),
        city: collegeForm.city.trim() || undefined,
      });
      setCollegeForm({ name: '', code: '', city: '' });
      setSuccess('College created.');
      loadAdminData();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create college'));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-[#E2E8ED]">Admin Dashboard</h1>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      {/* Analytics Cards */}
      {analytics && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.entries(analytics)
            .filter(([k]) => k !== 'collegeId')
            .map(([key, val]) => (
              <div key={key} className="bg-[#253545] border border-[#34404D] rounded-xl p-4">
                <p className="text-xs text-[#AAB7C4] capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </p>
                <p className="text-2xl font-bold text-[#E2E8ED] mt-1">{val}</p>
              </div>
            ))}
        </div>
      )}

      {/* Super Admin: Create College */}
      {isSuperAdmin && (
        <div className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#E2E8ED]">
            Colleges ({colleges.length})
          </h2>
          <form onSubmit={handleCreateCollege} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input
              value={collegeForm.name}
              onChange={(e) => setCollegeForm({ ...collegeForm, name: e.target.value })}
              placeholder="College name"
              className="px-3 py-2 text-xs border border-[#34404D] rounded-lg"
              required
            />
            <input
              value={collegeForm.code}
              onChange={(e) => setCollegeForm({ ...collegeForm, code: e.target.value })}
              placeholder="Code (e.g. MIT01)"
              className="px-3 py-2 text-xs uppercase border border-[#34404D] rounded-lg"
              required
            />
            <input
              value={collegeForm.city}
              onChange={(e) => setCollegeForm({ ...collegeForm, city: e.target.value })}
              placeholder="City"
              className="px-3 py-2 text-xs border border-[#34404D] rounded-lg"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold"
            >
              Add College
            </button>
          </form>
        </div>
      )}

      {/* User Management */}
      <div className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-[#E2E8ED]">User Management</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadAdminData();
            }}
            className="flex gap-2"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="px-3 py-1.5 text-xs border border-[#34404D] rounded-lg"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#702D38] text-white text-xs font-semibold"
            >
              Search
            </button>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#34404D] text-[#AAB7C4]">
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Role</th>
                <th className="py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-[#34404D]">
                  <td className="py-2.5 pr-3 font-medium text-[#E2E8ED]">{u.name}</td>
                  <td className="py-2.5 pr-3 text-[#AAB7C4]">{u.email}</td>
                  <td className="py-2.5 pr-3 capitalize text-[#AAB7C4]">
                    {u.role?.replace('_', ' ')}
                  </td>
                  <td className="py-2.5 text-right">
                    {u._id !== user?._id && u.role !== 'super_admin' && (
                      <button
                        type="button"
                        onClick={() => handleToggleSuspend(u)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                          u.isSuspended
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {u.isSuspended ? 'Unsuspend' : 'Suspend'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
