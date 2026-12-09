import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  FolderGit2,
  MessageSquare,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';

const LINE_1_WORDS = ['Your', 'Campus.'];
const LINE_2_WORDS = ['Your', 'Network.'];

const DASHBOARD_FEED = [
  {
    id: 'post-1',
    author: 'Kavya S.',
    meta: 'CSE · Class of 2027',
    initials: 'KS',
    avatarBg: 'bg-sky-100 text-sky-800',
    badge: 'Project Update',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    title: 'Smart Campus Shuttle Tracker',
    body: 'API routes are live. Looking for 1 frontend teammate for the map view.',
    tags: ['React', 'Node.js'],
    action: '2 spots left',
    time: '12m ago',
  },
  {
    id: 'post-2',
    author: 'Arjun R.',
    meta: 'ECE · Class of 2026',
    initials: 'AR',
    avatarBg: 'bg-slate-100 text-slate-700',
    badge: 'Connection',
    badgeClass: 'bg-slate-50 text-slate-600 border-slate-200',
    title: 'Connected with 4 peers in Embedded & IoT',
    body: 'Started a shared hardware lab group for semester mini-projects.',
    tags: ['IoT', 'C++'],
    action: '4 connected',
    time: '45m ago',
  },
  {
    id: 'post-3',
    author: 'Meera N.',
    meta: 'IT · Class of 2027',
    initials: 'MN',
    avatarBg: 'bg-sky-100 text-sky-800',
    badge: 'Campus Event',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    title: 'Weekend Full-Stack Build Sprint',
    body: 'Saturday 10:00 AM · Main Seminar Hall. Bring your laptop & team ideas.',
    tags: ['Hackathon', 'UI/UX'],
    action: '18 going',
    time: '2h ago',
  },
];

export const HeroSection = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative w-full overflow-hidden border-b border-[#EADFD2]"
        style={{
          background: 'linear-gradient(120deg, #FFF8E7, #FDF1DD, #FCE8E4)',
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.08em] uppercase bg-white/85 text-[#B83235] border border-[#EADFD2] shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C9363E]" />
                <span>THE STUDENT NETWORKING PLATFORM</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-[#211C1A] leading-[1.08]">
                <span className="block">
                  {LINE_1_WORDS.map((word, index) => (
                    <motion.span
                      key={`l1-${word}-${index}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block mr-[0.26em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <span className="block">
                  {LINE_2_WORDS.map((word, index) => (
                    <motion.span
                      key={`l2-${word}-${index}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.24 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block mr-[0.26em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="text-base sm:text-lg text-[#574B46] max-w-xl leading-relaxed"
              >
                Connect with talented students, discover exciting projects, build teams and turn
                your campus ideas into reality. Everything your student community needs, in one
                place.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.54 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/feed"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9363E] hover:bg-[#B83235] text-white font-semibold text-sm shadow-sm shadow-[#B83235]/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9363E]"
                  >
                    Explore Community
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#FFF8E7] border border-[#EADFD2] text-[#211C1A] font-semibold text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83235]"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.68 }}
                className="flex flex-wrap items-center gap-6 pt-3 text-xs font-medium text-[#756761]"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#C9363E]" />
                  <span>Peer-to-Peer Campus Network</span>
                </div>
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-[#B83235]" />
                  <span>Live Project &amp; Team Matching</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Clean SaaS Student Community Dashboard Preview */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-[560px] rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Dashboard Top Bar */}
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <span className="text-xs font-semibold text-slate-900">
                      Campus Community Feed
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium">
                    <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                      All Updates
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-slate-500 hover:bg-slate-100 transition-colors">
                      Projects
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-slate-500 hover:bg-slate-100 transition-colors">
                      Events
                    </span>
                  </div>
                </div>

                {/* Staggered Student Feed Items */}
                <div className="divide-y divide-slate-100">
                  {DASHBOARD_FEED.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.25 + idx * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="p-4 hover:bg-sky-50/35 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-full ${item.avatarBg} text-xs font-semibold flex items-center justify-center shrink-0`}
                        >
                          {item.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs font-semibold text-slate-900 truncate">
                                {item.author}
                              </span>
                              <span className="text-[11px] text-slate-500 truncate">
                                {item.meta}
                              </span>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${item.badgeClass}`}
                            >
                              {item.badge}
                            </span>
                          </div>

                          <p className="text-xs font-semibold text-slate-800 mt-1">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                            {item.body}
                          </p>

                          <div className="flex items-center justify-between gap-2 mt-2.5">
                            <div className="flex items-center gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-medium text-slate-700"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500">
                              <span className="font-medium text-sky-700">{item.action}</span>
                              <span>·</span>
                              <span>{item.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Dashboard Footer Summary */}
                <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-600">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <FolderGit2 className="w-3.5 h-3.5 text-sky-600" />
                      <span>18 Active Projects</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <UserPlus className="w-3.5 h-3.5 text-sky-600" />
                      <span>42 Peers Online</span>
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" />
                      <span>3 Events This Week</span>
                    </span>
                  </div>
                  <Link
                    to="/feed"
                    className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-800 transition-colors"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>Open Feed</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};
