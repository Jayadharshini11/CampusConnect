import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import {
  ArrowRight,
  Bell,
  Code2,
  Cpu,
  FolderGit2,
  Palette,
  Sparkles,
  Users,
} from 'lucide-react';

const LINE_1_WORDS = ['Your', 'Campus.'];
const LINE_2_WORDS = ['Your', 'Network.'];

const STUDENT_NODES = [
  {
    id: 'aarav',
    name: 'Aarav Mehta',
    role: 'CS · Junior',
    initials: 'AM',
    avatarClass: 'from-[#B83235] to-[#E76F70]',
    skills: ['React.js', 'Node.js'],
    position: 'top-3 left-2 sm:top-4 sm:left-4',
    floatDuration: 5.2,
    floatDelay: 0,
    delay: 0.25,
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    role: 'AI & Data · Senior',
    initials: 'PN',
    avatarClass: 'from-[#C9363E] to-[#B83235]',
    skills: ['Artificial Intelligence', 'Python'],
    position: 'top-2 right-2 sm:top-6 sm:right-3',
    floatDuration: 6.1,
    floatDelay: 0.6,
    delay: 0.38,
  },
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    role: 'Design · Sophomore',
    initials: 'RK',
    avatarClass: 'from-[#E76F70] to-[#C9363E]',
    skills: ['UI/UX', 'React.js'],
    position: 'bottom-16 left-2 sm:bottom-14 sm:left-3',
    floatDuration: 5.8,
    floatDelay: 0.3,
    delay: 0.5,
  },
  {
    id: 'maya',
    name: 'Maya Lin',
    role: 'Systems · Senior',
    initials: 'ML',
    avatarClass: 'from-[#211C1A] to-[#574B46]',
    skills: ['Python', 'Node.js'],
    position: 'bottom-3 right-2 sm:bottom-5 sm:right-4',
    floatDuration: 6.6,
    floatDelay: 0.9,
    delay: 0.62,
  },
];

const FLOATING_BADGES = [
  {
    label: 'React.js',
    icon: Code2,
    className: 'top-[42%] left-2 sm:left-2',
    duration: 4.8,
  },
  {
    label: 'Python',
    icon: Cpu,
    className: 'top-[36%] right-2 sm:right-2',
    duration: 5.4,
  },
  {
    label: 'UI/UX',
    icon: Palette,
    className: 'bottom-[34%] right-8 sm:right-10',
    duration: 5.0,
  },
];

const CONNECTION_PATHS = [
  { id: 'c1', d: 'M 110 85 Q 190 140 250 210', delay: 0.2 },
  { id: 'c2', d: 'M 390 85 Q 310 140 250 210', delay: 0.35 },
  { id: 'c3', d: 'M 105 330 Q 185 270 250 210', delay: 0.5 },
  { id: 'c4', d: 'M 395 340 Q 320 280 250 210', delay: 0.65 },
  { id: 'c5', d: 'M 110 85 Q 250 55 390 85', delay: 0.8 },
  { id: 'c6', d: 'M 105 330 Q 250 375 395 340', delay: 0.95 },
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
        {/* Subtle blurred red-tinted & warm cream orbs */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: [0, 22, -12, 0],
            y: [0, -16, 12, 0],
            scale: [1, 1.05, 0.98, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 -left-20 h-96 w-96 rounded-full bg-[#E76F70]/15 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{
            x: [0, -24, 14, 0],
            y: [0, 18, -14, 0],
            scale: [1, 0.96, 1.04, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 -right-20 h-[26rem] w-[26rem] rounded-full bg-[#C9363E]/10 blur-3xl"
        />

        {/* Very light decorative dot pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(184, 50, 53, 0.14) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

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

            {/* Right Column: Interactive Student Network Visualization */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] h-[420px] sm:h-[450px] rounded-3xl bg-white/80 border border-[#EADFD2] shadow-xl shadow-[#211C1A]/5 backdrop-blur-md overflow-hidden">
                {/* Subtle decorative geometric rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-dashed border-[#EADFD2]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-[#EADFD2]/60"
                />

                {/* Animated SVG Connection Lines */}
                <svg
                  viewBox="0 0 500 420"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cc-warm-line" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#B83235" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#E76F70" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>
                  {CONNECTION_PATHS.map((path) => (
                    <g key={path.id}>
                      <motion.path
                        d={path.d}
                        fill="none"
                        stroke="url(#cc-warm-line)"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.1, delay: path.delay, ease: 'easeOut' }}
                      />
                      <motion.path
                        d={path.d}
                        fill="none"
                        stroke="#C9363E"
                        strokeWidth="2"
                        strokeDasharray="6 14"
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: 40, opacity: 0.2 }}
                        animate={{ strokeDashoffset: 0, opacity: [0.2, 0.7, 0.2] }}
                        transition={{
                          duration: 3.5,
                          repeat: Infinity,
                          ease: 'linear',
                          delay: path.delay,
                        }}
                      />
                    </g>
                  ))}
                </svg>

                {/* Central Glowing Network Node */}
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.7, 0.35] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 -m-3 rounded-full bg-[#E76F70]/35 blur-md"
                  />
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B83235] via-[#C9363E] to-[#E76F70] text-white flex items-center justify-center shadow-lg shadow-[#B83235]/25 border border-white/40">
                    <Users className="w-7 h-7" />
                  </div>
                  <span className="mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#211C1A] border border-[#EADFD2] shadow-xs">
                    Campus Hub
                  </span>
                </motion.div>

                {/* Floating Student Profile Cards */}
                {STUDENT_NODES.map((student) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: student.delay }}
                    className={`absolute ${student.position} z-20`}
                  >
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: student.floatDuration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: student.floatDelay,
                      }}
                      className="w-[172px] sm:w-[190px] rounded-2xl bg-white border border-[#EADFD2] p-3 shadow-md shadow-[#211C1A]/5"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-full bg-gradient-to-br ${student.avatarClass} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                        >
                          {student.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#211C1A] truncate">
                            {student.name}
                          </p>
                          <p className="text-[11px] text-[#756761] truncate">{student.role}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {student.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#FFF8E7] text-[#574B46] border border-[#EADFD2]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}

                {/* Floating Project Collaboration Card */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.75 }}
                  className="hidden sm:block absolute bottom-3 left-4 z-20"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-[#EADFD2] shadow-sm"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FCE8E4] text-[#B83235] flex items-center justify-center">
                      <FolderGit2 className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold text-[#211C1A]">AI Study Buddy</p>
                      <p className="text-[10px] text-[#756761]">4/5 collaborators active</p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Floating Notification Indicator */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.85 }}
                  className="absolute top-[22%] left-1/2 -translate-x-1/2 z-20"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EADFD2] shadow-xs text-[11px] font-medium text-[#211C1A]"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E76F70] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9363E]" />
                    </span>
                    <Bell className="w-3 h-3 text-[#C9363E]" />
                    <span>2 new team invites</span>
                  </motion.div>
                </motion.div>

                {/* Floating Skill Badges */}
                {FLOATING_BADGES.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.label}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.45, delay: 0.7 }}
                      className={`hidden sm:flex absolute ${badge.className} z-10`}
                    >
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: badge.duration,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#EADFD2] shadow-xs text-[11px] font-semibold text-[#211C1A]"
                      >
                        <Icon className="w-3 h-3 text-[#C9363E]" />
                        <span>{badge.label}</span>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};
