import heroImage from 'figma:asset/a52b4e2d1148510c28303c8e434faa10661f974c.png';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { trackOrderClick } from '../src/analytics';

export function Hero() {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [emojis, setEmojis] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);

  const bakeryEmojis = ['🍰', '🧁', '🍪', '🎂', '🍩', '🥐', '🍰', '🧁'];

  useEffect(() => {
    if (isHovered) {
      const interval = setInterval(() => {
        const newEmoji = {
          id: Date.now() + Math.random(),
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
          emoji: bakeryEmojis[Math.floor(Math.random() * bakeryEmojis.length)]
        };
        setEmojis(prev => [...prev, newEmoji]);
        
        setTimeout(() => {
          setEmojis(prev => prev.filter(e => e.id !== newEmoji.id));
        }, 1500);
      }, 200);
      
      return () => clearInterval(interval);
    } else {
      setEmojis([]);
    }
  }, [isHovered]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const handleOrderClick = () => {
    trackOrderClick('Hero Section');
  };

  return (
    <section ref={ref} className="relative bg-gradient-to-b from-[#FFF5F5] to-[#FFF9F5] pt-32 md:pt-40 pb-32 overflow-hidden">
      <div className="container mx-auto px-4">'
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            className="text-center md:text-left z-10"
            style={{ y: y2 }}
          >
            <motion.h1 
              className="font-serif text-6xl md:text-7xl text-[#8B5E5E] mb-4" 
              style={{ fontFamily: 'Georgia, serif' }}
              initial={{ opacity: 0, scale: 0.5, z: -100 }}
              animate={{ opacity: 1, scale: 1, z: 0 }}
              transition={{ duration: 1.2, ease: [0.6, 0.05, 0.01, 0.9] }}
            >
              Sweet Whirl
            </motion.h1>
            <motion.p 
              className="text-2xl md:text-3xl text-[#A67C52] mb-6 italic"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 2, ease: [0.6, 0.05, 0.01, 0.9] }}
            >
              Crave. Create. Celebrate.
            </motion.p>
            <motion.p 
              className="text-lg text-[#8B7355] mb-8 max-w-md mx-auto md:mx-0"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 3.5 }}
            >
              Handcrafted with love, baked fresh daily. Every treat tells a story of passion and perfection.
            </motion.p>
            <motion.a 
              href="https://ig.me/m/sweet_whirl_"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#E8A5A5] to-[#D4A5C9] text-white px-10 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 inline-block relative overflow-visible"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 3.8, ease: "easeOut" }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={handleOrderClick}
            >
              Order Now
              <AnimatePresence>
                {emojis.map((emoji) => (
                  <motion.span
                    key={emoji.id}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0], 
                      scale: [0, 1.5, 0],
                      x: emoji.x,
                      y: emoji.y,
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 1.5 }}
                    className="absolute left-1/2 top-1/2 pointer-events-none text-2xl"
                    style={{ 
                      zIndex: 100,
                      mixBlendMode: 'normal',
                      filter: 'none'
                    }}
                  >
                    {emoji.emoji}
                  </motion.span>
                ))}
              </AnimatePresence>
            </motion.a>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative"
            style={{ y: y3 }}
            initial={{ opacity: 0, scale: 0.9, x: 100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 3.5, ease: [0.6, 0.05, 0.01, 0.9] }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#E8A5A5]/20 to-[#D4A5C9]/20 rounded-full blur-3xl"></div>
            <img 
              src={heroImage}
              alt="Sweet Whirl Bakery Cupcakes"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
            {/* Floating accent */}
            <motion.div 
              className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-lg"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="text-4xl">🧁</span>
            </motion.div>
            <motion.div 
              className="absolute -bottom-4 -left-4 bg-white rounded-full p-4 shadow-lg"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              <span className="text-4xl">🍰</span>
            </motion.div>
            <AnimatePresence>
              {emojis.map(emoji => (
                <motion.div
                  key={emoji.id}
                  className="absolute"
                  style={{ left: `calc(50% + ${emoji.x}px)`, top: `calc(50% + ${emoji.y}px)` }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-4xl">{emoji.emoji}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}