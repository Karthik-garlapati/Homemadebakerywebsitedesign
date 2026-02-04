import { Instagram } from 'lucide-react';
import img1 from 'figma:asset/f4aaaf6b1b673609aaaaf0c22b5e236d9f90e514.png';
import img2 from 'figma:asset/d82e786fc944da820d07d0a44c23c93c4a101c6e.png';
import img3 from 'figma:asset/b95acacfc2b1070b741856d465ec0a82b7693303.png';
import img4 from 'figma:asset/a52b4e2d1148510c28303c8e434faa10661f974c.png';
import img5 from 'figma:asset/8f3f3423696953dda3c7f4c3b494172bc2d71abe.png';
import img6 from 'figma:asset/1fa395dd5479978ac5d5b2cc6011747f927abf18.png';

const instagramImages = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6
];

export function InstagramPreview() {
  return (
    <section id="instagram" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-8 h-8 text-[#E8A5A5]" />
            <h2 className="font-serif text-5xl text-[#8B5E5E]" style={{ fontFamily: 'Georgia, serif' }}>
              Follow Us on Instagram
            </h2>
          </div>
          <p className="text-lg text-[#8B7355] mb-6">
            @sweet_whirl_
          </p>
          <p className="text-[#8B7355] max-w-2xl mx-auto">
            Join our sweet community and get inspired by our daily creations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-7xl mx-auto">
          {instagramImages.map((image, index) => (
            <div 
              key={index}
              className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer"
            >
              <img 
                src={image}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a 
            href="https://instagram.com/sweet_whirl_" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#E8A5A5] to-[#D4A5C9] text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
          >
            <Instagram className="w-5 h-5" />
            Follow @sweet_whirl_
          </a>
        </div>
      </div>
    </section>
  );
}