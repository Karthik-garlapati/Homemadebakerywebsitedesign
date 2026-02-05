import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { trackOrderClick } from '../src/analytics';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOrderClick = () => {
    trackOrderClick('Navigation Bar');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 px-4">
      <div className="container mx-auto">
        <div className="px-6">
          <div className="flex items-center justify-between py-4">
            {/* Mobile Menu Button - Left Side - Only visible on mobile */}
            <button 
              className="md:hidden text-[#8B5E5E] bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md hover:shadow-lg transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 ml-auto">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-[#8B7355] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full hover:text-[#8B5E5E] hover:bg-white font-medium transition-all shadow-md"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('bestsellers')}
                className="text-[#8B7355] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full hover:text-[#8B5E5E] hover:bg-white font-medium transition-all shadow-md"
              >
                Best Sellers
              </button>
              <button 
                onClick={() => scrollToSection('custom')}
                className="text-[#8B7355] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full hover:text-[#8B5E5E] hover:bg-white font-medium transition-all shadow-md"
              >
                Custom Cakes
              </button>
              <button 
                onClick={() => scrollToSection('instagram')}
                className="text-[#8B7355] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full hover:text-[#8B5E5E] hover:bg-white font-medium transition-all shadow-md"
              >
                Gallery
              </button>
              <a 
                href="https://ig.me/m/sweet_whirl_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#E8A5A5] to-[#D4A5C9] text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                onClick={handleOrderClick}
              >
                Order Now
              </a>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4">
              <div className="bg-white/95 backdrop-blur-md shadow-lg rounded-2xl p-6 flex flex-col gap-4">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-[#8B7355] hover:text-[#8B5E5E] font-medium transition-colors text-left"
                >
                  About Us
                </button>
                <button 
                  onClick={() => scrollToSection('bestsellers')}
                  className="text-[#8B7355] hover:text-[#8B5E5E] font-medium transition-colors text-left"
                >
                  Best Sellers
                </button>
                <button 
                  onClick={() => scrollToSection('custom')}
                  className="text-[#8B7355] hover:text-[#8B5E5E] font-medium transition-colors text-left"
                >
                  Custom Cakes
                </button>
                <button 
                  onClick={() => scrollToSection('instagram')}
                  className="text-[#8B7355] hover:text-[#8B5E5E] font-medium transition-colors text-left"
                >
                  Gallery
                </button>
                <a 
                  href="https://ig.me/m/sweet_whirl_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#E8A5A5] to-[#D4A5C9] text-white px-6 py-2 rounded-full font-medium text-center hover:shadow-lg transition-all duration-300"
                  onClick={handleOrderClick}
                >
                  Order Now
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}