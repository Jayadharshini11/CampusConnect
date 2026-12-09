import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import { ArrowRight, FolderGit2, Sparkles, Users } from 'lucide-react';
import studentsCollabImg from '../assets/students-collaborating.jpg';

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

            {/* Right Column: Students Collaborating Illustration */}
            <div className="lg:col-span-6 flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[540px] aspect-[4/3] overflow-hidden rounded-2xl border border-[#EADFD2] shadow-sm bg-[#FFFDF9]"
              >
                <img
                  src={studentsCollabImg}
                  alt="College students collaborating around a laptop"
                  className="w-full h-full object-cover scale-[1.19]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};
