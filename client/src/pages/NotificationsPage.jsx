import { useState, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { notificationApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, EmptyState, Spinner } from '../components/UI';

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const res = await notificationApi.list({ limit: 50 });
      setNotifications(res.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load notifications'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await notificationApi.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to mark as read'));
    }
  };

  const handleMarkAll = async () => {
    try {
      await notificationApi.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to mark all as read'));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-[#E2E8ED]">Notifications</h1>
        {notifications.some((n) => !n.isRead) && (
          <button
            type="button"
            onClick={handleMarkAll}
            className="px-3.5 py-1.5 rounded-lg bg-[#253545] border border-[#34404D] text-xs font-semibold text-[#8299AC] hover:bg-[#1D2A38] flex items-center gap-1.5"
          >
            <CheckCheck className="w-4 h-4" /> Mark all as read
          </button>
        )}
      </div>

      <Alert type="error" message={error} onClose={() => setError('')} />

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="New messages, connection requests, and updates will appear here."
        />
      ) : (
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`bg-[#253545] border rounded-xl p-4 flex items-start justify-between gap-3 ${
                n.isRead ? 'border-[#34404D]' : 'border-[#8299AC] bg-[#702D38]/[0.02]'
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-[#E2E8ED]">{n.title}</p>
                {n.body && <p className="text-xs text-[#AAB7C4] mt-0.5">{n.body}</p>}
                <p className="text-[11px] text-[#AAB7C4] mt-1">
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </div>
              {!n.isRead && (
                <button
                  type="button"
                  onClick={() => handleMarkRead(n._id)}
                  className="text-xs font-semibold text-[#8299AC] hover:underline shrink-0"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
