import { Leaf, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'Only the finest, locally-sourced ingredients in every recipe',
    color: 'text-[#8BBF9F]'
  },
  {
    icon: Heart,
    title: 'Homemade with Love',
    description: 'Every treat is handcrafted with care and passion',
    color: 'text-[#E8A5A5]'
  },
  {
    icon: ShieldCheck,
    title: 'No Preservatives',
    description: 'All natural, free from artificial colors and preservatives',
    color: 'text-[#A67C52]'
  },
  {
    icon: Sparkles,
    title: 'Custom Orders',
    description: 'Personalized creations for your special moments',
    color: 'text-[#D4A5C9]'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-[#8B5E5E] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Why Choose Us
          </h2>
          <p className="text-lg text-[#8B7355] max-w-2xl mx-auto">
            What makes Sweet Whirl special and different from the rest
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="bg-gradient-to-br from-[#FFF5F5] to-[#FFF9F5] rounded-3xl p-8 shadow-md group-hover:shadow-xl transition-all duration-300">
                <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-md group-hover:shadow-lg transition-all duration-300">
                  <feature.icon className={`w-10 h-10 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-[#8B5E5E] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#8B7355] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
