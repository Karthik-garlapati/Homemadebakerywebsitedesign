import aboutImage from 'figma:asset/8f3f3423696953dda3c7f4c3b494172bc2d71abe.png';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="order-2 md:order-1">
            <img 
              src={aboutImage}
              alt="About Sweet Whirl"
              className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="font-serif text-5xl text-[#8B5E5E] mb-6" style={{ fontFamily: 'Georgia, serif' }}>
              Our Story
            </h2>
            <p className="text-lg text-[#8B7355] mb-4 leading-relaxed">
              Sweet Whirl began in a small home kitchen with a simple belief: that the best treats are made with love, care, and the finest ingredients.
            </p>
            <p className="text-lg text-[#8B7355] mb-4 leading-relaxed">
              Every cake, cookie, and cupcake is handcrafted using traditional recipes passed down through generations, combined with creative modern flavors.
            </p>
            <p className="text-lg text-[#8B7355] leading-relaxed">
              We believe in baking from the heart, using fresh, locally-sourced ingredients, and creating moments of joy with every bite.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}