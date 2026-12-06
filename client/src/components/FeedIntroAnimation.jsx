import { useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Laptop, MessageCircle, Sparkles, Users } from 'lucide-react';

export const FeedIntroAnimation = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
        style={{ background: 'linear-gradient(135deg, #FFF8E7 0%, #FDF1DD 55%, #FCE8E4 100%)' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-2xl rounded-3xl bg-white/95 border border-[#EADFD2] shadow-2xl shadow-[#211C1A]/10 p-8 sm:p-10 text-center backdrop-blur-md"
        >
          {/* Illustrated Scene: Students working on laptops & collaborating */}
          <div className="relative mx-auto w-full max-w-[520px] h-64 sm:h-72 rounded-2xl bg-[#FFF8E7] border border-[#EADFD2] overflow-hidden mb-7 flex items-center justify-center">
            {/* Animated SVG collaboration arcs */}
            <svg
              viewBox="0 0 520 260"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <motion.path
                d="M 115 150 Q 260 45 405 150"
                fill="none"
                stroke="#C9363E"
                strokeWidth="2.5"
                strokeDasharray="7 9"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
              <motion.path
                d="M 145 180 Q 260 225 375 180"
                fill="none"
                stroke="#E76F70"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              />
            </svg>

            {/* Left Student with Laptop */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex flex-col items-center mr-12 sm:mr-16"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#B83235] to-[#E76F70] text-white text-base font-bold flex items-center justify-center shadow-md">
                You
              </div>
              <div className="mt-2.5 px-3.5 py-1.5 rounded-xl bg-white border border-[#EADFD2] shadow-sm flex items-center gap-2">
                <Laptop className="w-4 h-4 text-[#C9363E]" />
                <span className="text-xs font-semibold text-[#211C1A]">Coding</span>
              </div>
            </motion.div>

            {/* Center Talking / Collaboration Bubble */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: [0.96, 1.06, 0.96], opacity: 1 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-20 -mt-16 px-4 py-2 rounded-full bg-white border border-[#EADFD2] shadow-md flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#C9363E]" />
              <span className="text-xs sm:text-sm font-semibold text-[#211C1A]">Collaborating</span>
            </motion.div>

            {/* Right Student with Laptop */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
              className="relative z-10 flex flex-col items-center ml-12 sm:ml-16"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#211C1A] to-[#574B46] text-white text-base font-bold flex items-center justify-center shadow-md">
                Peers
              </div>
              <div className="mt-2.5 px-3.5 py-1.5 rounded-xl bg-white border border-[#EADFD2] shadow-sm flex items-center gap-2">
                <Users className="w-4 h-4 text-[#B83235]" />
                <span className="text-xs font-semibold text-[#211C1A]">Teamwork</span>
              </div>
            </motion.div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FCE8E4] text-[#B83235] text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CampusConnect Community</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#211C1A]">
            Connecting you with your campus...
          </h2>
          <p className="text-sm sm:text-base text-[#574B46] mt-1.5">
            Loading live student discussions, projects, and collaborations.
          </p>

          {/* 5-second Progress bar */}
          <div className="mt-6 h-2 w-full bg-[#FDF1DD] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 5.0, ease: 'linear' }}
              className="h-full bg-gradient-to-r from-[#B83235] to-[#E76F70] rounded-full"
            />
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-4 text-xs font-semibold text-[#756761] hover:text-[#211C1A] transition-colors"
          >
            Skip →
          </button>
        </motion.div>
      </div>
    </MotionConfig>
  );
};
