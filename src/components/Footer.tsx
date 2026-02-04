import { Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-b from-[#8B5E5E] to-[#6B4545] text-white rounded-3xl shadow-2xl p-12">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-serif text-3xl mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                Sweet Whirl
              </h3>
              <p className="text-[#F5D5D5] mb-4 leading-relaxed">
                Handcrafted bakery delights made with love, fresh ingredients, and a sprinkle of magic.
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://instagram.com/sweet_whirl_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Our Menu */}
            <div>
              <h4 className="text-xl font-semibold mb-6">Our Menu</h4>
              <ul className="space-y-3">
                <li className="text-[#F5D5D5] hover:text-white transition-colors cursor-pointer">Cakes</li>
                <li className="text-[#F5D5D5] hover:text-white transition-colors cursor-pointer">Cupcakes</li>
                <li className="text-[#F5D5D5] hover:text-white transition-colors cursor-pointer">Popsicles</li>
                <li className="text-[#F5D5D5] hover:text-white transition-colors cursor-pointer">Brownies</li>
                <li className="text-[#F5D5D5] hover:text-white transition-colors cursor-pointer">Lotus Biscoff</li>
                <li className="text-[#F5D5D5] hover:text-white transition-colors cursor-pointer">Bento Cakes</li>
              </ul>
            </div>

            {/* Quick Order */}
            <div>
              <h4 className="text-xl font-semibold mb-6">Quick Order</h4>
              <p className="text-[#F5D5D5] mb-4">
                Order directly via Instagram DM for faster service
              </p>
              <a 
                href="https://ig.me/m/sweet_whirl_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#E1306C] to-[#C13584] hover:from-[#C13584] hover:to-[#833AB4] text-white px-6 py-3 rounded-full font-medium inline-flex items-center gap-2 transition-all duration-300 hover:shadow-lg"
              >
                <Instagram className="w-5 h-5" />
                Order on Instagram
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-[#F5D5D5]">
              © 2026 Sweet Whirl Bakery. All rights reserved. Made with 🤍 and lots of sugar.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}