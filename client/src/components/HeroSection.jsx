import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import { ArrowRight, FolderGit2, Sparkles, Users } from 'lucide-react';

const LINE_1_WORDS = ['Your', 'Campus.'];
const LINE_2_WORDS = ['Your', 'Network.'];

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

            {/* Right Column: Minimal Flat-Vector Collaboration Illustration */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-[560px] rounded-2xl bg-[#FFFDF9]/95 border border-[#EADFD2] shadow-sm p-4 sm:p-6"
              >
                <svg
                  viewBox="0 0 540 400"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Three college students collaborating around a laptop"
                >
                  {/* Soft backdrop arch */}
                  <rect x="20" y="18" width="500" height="364" rx="20" fill="#FFF8E7" />
                  <ellipse cx="270" cy="340" rx="215" ry="22" fill="#F3E6D6" />

                  {/* Subtle floating idea bubble (top-right) */}
                  <motion.g
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <rect
                      x="338"
                      y="42"
                      width="132"
                      height="44"
                      rx="12"
                      fill="#FFFFFF"
                      stroke="#EADFD2"
                      strokeWidth="1.5"
                    />
                    <circle cx="358" cy="64" r="9" fill="#DBEAFE" />
                    <path
                      d="M358 59v5l3 2"
                      stroke="#2563EB"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect x="374" y="57" width="76" height="5" rx="2.5" fill="#211C1A" />
                    <rect x="374" y="67" width="52" height="4" rx="2" fill="#8C7B75" />
                  </motion.g>

                  {/* Subtle floating project note badge (top-left) */}
                  <motion.g
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  >
                    <rect
                      x="58"
                      y="52"
                      width="116"
                      height="38"
                      rx="10"
                      fill="#FFFFFF"
                      stroke="#EADFD2"
                      strokeWidth="1.5"
                    />
                    <circle cx="76" cy="71" r="7" fill="#FCE8E4" />
                    <circle cx="76" cy="71" r="3" fill="#C9363E" />
                    <rect x="90" y="65" width="66" height="5" rx="2.5" fill="#211C1A" />
                    <rect x="90" y="74" width="44" height="4" rx="2" fill="#8C7B75" />
                  </motion.g>

                  {/* Student 3 (Left, standing with notebook sharing ideas) */}
                  <g>
                    {/* Legs / lower body behind desk */}
                    <rect x="104" y="218" width="52" height="72" rx="12" fill="#334155" />
                    {/* Torso - Baby Blue sweater */}
                    <path
                      d="M94 156c0-14 11-24 26-24h20c15 0 26 10 26 24v64H94v-64z"
                      fill="#93C5FD"
                    />
                    {/* Collar */}
                    <path d="M118 132l12 10 12-10" fill="#FFFFFF" />
                    {/* Head & Hair */}
                    <circle cx="130" cy="106" r="21" fill="#F2C6A0" />
                    <path
                      d="M109 104c0-14 10-24 22-24 13 0 22 9 22 22-4-7-12-10-22-10-10 0-18 4-22 12z"
                      fill="#211C1A"
                    />
                    {/* Arm holding notebook */}
                    <path
                      d="M156 164l24 24c4 4 3 10-2 13l-14 6"
                      stroke="#93C5FD"
                      strokeWidth="14"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Open Notebook */}
                    <rect
                      x="156"
                      y="174"
                      width="42"
                      height="32"
                      rx="4"
                      transform="rotate(-10 156 174)"
                      fill="#FFFFFF"
                      stroke="#CBD5E1"
                      strokeWidth="1.5"
                    />
                    <line x1="164" y1="184" x2="188" y2="180" stroke="#C9363E" strokeWidth="2" />
                    <line x1="165" y1="191" x2="186" y2="188" stroke="#94A3B8" strokeWidth="1.5" />
                  </g>

                  {/* Student 2 (Right, leaning in & discussing an idea) */}
                  <g>
                    {/* Chair back */}
                    <rect x="382" y="196" width="50" height="84" rx="12" fill="#EADFD2" />
                    {/* Torso - Soft Beige cardigan */}
                    <path
                      d="M366 164c0-14 11-24 26-24h20c15 0 26 10 26 24v64h-72v-64z"
                      fill="#F5E6D3"
                    />
                    <path d="M392 140h20v88h-20z" fill="#FFFFFF" />
                    {/* Head & Hair */}
                    <circle cx="402" cy="112" r="21" fill="#E6B089" />
                    <path
                      d="M380 112c0-15 10-26 23-26s23 11 23 26c0 6-2 11-4 14-3-10-10-16-19-16s-16 6-23 2z"
                      fill="#211C1A"
                    />
                    {/* Expressive discussion arm pointing toward laptop */}
                    <path
                      d="M372 170l-34 18"
                      stroke="#F5E6D3"
                      strokeWidth="14"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle cx="335" cy="189" r="6" fill="#E6B089" />
                  </g>

                  {/* Student 1 (Center, seated working on the laptop) */}
                  <g>
                    {/* Torso - CampusConnect Red hoodie */}
                    <path
                      d="M224 156c0-15 12-26 27-26h28c15 0 27 11 27 26v72h-82v-72z"
                      fill="#C9363E"
                    />
                    {/* Hoodie strings */}
                    <line x1="258" y1="142" x2="258" y2="162" stroke="#FFFFFF" strokeWidth="2" />
                    <line x1="272" y1="142" x2="272" y2="162" stroke="#FFFFFF" strokeWidth="2" />
                    {/* Head & Hair */}
                    <circle cx="265" cy="104" r="22" fill="#F2C6A0" />
                    <path
                      d="M242 102c0-14 10-25 23-25 14 0 24 10 24 25-4-8-13-11-24-11-11 0-19 4-23 11z"
                      fill="#211C1A"
                    />
                    {/* Subtle hand typing movement */}
                    <motion.g
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <path
                        d="M232 178l16 32"
                        stroke="#B83235"
                        strokeWidth="13"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M298 178l-16 32"
                        stroke="#B83235"
                        strokeWidth="13"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <circle cx="250" cy="212" r="5.5" fill="#F2C6A0" />
                      <circle cx="280" cy="212" r="5.5" fill="#F2C6A0" />
                    </motion.g>
                  </g>

                  {/* Desk Surface */}
                  <rect x="74" y="226" width="392" height="16" rx="8" fill="#E5D3BE" />
                  {/* Desk Legs */}
                  <rect x="98" y="242" width="12" height="92" rx="4" fill="#CBB39B" />
                  <rect x="430" y="242" width="12" height="92" rx="4" fill="#CBB39B" />

                  {/* Open Laptop on Desk */}
                  <g>
                    {/* Laptop Screen */}
                    <rect
                      x="222"
                      y="174"
                      width="86"
                      height="52"
                      rx="6"
                      fill="#1E293B"
                    />
                    <rect x="227" y="179" width="76" height="42" rx="3" fill="#F8FAFC" />
                    {/* UI lines on laptop screen */}
                    <rect x="233" y="185" width="34" height="5" rx="2" fill="#93C5FD" />
                    <rect x="233" y="194" width="60" height="4" rx="2" fill="#CBD5E1" />
                    <rect x="233" y="202" width="48" height="4" rx="2" fill="#CBD5E1" />
                    <rect x="233" y="210" width="24" height="6" rx="2" fill="#C9363E" />
                    {/* Laptop Base */}
                    <path d="M210 226h110l-6 6h-98l-6-6z" fill="#94A3B8" />
                  </g>

                  {/* Stacked Books (Left on Desk) */}
                  <g>
                    <rect x="104" y="214" width="54" height="12" rx="3" fill="#93C5FD" />
                    <rect x="108" y="202" width="46" height="12" rx="3" fill="#C9363E" />
                    <rect x="112" y="206" width="26" height="3" rx="1.5" fill="#FFFFFF" opacity="0.8" />
                  </g>

                  {/* Coffee Cup with subtle steam (Right of Laptop) */}
                  <g>
                    <rect x="342" y="206" width="20" height="20" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <path
                      d="M362 210c5 0 5 10 0 10"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                      fill="none"
                    />
                    <motion.path
                      d="M349 201c0-4 4-5 3-9"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                      animate={{ opacity: [0.3, 0.8, 0.3], y: [0, -3, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>

                  {/* Small Potted Plant (Far Right on Desk) */}
                  <g>
                    <path d="M404 204h24l-4 22h-16l-4-22z" fill="#E76F70" />
                    <path
                      d="M416 204c-2-12-10-18-16-16 2 8 8 14 16 16z"
                      fill="#15803D"
                      opacity="0.85"
                    />
                    <path
                      d="M416 204c2-14 10-20 16-17-2 9-8 15-16 17z"
                      fill="#16A34A"
                      opacity="0.9"
                    />
                    <path
                      d="M416 204c0-14 0-22 3-26 3 6 3 16-3 26z"
                      fill="#22C55E"
                    />
                  </g>
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};
