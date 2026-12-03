import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Home,
  Users,
  FolderGit2,
  UsersRound,
  Calendar,
  MessageSquare,
  Bell,
  User,
  Settings,
  LogOut,
  Search,
  ShieldCheck,
  Flag,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { notificationApi, userApi, eventApi } from '../api/services';
import { Avatar } from './UI';

export const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const [suggestedStudents, setSuggestedStudents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  const isAdmin = user?.role === 'college_admin' || user?.role === 'super_admin';

  useEffect(() => {
    let mounted = true;
    const loadSidebarData = async () => {
      try {
        const [notifRes, usersRes, eventsRes] = await Promise.all([
          notificationApi.list({ unreadOnly: 'true', limit: 1 }),
          userApi.list({ limit: 4 }),
          eventApi.list({ upcoming: 'true', limit: 3 }),
        ]);
        if (!mounted) return;
        setUnreadCount(notifRes.data?.data?.pagination?.total || 0);
        const others = (usersRes.data?.data?.items || []).filter(
          (u) => u._id !== user?._id
        );
        setSuggestedStudents(others.slice(0, 3));
        setUpcomingEvents(eventsRes.data?.data?.items || []);
      } catch {
        // Non-blocking sidebar widgets
      }
    };
    loadSidebarData();
    return () => {
      mounted = false;
    };
  }, [user?._id]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/students?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/feed', label: 'Home', icon: Home },
    { to: '/students', label: 'Explore Students', icon: Users },
    { to: '/projects', label: 'Projects', icon: FolderGit2 },
    { to: '/teams', label: 'Teams', icon: UsersRound },
    { to: '/events', label: 'Events', icon: Calendar },
    { to: '/chat', label: 'Messages', icon: MessageSquare },
    { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { to: '/profile', label: 'My Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const adminItems = isAdmin
    ? [
        { to: '/admin', label: 'Admin Dashboard', icon: ShieldCheck },
        { to: '/reports', label: 'Reports', icon: Flag },
      ]
    : [];

  const renderNavLinks = (onClick) => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClick}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FCE8E4] text-[#B83235] font-semibold'
                    : 'text-[#574B46] hover:bg-[#FFF8E7] hover:text-[#211C1A]'
                }`
              }
          >
            <span className="flex items-center gap-3">
              <Icon className="w-4 h-4" />
              {item.label}
            </span>
            {item.badge > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-[#C9363E] text-white">
                {item.badge}
              </span>
            )}
          </NavLink>
        );
      })}

      {adminItems.length > 0 && (
        <div className="pt-3 mt-3 border-t border-[#EADFD2]">
          <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#756761]">
            Administration
          </p>
          {adminItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FCE8E4] text-[#B83235] font-semibold'
                      : 'text-[#574B46] hover:bg-[#FFF8E7] hover:text-[#211C1A]'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      )}

      <div className="pt-3 mt-3 border-t border-[#EADFD2]">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#B83235] hover:bg-[#FCE8E4]/70 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#211C1A]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#FFF8E7]/90 backdrop-blur-md border-b border-[#EADFD2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-[#574B46] hover:bg-[#FDF1DD]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/feed" className="flex items-center gap-2 font-bold text-lg text-[#211C1A]">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B83235] to-[#C9363E] text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </span>
              <span>CampusConnect</span>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden sm:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-[#756761] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search students by name, skill, or department..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#EADFD2] rounded-lg focus:outline-none focus:border-[#C9363E]"
              />
            </div>
          </form>

          <div className="flex items-center gap-3">
            <Link
              to="/notifications"
              className="relative p-2 rounded-lg text-[#574B46] hover:bg-[#FDF1DD] hover:text-[#211C1A]"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C9363E]" />
              )}
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg hover:bg-[#F1F5F9]"
            >
              <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#211C1A] leading-tight">{user?.name}</p>
                <p className="text-[11px] text-[#574B46] capitalize">
                  {user?.role?.replace('_', ' ')}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/30" onClick={() => setMobileOpen(false)}>
          <aside
            className="w-72 h-full bg-white border-r border-[#EADFD2] p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {renderNavLinks(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main 3-Column Layout */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Floating Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 bg-white/95 backdrop-blur-md border border-[#EADFD2] rounded-2xl p-3 shadow-md shadow-[#211C1A]/5">
            {renderNavLinks()}
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-6 space-y-5 min-w-0">
          <Outlet />
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-5">
          <div className="sticky top-20 space-y-5">
            {/* Suggested Students */}
            <div className="bg-white/95 backdrop-blur-md border border-[#EADFD2] rounded-2xl p-4 shadow-sm shadow-[#211C1A]/5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#211C1A]">Students on Campus</h3>
                <Link to="/students" className="text-xs font-medium text-[#C9363E] hover:underline">
                  View all
                </Link>
              </div>
              {suggestedStudents.length === 0 ? (
                <p className="text-xs text-[#574B46]">No other students found yet.</p>
              ) : (
                <div className="space-y-3">
                  {suggestedStudents.map((s) => (
                    <Link
                      key={s._id}
                      to={`/profile/${s._id}`}
                      className="flex items-center gap-2.5 group"
                    >
                      <Avatar name={s.name} src={s.avatarUrl} size="sm" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#211C1A] truncate group-hover:text-[#C9363E]">
                          {s.name}
                        </p>
                        <p className="text-[11px] text-[#574B46] truncate">
                          {s.department || 'Student'}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Events */}
            <div className="bg-white border border-[#EADFD2] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#211C1A]">Upcoming Events</h3>
                <Link to="/events" className="text-xs font-medium text-[#C9363E] hover:underline">
                  See all
                </Link>
              </div>
              {upcomingEvents.length === 0 ? (
                <p className="text-xs text-[#574B46]">No upcoming events scheduled.</p>
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.map((ev) => (
                    <Link
                      key={ev._id}
                      to="/events"
                      className="block p-2.5 rounded-lg bg-[#FFF8E7] border border-[#EADFD2] hover:border-[#C9363E]/40"
                    >
                      <p className="text-xs font-semibold text-[#211C1A] truncate">{ev.title}</p>
                      <p className="text-[11px] text-[#574B46] mt-0.5">
                        {new Date(ev.startsAt).toLocaleDateString()} · {ev.location}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
