import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface LoadingAnimationProps {
  onComplete: () => void;
}

export function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Hide animation after 2.8 seconds
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 800); // Wait for exit animation
    }, 2800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ 
            opacity: { duration: 0.3 },
            exit: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#FFF5F5] via-[#FFE5E5] to-[#FFF9F5]"
        >
          <div className="text-center relative">
            {/* Animated circles background */}
            <motion.div
              className="absolute -top-20 -left-20 w-40 h-40 bg-[#E8A5A5]/30 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#D4A5C9]/30 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />

            {/* Floating emojis */}
            <motion.div
              className="absolute -top-10 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0, y: 20, scale: 0 }}
              animate={{
                opacity: 1,
                y: [0, -20, 0],
                rotate: [0, 10, 0],
                scale: 1
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.3 },
                scale: { duration: 0.5, delay: 0.3 },
                y: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                rotate: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
              }}
            >
              <span className="text-6xl">🧁</span>
            </motion.div>

            <motion.div
              className="absolute top-1/2 -left-16"
              initial={{ opacity: 0, x: -20, scale: 0 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -15, 0],
                rotate: [0, -10, 0],
                scale: 1
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.5 },
                scale: { duration: 0.5, delay: 0.5 },
                x: { duration: 0.5, delay: 0.5 },
                y: { duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 1 },
                rotate: { duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 1 }
              }}
            >
              <span className="text-5xl">🍰</span>
            </motion.div>

            <motion.div
              className="absolute top-1/2 -right-16"
              initial={{ opacity: 0, x: 20, scale: 0 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -15, 0],
                rotate: [0, 10, 0],
                scale: 1
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.7 },
                scale: { duration: 0.5, delay: 0.7 },
                x: { duration: 0.5, delay: 0.7 },
                y: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
                rotate: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }
              }}
            >
              <span className="text-5xl">🎂</span>
            </motion.div>

            {/* Main text animation */}
            <div className="relative z-10">
              <motion.h1
                className="font-serif text-7xl md:text-8xl text-[#8B5E5E] mb-4"
                style={{ fontFamily: 'Georgia, serif' }}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2
                }}
              >
                Sweet Whirl
              </motion.h1>

              <motion.div
                className="flex items-center justify-center gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  className="h-0.5 bg-gradient-to-r from-transparent to-[#E8A5A5]"
                  initial={{ width: 0 }}
                  animate={{ width: 48 }}
                  transition={{ duration: 0.6, delay: 1 }}
                />
                <motion.p
                  className="text-xl md:text-2xl text-[#A67C52] italic whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  Crave. Create. Celebrate.
                </motion.p>
                <motion.div
                  className="h-0.5 bg-gradient-to-l from-transparent to-[#D4A5C9]"
                  initial={{ width: 0 }}
                  animate={{ width: 48 }}
                  transition={{ duration: 0.6, delay: 1 }}
                />
              </motion.div>

              {/* Loading dots */}
              <motion.div
                className="flex items-center justify-center gap-2 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.6 }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E8A5A5] to-[#D4A5C9]"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
