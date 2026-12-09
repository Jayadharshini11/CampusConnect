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
  ArrowRight,
  CheckCircle2,
  ChevronDown,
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
      title: 'Student Networking',
      desc: 'Discover peers across departments, filter by skills, and build meaningful campus connections.',
    },
    {
      icon: FolderGit2,
      title: 'Project Collaboration',
      desc: 'Publish project ideas, list required skills, and review join requests from motivated students.',
    },
    {
      icon: UsersRound,
      title: 'Team Building',
      desc: 'Form dedicated project teams, assign roles, and collaborate seamlessly with your teammates.',
    },
    {
      icon: Calendar,
      title: 'Campus Events',
      desc: 'Stay updated on hackathons, workshops, and tech talks happening right on your campus.',
    },
    {
      icon: MessageSquare,
      title: 'Real-Time Chat',
      desc: 'Message classmates and teammates instantly with live Socket.IO delivery and notifications.',
    },
    {
      icon: ShieldCheck,
      title: 'College-Scoped & Safe',
      desc: 'Every community is scoped to your college with role-based moderation and privacy controls.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Sign up with your College',
      desc: 'Register using your college code and set up your academic profile in under a minute.',
    },
    {
      step: '02',
      title: 'Showcase Skills & Interests',
      desc: 'Add your tech stack, bio, and interests so peers and project leads can find you.',
    },
    {
      step: '03',
      title: 'Connect, Build & Grow',
      desc: 'Join projects, form teams, attend events, and chat with collaborators in real time.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#211C1A] transition-colors">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-[#FFF8E7]/85 backdrop-blur-md border-b border-[#EADFD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#211C1A]">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B83235] to-[#C9363E] text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </span>
            <span>CampusConnect</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#574B46]">
            <a href="#home" className="hover:text-[#211C1A] transition-colors">
              Home
            </a>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDiscoverOpen((prev) => !prev);
                  setFeaturesOpen(false);
                }}
                className="inline-flex items-center gap-1 hover:text-[#211C1A] transition-colors"
              >
                Discover
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {discoverOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-[#EADFD2] rounded-xl shadow-lg py-1.5 z-40">
                  <Link
                    to="/projects"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <FolderGit2 className="w-4 h-4 text-[#C9363E]" />
                    Projects
                  </Link>
                  <Link
                    to="/teams"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <UsersRound className="w-4 h-4 text-[#C9363E]" />
                    Teams
                  </Link>
                  <Link
                    to="/events"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <Calendar className="w-4 h-4 text-[#C9363E]" />
                    Events
                  </Link>
                  <Link
                    to="/students"
                    onClick={() => setDiscoverOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <Users className="w-4 h-4 text-[#C9363E]" />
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
                className="inline-flex items-center gap-1 hover:text-[#211C1A] transition-colors"
              >
                Features
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {featuresOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-[#EADFD2] rounded-xl shadow-lg py-1.5 z-40">
                  <Link
                    to="/events"
                    onClick={() => setFeaturesOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <Calendar className="w-4 h-4 text-[#C9363E]" />
                    Events
                  </Link>
                  <Link
                    to="/chat"
                    onClick={() => setFeaturesOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <MessageSquare className="w-4 h-4 text-[#C9363E]" />
                    Messages
                  </Link>
                  <Link
                    to="/students"
                    onClick={() => setFeaturesOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#211C1A] hover:bg-[#FFF8E7]"
                  >
                    <Users className="w-4 h-4 text-[#C9363E]" />
                    Explore Students
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/feed"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#C9363E] text-white hover:bg-[#B83235] transition-colors"
                >
                  Go to Feed
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg bg-white border border-[#EADFD2] hover:border-[#C9363E]/40 transition-colors"
                >
                  <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
                  <span className="hidden sm:inline text-xs font-semibold text-[#211C1A]">
                    {user?.name || 'Profile'}
                  </span>
                </Link>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-[#211C1A] hover:text-[#C9363E] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#C9363E] text-white hover:bg-[#B83235] transition-colors"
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

      {/* Features Section */}
      <section
        id="features"
        className="bg-white border-y border-[#EADFD2] py-16 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211C1A]">
              Everything you need to collaborate on campus
            </h2>
            <p className="text-[#574B46] mt-2">
              Purpose-built tools for student networking, project discovery, and team execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-[#FFF8E7]/60 border border-[#EADFD2] rounded-xl p-6 hover:border-[#C9363E]/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FCE8E4] text-[#C9363E] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#211C1A]">{f.title}</h3>
                  <p className="text-sm text-[#574B46] mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How CampusConnect Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#211C1A]">
            How CampusConnect Works
          </h2>
          <p className="text-[#574B46] mt-2">
            Go from idea to active project team in three steps.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-white border border-[#EADFD2] rounded-xl p-6"
            >
              <span className="text-xs font-bold text-[#B83235] tracking-wider">
                STEP {s.step}
              </span>
              <h3 className="text-base font-semibold text-[#211C1A] mt-2">
                {s.title}
              </h3>
              <p className="text-sm text-[#574B46] mt-1.5 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why CampusConnect (About) */}
      <section
        id="about"
        className="bg-white border-t border-[#EADFD2] py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#211C1A]">
              Why CampusConnect?
            </h2>
            <p className="text-[#574B46] mt-3 leading-relaxed">
              Finding reliable teammates shouldn&apos;t require spamming WhatsApp groups.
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
                className="flex items-start gap-3 p-3.5 rounded-lg bg-[#FFF8E7]/70 border border-[#EADFD2]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C9363E] shrink-0 mt-0.5" />
                <span className="text-sm text-[#211C1A]">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FDF1DD] border-t border-[#EADFD2] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#756761]">
          <div className="flex items-center gap-2 font-semibold text-[#211C1A]">
            <GraduationCap className="w-4 h-4 text-[#C9363E]" />
            <span>CampusConnect</span>
          </div>
          <p>© {new Date().getFullYear()} CampusConnect. Built for student collaboration.</p>
        </div>
      </footer>
    </div>
  );
};
