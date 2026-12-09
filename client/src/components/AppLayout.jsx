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
          } py-2 rounded-lg text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8299AC] ${
            isActive
              ? 'bg-[#702D38] text-white font-semibold'
              : 'text-[#AAB7C4] hover:bg-[#1D2A38] hover:text-[#E2E8ED]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-[#DCE8F0]' : 'text-[#8299AC] group-hover:text-[#DCE8F0]'
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </span>
            {item.badge > 0 &&
              (isCollapsed ? (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DCE8F0]" />
              ) : (
                <span className="px-1.5 py-0.5 text-[11px] font-semibold rounded-md bg-[#1D2A38] text-[#DCE8F0] border border-[#34404D] leading-none">
                  {item.badge}
                </span>
              ))}
            {isCollapsed && (
              <span className="pointer-events-none hidden lg:group-hover:block absolute left-full ml-2.5 px-2.5 py-1 rounded-md bg-[#101820] border border-[#34404D] text-[#E2E8ED] text-xs font-medium whitespace-nowrap shadow-md z-50">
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
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8299AC]">
                Navigation
              </span>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-[#8299AC] hover:bg-[#1D2A38] hover:text-[#E2E8ED] transition-colors focus-visible:outline-2 focus-visible:outline-[#8299AC]"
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
                <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#8299AC]">
                  {group.title}
                </p>
              ) : (
                <div className="mx-2 border-t border-[#34404D]" />
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => renderNavLink(item, isCollapsed, onClick))}
              </div>
            </div>
          ))}

          {adminItems.length > 0 && (
            <div className="space-y-1 pt-2 border-t border-[#34404D]">
              {!isCollapsed && (
                <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#8299AC]">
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
      <div className="pt-3 border-t border-[#34404D] space-y-1">
        {!isCollapsed && (
          <div className="flex items-center gap-2.5 px-2.5 py-2 mb-1 rounded-lg bg-[#1D2A38] border border-[#34404D]">
            <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#E2E8ED] truncate">{user?.name}</p>
              <p className="text-[11px] text-[#AAB7C4] truncate">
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
          } py-2 rounded-lg text-[13px] font-medium text-[#DCE8F0] hover:bg-[#702D38]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#8299AC]`}
        >
          <LogOut className="w-4 h-4 shrink-0 text-[#8299AC]" />
          {!isCollapsed && <span>Logout</span>}
          {isCollapsed && (
            <span className="pointer-events-none hidden lg:group-hover:block absolute left-full ml-2.5 px-2.5 py-1 rounded-md bg-[#101820] border border-[#34404D] text-[#E2E8ED] text-xs font-medium whitespace-nowrap shadow-md z-50">
              Logout
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#101820] text-[#E2E8ED]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#1D2A38]/95 backdrop-blur-md border-b border-[#34404D]">
        <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-[#8299AC] hover:bg-[#253545] hover:text-[#E2E8ED]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/feed" className="flex items-center gap-2 font-bold text-lg text-[#E2E8ED]">
              <span className="w-8 h-8 rounded-lg bg-[#702D38] text-white flex items-center justify-center border border-[#8299AC]/20">
                <GraduationCap className="w-5 h-5" />
              </span>
              <span>CampusConnect</span>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden sm:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-[#8299AC] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search students by name, skill, or department..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#101820] text-[#E2E8ED] placeholder:text-[#8299AC]/70 border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
              />
            </div>
          </form>

          <div className="flex items-center gap-3">
            <Link
              to="/notifications"
              className="relative p-2 rounded-lg text-[#8299AC] hover:bg-[#253545] hover:text-[#E2E8ED]"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#702D38] ring-2 ring-[#1D2A38]" />
              )}
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg hover:bg-[#253545] transition-colors"
            >
              <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#E2E8ED] leading-tight">{user?.name}</p>
                <p className="text-[11px] text-[#AAB7C4] capitalize">
                  {user?.role?.replace('_', ' ')}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (More Menu) */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setMobileOpen(false)}>
          <aside
            className="w-72 h-full bg-[#1D2A38] border-r border-[#34404D] p-4 overflow-y-auto pb-20"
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
          <div className="sticky top-20 h-[calc(100vh-6rem)] bg-[#1D2A38] border border-[#34404D] rounded-xl p-2.5 shadow-sm transition-all">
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
            <div className="bg-[#253545] border border-[#34404D] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#E2E8ED]">Students on Campus</h3>
                <Link to="/students" className="text-xs font-medium text-[#8299AC] hover:text-[#DCE8F0]">
                  View all
                </Link>
              </div>
              {suggestedStudents.length === 0 ? (
                <p className="text-xs text-[#AAB7C4]">No other students found yet.</p>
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
                        <p className="text-xs font-semibold text-[#E2E8ED] truncate group-hover:text-[#DCE8F0]">
                          {s.name}
                        </p>
                        <p className="text-[11px] text-[#AAB7C4] truncate">
                          {s.department || 'Student'}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Events */}
            <div className="bg-[#253545] border border-[#34404D] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#E2E8ED]">Upcoming Events</h3>
                <Link to="/events" className="text-xs font-medium text-[#8299AC] hover:text-[#DCE8F0]">
                  See all
                </Link>
              </div>
              {upcomingEvents.length === 0 ? (
                <p className="text-xs text-[#AAB7C4]">No upcoming events scheduled.</p>
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.map((ev) => (
                    <Link
                      key={ev._id}
                      to="/events"
                      className="block p-2.5 rounded-lg bg-[#1D2A38] border border-[#34404D] hover:border-[#8299AC]/60 transition-colors"
                    >
                      <p className="text-xs font-semibold text-[#E2E8ED] truncate">{ev.title}</p>
                      <p className="text-[11px] text-[#AAB7C4] mt-0.5">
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
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#1D2A38]/95 backdrop-blur-md border-t border-[#34404D] px-2 py-1.5 flex items-center justify-around"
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
                  isActive ? 'text-[#DCE8F0] bg-[#702D38]' : 'text-[#8299AC]'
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
          className="relative flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#8299AC]"
        >
          <MoreHorizontal className="w-4 h-4" />
          <span>More</span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#DCE8F0]" />
          )}
        </button>
      </nav>
    </div>
  );
};
