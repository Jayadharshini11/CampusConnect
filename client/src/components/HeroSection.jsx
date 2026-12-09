import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import { ArrowRight, FolderGit2, Users } from 'lucide-react';
import heroPhoto from '../assets/midnight-campus-hero.jpg';

export const HeroSection = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative w-full bg-[#101820] border-b border-[#34404D]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#1D2A38] border border-[#34404D] text-xs font-medium text-[#DCE8F0]"
              >
                <span className="w-2 h-2 rounded-full bg-[#702D38]" />
                <span>University Collaboration Platform</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="text-3xl sm:text-5xl font-bold tracking-tight text-[#E2E8ED] leading-[1.12]"
              >
                Your Campus. Your People.{' '}
                <span className="text-[#DCE8F0]">Your Future.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="text-base sm:text-lg text-[#AAB7C4] max-w-xl leading-relaxed"
              >
                Discover talented students, build meaningful connections, collaborate on projects
                and create opportunities together.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link
                  to="/feed"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#702D38] hover:bg-[#863845] text-white font-semibold text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8299AC]"
                >
                  Explore Community
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D2A38] hover:bg-[#253545] border border-[#34404D] text-[#DCE8F0] font-semibold text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8299AC]"
                >
                  Get Started
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.32 }}
                className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-[#8299AC]"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#8299AC]" />
                  <span>Peer-to-Peer Campus Network</span>
                </div>
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-[#8299AC]" />
                  <span>Project &amp; Team Collaboration</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Realistic University Collaboration Photography */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#34404D] bg-[#1D2A38] shadow-lg"
              >
                <img
                  src={heroPhoto}
                  alt="University students collaborating around a laptop in a modern campus workspace"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101820]/65 via-transparent to-[#101820]/15"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};
