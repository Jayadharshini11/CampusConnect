import { useState, useEffect } from 'react';
import { Flag } from 'lucide-react';
import { reportApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, EmptyState, Spinner } from '../components/UI';

export const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadReports = async () => {
    setLoading(true);
    try {
      const res = await reportApi.list({
        limit: 50,
        ...(statusFilter ? { status: statusFilter } : {}),
      });
      setReports(res.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load reports'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, [statusFilter]);

  const handleResolve = async (id, status) => {
    setError('');
    try {
      await reportApi.resolve(id, { status });
      setSuccess(`Report marked as ${status}.`);
      loadReports();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update report'));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-[#E2E8ED]">Moderation Reports</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 text-xs bg-[#253545] border border-[#34404D] rounded-lg"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="reviewed">Reviewed</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
        </select>
      </div>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : reports.length === 0 ? (
        <EmptyState
          icon={Flag}
          title="No reports found"
          description="Moderation reports submitted by students will appear here."
        />
      ) : (
        <div className="space-y-3">
          {reports.map((r) => (
            <div
              key={r._id}
              className="bg-[#253545] border border-[#34404D] rounded-xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-[#DCE8F0]">
                  {r.targetType}
                </span>
                <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-[#1D2A38] border border-[#34404D] capitalize">
                  {r.status}
                </span>
              </div>
              <p className="text-sm text-[#E2E8ED]">{r.reason}</p>
              <p className="text-xs text-[#AAB7C4]">
                Reported by {r.reporterId?.name || 'User'} ·{' '}
                {new Date(r.createdAt).toLocaleDateString()}
              </p>
              {r.status === 'pending' && (
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleResolve(r._id, 'resolved')}
                    className="px-3 py-1 rounded-lg bg-[#702D38] text-white text-xs font-semibold"
                  >
                    Resolve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResolve(r._id, 'dismissed')}
                    className="px-3 py-1 rounded-lg bg-[#253545] border border-[#34404D] text-xs font-semibold text-[#AAB7C4]"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
