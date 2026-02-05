import { Hero } from './components/Hero';
import { About } from './components/About';
import { BestSellers } from './components/BestSellers';
import { Customization } from './components/Customization';
import { WhyChooseUs } from './components/WhyChooseUs';
import { InstagramPreview } from './components/InstagramPreview';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { LoadingAnimation } from './components/LoadingAnimation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [showLoading, setShowLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Prevent scrolling during loading
    if (showLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showLoading]);

  const handleLoadingComplete = () => {
    setShowLoading(false);
    // Small delay before showing content for smooth transition
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <div className="min-h-screen">
      <LoadingAnimation onComplete={handleLoadingComplete} />
      
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Navigation />
            <Hero />
            <About />
            <BestSellers />
            <Customization />
            <WhyChooseUs />
            <InstagramPreview />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
      <Analytics />
    </div>
  );
}