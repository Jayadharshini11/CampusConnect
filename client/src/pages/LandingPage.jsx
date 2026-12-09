import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  FolderGit2,
  UsersRound,
  Calendar,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { HeroSection } from '../components/HeroSection';
import { Avatar } from '../components/UI';

export const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);

  const features = [
    {
      icon: Users,
      title: 'Discover Students',
      desc: 'Find peers across departments, filter by skills and collaboration intent, and build your campus network.',
    },
    {
      icon: FolderGit2,
      title: 'Project Collaboration',
      desc: 'Publish project ideas, list required tech stacks, and manage join requests from motivated students.',
    },
    {
      icon: UsersRound,
      title: 'Team Building',
      desc: 'Form dedicated project teams, assign roles, and coordinate milestones together.',
    },
    {
      icon: Calendar,
      title: 'Campus Events',
      desc: 'Discover hackathons, workshops, and tech talks happening across your university.',
    },
    {
      icon: MessageSquare,
      title: 'Real-Time Messaging',
      desc: 'Connect instantly with classmates and teammates using live Socket.IO chat and notifications.',
    },
    {
      icon: ShieldCheck,
      title: 'College-Scoped & Safe',
      desc: 'Verified university communities with role-based moderation and privacy controls.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Create your student profile',
      desc: 'Register with your Tamil Nadu college, branch, degree, and core technical skills.',
    },
    {
      step: '02',
      title: 'Discover peers & projects',
      desc: 'Search students by department or skill, or browse active campus projects looking for teammates.',
    },
    {
      step: '03',
      title: 'Collaborate & ship together',
      desc: 'Send join requests, form teams, attend campus events, and message collaborators in real time.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#101820] text-[#E2E8ED]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-[#101820]/95 backdrop-blur-md border-b border-[#34404D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#E2E8ED]">
            <span className="w-8 h-8 rounded-lg bg-[#702D38] text-white flex items-center justify-center border border-[#8299AC]/25">
              <GraduationCap className="w-5 h-5" />
            </span>
            <span>CampusConnect</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#AAB7C4]">
            <a href="#home" className="hover:text-[#E2E8ED] transition-colors">
              Home
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDiscoverOpen((prev) => !prev);
                  setFeaturesOpen(false);
                }}
                className="inline-flex items-center gap-1 hover:text-[#E2E8ED] transition-colors"
              >
                Discover
                <ChevronDown className="w-3.5 h-3.5 text-[#8299AC]" />
              </button>
              {discoverOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-[#1D2A38] border border-[#34404D] rounded-xl shadow-lg py-1.5 z-40">
                  <Link
                    to="/projects"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <FolderGit2 className="w-4 h-4 text-[#8299AC]" />
                    Projects
                  </Link>
                  <Link
                    to="/teams"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <UsersRound className="w-4 h-4 text-[#8299AC]" />
                    Teams
                  </Link>
                  <Link
                    to="/events"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <Calendar className="w-4 h-4 text-[#8299AC]" />
                    Events
                  </Link>
                  <Link
                    to="/students"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <Users className="w-4 h-4 text-[#8299AC]" />
                    Students
                  </Link>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setFeaturesOpen((prev) => !prev);
                  setDiscoverOpen(false);
                }}
                className="inline-flex items-center gap-1 hover:text-[#E2E8ED] transition-colors"
              >
                Features
                <ChevronDown className="w-3.5 h-3.5 text-[#8299AC]" />
              </button>
              {featuresOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-[#1D2A38] border border-[#34404D] rounded-xl shadow-lg py-1.5 z-40">
                  <Link
                    to="/events"
                    onClick={() => setFeaturesOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <Calendar className="w-4 h-4 text-[#8299AC]" />
                    Events
                  </Link>
                  <Link
                    to="/chat"
                    onClick={() => setFeaturesOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <MessageSquare className="w-4 h-4 text-[#8299AC]" />
                    Messages
                  </Link>
                  <Link
                    to="/students"
                    onClick={() => setFeaturesOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#E2E8ED] hover:bg-[#253545]"
                  >
                    <Users className="w-4 h-4 text-[#8299AC]" />
                    Explore Students
                  </Link>
                </div>
              )}
            </div>

            <a href="#about" className="hover:text-[#E2E8ED] transition-colors">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/feed"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#702D38] text-white hover:bg-[#863845] transition-colors"
                >
                  Go to Feed
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg bg-[#1D2A38] border border-[#34404D] hover:border-[#8299AC] transition-colors"
                >
                  <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
                  <span className="hidden sm:inline text-xs font-semibold text-[#E2E8ED]">
                    {user?.name || 'Profile'}
                  </span>
                </Link>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-medium text-[#DCE8F0] hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#702D38] text-white hover:bg-[#863845] transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* Student Community & Features Showcase */}
      <section id="features" className="bg-[#1D2A38] border-b border-[#34404D] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8299AC]">
              Student Community Showcase
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#E2E8ED] mt-1.5">
              Everything you need to collaborate on campus
            </h2>
            <p className="text-[#AAB7C4] mt-2">
              Purpose-built tools for student networking, project discovery, team building, and campus events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-[#253545] border border-[#34404D] rounded-xl p-6 hover:border-[#8299AC]/70 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1D2A38] border border-[#34404D] text-[#8299AC] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#E2E8ED]">{f.title}</h3>
                  <p className="text-sm text-[#AAB7C4] mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How CampusConnect Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8299AC]">
            Simple Workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E2E8ED] mt-1.5">
            How CampusConnect Works
          </h2>
          <p className="text-[#AAB7C4] mt-2">
            Go from idea to active project team in three steps.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-[#253545] border border-[#34404D] rounded-xl p-6"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#702D38]/30 border border-[#702D38] text-xs font-bold text-[#DCE8F0] tracking-wider">
                STEP {s.step}
              </span>
              <h3 className="text-base font-semibold text-[#E2E8ED] mt-3">{s.title}</h3>
              <p className="text-sm text-[#AAB7C4] mt-1.5 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About & Final CTA */}
      <section id="about" className="bg-[#1D2A38] border-t border-[#34404D] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#E2E8ED]">
                Why CampusConnect?
              </h2>
              <p className="text-[#AAB7C4] mt-3 leading-relaxed">
                Finding reliable teammates shouldn&apos;t require spamming group chats.
                CampusConnect gives every college a structured, searchable space where students
                connect by real skills, ship projects, and build their portfolio.
              </p>
            </div>
            <div className="space-y-3">
              {[
                'Verified college-scoped communities with zero cross-campus noise',
                'Structured project join requests and team role management',
                'Instant Socket.IO messaging and real-time notifications',
                'Built-in moderation and college admin analytics',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#253545] border border-[#34404D]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#8299AC] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#E2E8ED]">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Final Registration CTA */}
          <div className="bg-[#253545] border border-[#34404D] rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[#E2E8ED]">
                Ready to connect with your campus?
              </h3>
              <p className="text-sm text-[#AAB7C4] mt-1">
                Join students across Tamil Nadu building projects, teams, and opportunities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#702D38] hover:bg-[#863845] text-white text-sm font-semibold transition-colors"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-xl bg-[#1D2A38] hover:bg-[#101820] border border-[#34404D] text-[#DCE8F0] text-sm font-semibold transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#101820] border-t border-[#34404D] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#AAB7C4]">
          <div className="flex items-center gap-2 font-semibold text-[#E2E8ED]">
            <GraduationCap className="w-4 h-4 text-[#8299AC]" />
            <span>CampusConnect</span>
          </div>
          <p>© {new Date().getFullYear()} CampusConnect. Built for university collaboration.</p>
        </div>
      </footer>
    </div>
  );
};
