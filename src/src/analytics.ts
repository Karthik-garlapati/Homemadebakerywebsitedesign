import ReactGA from 'react-ga4';

// Initialize Google Analytics
export const initGA = (measurementId: string) => {
  if (measurementId && measurementId !== 'YOUR_GA_MEASUREMENT_ID') {
    ReactGA.initialize(measurementId, {
      gaOptions: {
        anonymizeIp: true, // Privacy-friendly
      },
    });
    console.log('✅ Google Analytics initialized');
  } else {
    console.log('⚠️ Google Analytics not initialized - Add your Measurement ID');
  }
};

// Track page views
export const trackPageView = (path: string) => {
  ReactGA.send({ hitType: 'pageview', page: path });
};

// Track custom events
export const trackEvent = (category: string, action: string, label?: string) => {
  ReactGA.event({
    category,
    action,
    label,
  });
  console.log(`📊 Event tracked: ${category} - ${action}${label ? ` - ${label}` : ''}`);
};

// Track Order Now clicks
export const trackOrderClick = (location: string) => {
  trackEvent('Instagram Order', 'Click Order Now', location);
};

// Track section views (when user scrolls into view)
export const trackSectionView = (sectionName: string) => {
  trackEvent('Section View', 'Scroll Into View', sectionName);
};

// Track product views
export const trackProductView = (productName: string) => {
  trackEvent('Product', 'View Product', productName);
};

// Track product hover/interaction
export const trackProductInteraction = (productName: string) => {
  trackEvent('Product', 'Hover Product', productName);
};
