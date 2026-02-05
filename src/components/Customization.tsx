import { Cake, Heart, Sparkles } from 'lucide-react';
import customCakeImage from 'figma:asset/79f4a099620ad61a469e08e01e9882123696afbe.png';
import { trackOrderClick } from '../src/analytics';

export function Customization() {
  const handleCustomOrderClick = () => {
    trackOrderClick('Custom Cake Section');
  };

  return (
    <section id="custom" className="py-20 bg-gradient-to-b from-[#FFF9F5] to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-[#8B5E5E] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Custom Creations
          </h2>
          <p className="text-lg text-[#8B7355] max-w-2xl mx-auto">
            Make your special moments even sweeter with personalized cakes and treats
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {/* Birthday Cakes */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
            <div className="bg-gradient-to-br from-[#E8A5A5]/20 to-[#D4A5C9]/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <Cake className="w-10 h-10 text-[#E8A5A5]" />
            </div>
            <h3 className="text-2xl font-semibold text-[#8B5E5E] mb-3">
              Birthday Cakes
            </h3>
            <p className="text-[#8B7355] leading-relaxed">
              Custom designs, flavors, and sizes to celebrate your special day
            </p>
          </div>

          {/* Wedding Cakes */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
            <div className="bg-gradient-to-br from-[#E8A5A5]/20 to-[#D4A5C9]/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-[#D4A5C9]" />
            </div>
            <h3 className="text-2xl font-semibold text-[#8B5E5E] mb-3">
              Wedding Cakes
            </h3>
            <p className="text-[#8B7355] leading-relaxed">
              Elegant tiered cakes designed to make your dream wedding perfect
            </p>
          </div>

          {/* Special Events */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
            <div className="bg-gradient-to-br from-[#E8A5A5]/20 to-[#D4A5C9]/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-10 h-10 text-[#A67C52]" />
            </div>
            <h3 className="text-2xl font-semibold text-[#8B5E5E] mb-3">
              Special Events
            </h3>
            <p className="text-[#8B7355] leading-relaxed">
              Corporate events, anniversaries, and all celebrations in between
            </p>
          </div>
        </div>

        {/* Featured Custom Cake Image */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={customCakeImage}
              alt="Custom Cake"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-8 text-white w-full text-center">
                <p className="text-2xl mb-4 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
                  Let's create something magical together
                </p>
                <a 
                  href="https://ig.me/m/sweet_whirl_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#8B5E5E] px-8 py-3 rounded-full font-medium hover:shadow-xl hover:scale-105 transition-all duration-300 inline-block"
                  onClick={handleCustomOrderClick}
                >
                  Request Custom Order
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}