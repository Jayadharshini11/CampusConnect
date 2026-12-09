import { useState, useEffect } from 'react';
import { Calendar, MapPin, Plus, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { eventApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, EmptyState, Spinner } from '../components/UI';

export const EventsPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [upcomingOnly, setUpcomingOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    startsAt: '',
    endsAt: '',
    capacity: '100',
  });

  const loadEvents = async () => {
    setLoading(true);
    try {
      const res = await eventApi.list({
        limit: 30,
        ...(upcomingOnly ? { upcoming: 'true' } : {}),
      });
      setEvents(res.data.data.items || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load events'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, [upcomingOnly]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await eventApi.create({
        title: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        startsAt: new Date(form.startsAt).toISOString(),
        endsAt: new Date(form.endsAt).toISOString(),
        capacity: Number(form.capacity) || 100,
      });
      setShowForm(false);
      setForm({ title: '', description: '', location: '', startsAt: '', endsAt: '', capacity: '100' });
      setSuccess('Event created.');
      loadEvents();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create event'));
    }
  };

  const handleRegisterToggle = async (ev) => {
    const isRegistered = (ev.attendees || []).includes(user?._id);
    setError('');
    try {
      if (isRegistered) {
        await eventApi.unregister(ev._id);
        setSuccess('Unregistered from event.');
      } else {
        await eventApi.register(ev._id);
        setSuccess('Registered for event!');
      }
      loadEvents();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update registration'));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#E2E8ED]">Campus Events</h1>
          <p className="text-xs text-[#AAB7C4]">Workshops, hackathons, and student meetups.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Event
        </button>
      </div>

      <Alert type="error" message={error} onClose={() => setError('')} />
      <Alert type="success" message={success} onClose={() => setSuccess('')} />

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-3"
        >
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Event title"
            className="w-full px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            required
          />
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Event description (min 10 chars)"
            className="w-full px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Location (e.g. Main Auditorium)"
              className="px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
              required
            />
            <input
              type="number"
              min={1}
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: e.target.value })}
              placeholder="Capacity"
              className="px-3.5 py-2 text-sm border border-[#34404D] rounded-lg"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#AAB7C4] mb-1">Starts At</label>
              <input
                type="datetime-local"
                value={form.startsAt}
                onChange={(e) => setForm({ ...form, startsAt: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#34404D] rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-[#AAB7C4] mb-1">Ends At</label>
              <input
                type="datetime-local"
                value={form.endsAt}
                onChange={(e) => setForm({ ...form, endsAt: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#34404D] rounded-lg"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs text-[#AAB7C4]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold"
            >
              Publish Event
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setUpcomingOnly(false)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border ${
            !upcomingOnly
              ? 'bg-[#702D38] text-white border-[#8299AC]'
              : 'bg-[#253545] text-[#AAB7C4] border-[#34404D]'
          }`}
        >
          All Events
        </button>
        <button
          type="button"
          onClick={() => setUpcomingOnly(true)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border ${
            upcomingOnly
              ? 'bg-[#702D38] text-white border-[#8299AC]'
              : 'bg-[#253545] text-[#AAB7C4] border-[#34404D]'
          }`}
        >
          Upcoming
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No events found"
          description="Create an event to invite students on your campus."
        />
      ) : (
        <div className="space-y-4">
          {events.map((ev) => {
            const isRegistered = (ev.attendees || []).includes(user?._id);
            return (
              <div
                key={ev._id}
                className="bg-[#253545] border border-[#34404D] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-[#E2E8ED]">{ev.title}</h2>
                    <p className="text-xs text-[#AAB7C4]">
                      Organized by {ev.organizerId?.name || 'Student'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRegisterToggle(ev)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                      isRegistered
                        ? 'bg-[#1D2A38] text-[#DCE8F0]'
                        : 'bg-[#702D38] text-white hover:bg-[#863845]'
                    }`}
                  >
                    {isRegistered ? 'Registered (Leave)' : 'Register'}
                  </button>
                </div>
                <p className="text-sm text-[#AAB7C4]">{ev.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#AAB7C4] pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(ev.startsAt).toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {ev.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {ev.attendees?.length || 0}/{ev.capacity}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
