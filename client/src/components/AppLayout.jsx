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
  PanelLeftClose,
  PanelLeftOpen,
  MoreHorizontal,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { notificationApi, userApi, eventApi } from '../api/services';
import { Avatar } from './UI';

export const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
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

  const navGroups = [
    {
      title: 'CAMPUS',
      items: [
        { to: '/feed', label: 'Home', icon: Home },
        { to: '/students', label: 'Explore Students', icon: Users },
      ],
    },
    {
      title: 'COLLABORATE',
      items: [
        { to: '/projects', label: 'Projects', icon: FolderGit2 },
        { to: '/teams', label: 'Teams', icon: UsersRound },
        { to: '/events', label: 'Events', icon: Calendar },
      ],
    },
    {
      title: 'COMMUNICATION',
      items: [
        { to: '/chat', label: 'Messages', icon: MessageSquare },
        { to: '/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
      ],
    },
  ];

  const accountItems = [
    { to: '/profile', label: 'Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const adminItems = isAdmin
    ? [
        { to: '/admin', label: 'Admin Dashboard', icon: ShieldCheck },
        { to: '/reports', label: 'Reports', icon: Flag },
      ]
    : [];

  const renderNavLink = (item, isCollapsed, onClick) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={onClick}
        title={isCollapsed ? item.label : undefined}
        aria-label={item.label}
        className={({ isActive }) =>
          `group relative flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-3'
          } py-2 rounded-lg text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9363E] ${
            isActive
              ? 'bg-[#FCE8E4] text-[#B83235] font-semibold'
              : 'text-[#574B46] hover:bg-[#FFF8E7] hover:text-[#211C1A]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-[#C9363E]' : 'text-[#574B46] group-hover:text-[#211C1A]'
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </span>
            {item.badge > 0 &&
              (isCollapsed ? (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C9363E]" />
              ) : (
                <span className="px-1.5 py-0.5 text-[11px] font-semibold rounded-full bg-[#C9363E] text-white leading-none">
                  {item.badge}
                </span>
              ))}
            {isCollapsed && (
              <span className="pointer-events-none hidden lg:group-hover:block absolute left-full ml-2.5 px-2.5 py-1 rounded-md bg-[#211C1A] text-white text-xs font-medium whitespace-nowrap shadow-md z-50">
                {item.label}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  const renderSidebarContent = (isCollapsed = false, onClick) => (
    <div className="flex flex-col justify-between h-full gap-4">
      <div className="space-y-4 overflow-y-auto pr-0.5">
        {/* Collapse Toggle (Desktop / Tablet) */}
        {!onClick && (
          <div
            className={`flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between px-1'
            }`}
          >
            {!isCollapsed && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7B75]">
                Navigation
              </span>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-[#574B46] hover:bg-[#FFF8E7] hover:text-[#211C1A] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9363E]"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>
        )}

        {/* Grouped Navigation */}
        <nav aria-label="Primary navigation" className="space-y-4">
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              {!isCollapsed ? (
                <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#8C7B75]">
                  {group.title}
                </p>
              ) : (
                <div className="mx-2 border-t border-[#EADFD2]/70" />
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => renderNavLink(item, isCollapsed, onClick))}
              </div>
            </div>
          ))}

          {adminItems.length > 0 && (
            <div className="space-y-1 pt-2 border-t border-[#EADFD2]">
              {!isCollapsed && (
                <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#8C7B75]">
                  ADMINISTRATION
                </p>
              )}
              <div className="space-y-0.5">
                {adminItems.map((item) => renderNavLink(item, isCollapsed, onClick))}
              </div>
            </div>
          )}
        </nav>
      </div>

      {/* Bottom Account Section */}
      <div className="pt-3 border-t border-[#EADFD2] space-y-1">
        {!isCollapsed && (
          <div className="flex items-center gap-2.5 px-2.5 py-2 mb-1 rounded-lg bg-[#FFF8E7]/70 border border-[#EADFD2]/70">
            <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#211C1A] truncate">{user?.name}</p>
              <p className="text-[11px] text-[#756761] truncate">
                {user?.department || user?.role?.replace('_', ' ')}
              </p>
            </div>
          </div>
        )}
        {accountItems.map((item) => renderNavLink(item, isCollapsed, onClick))}
        <button
          type="button"
          onClick={handleLogout}
          title={isCollapsed ? 'Logout' : undefined}
          aria-label="Logout"
          className={`group relative w-full flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
          } py-2 rounded-lg text-[13px] font-medium text-[#B83235] hover:bg-[#FCE8E4]/70 transition-colors focus-visible:outline-2 focus-visible:outline-[#C9363E]`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>Logout</span>}
          {isCollapsed && (
            <span className="pointer-events-none hidden lg:group-hover:block absolute left-full ml-2.5 px-2.5 py-1 rounded-md bg-[#211C1A] text-white text-xs font-medium whitespace-nowrap shadow-md z-50">
              Logout
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#211C1A]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#FFF8E7]/90 backdrop-blur-md border-b border-[#EADFD2]">
        <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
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

      {/* Mobile Drawer (More Menu) */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/30" onClick={() => setMobileOpen(false)}>
          <aside
            className="w-72 h-full bg-white border-r border-[#EADFD2] p-4 overflow-y-auto pb-20"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent(false, () => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main 3-Column Layout */}
      <div
        className={`w-full px-4 sm:px-6 pt-5 pb-20 md:pb-6 grid grid-cols-1 gap-6 ${
          collapsed
            ? 'md:grid-cols-[72px_minmax(0,1fr)] lg:grid-cols-[72px_minmax(0,1fr)_300px]'
            : 'md:grid-cols-[224px_minmax(0,1fr)] lg:grid-cols-[236px_minmax(0,1fr)_300px]'
        }`}
      >
        {/* Tablet & Desktop Collapsible Floating Sidebar */}
        <aside className="hidden md:block">
          <div className="sticky top-20 h-[calc(100vh-6rem)] bg-white border border-[#EADFD2] rounded-xl p-2.5 shadow-sm shadow-[#211C1A]/5 transition-all">
            {renderSidebarContent(collapsed)}
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-5 min-w-0">
          <Outlet />
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block space-y-5">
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

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EADFD2] px-2 py-1.5 flex items-center justify-around"
      >
        {[
          { to: '/feed', label: 'Home', icon: Home },
          { to: '/students', label: 'Students', icon: Users },
          { to: '/projects', label: 'Projects', icon: FolderGit2 },
          { to: '/chat', label: 'Messages', icon: MessageSquare },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                  isActive ? 'text-[#C9363E] font-semibold' : 'text-[#574B46]'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="More navigation options"
          className="relative flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#574B46]"
        >
          <MoreHorizontal className="w-4 h-4" />
          <span>More</span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#C9363E]" />
          )}
        </button>
      </nav>
    </div>
  );
};
