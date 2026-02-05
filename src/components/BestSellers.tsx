import flowerCupcakesImage from 'figma:asset/f4aaaf6b1b673609aaaaf0c22b5e236d9f90e514.png';
import browniesImage from 'figma:asset/1fa395dd5479978ac5d5b2cc6011747f927abf18.png';
import birthdayCakeImage from 'figma:asset/b95acacfc2b1070b741856d465ec0a82b7693303.png';
import roseCookiesImage from 'figma:asset/d82e786fc944da820d07d0a44c23c93c4a101c6e.png';
import lotusBiscoffImage from 'figma:asset/599504525f99be4d660b9166a0f29a2ab586f7eb.png';
import tierCakeImage from 'figma:asset/4a05b808a007cda9f1a3ddc6b086dbe21426c81a.png';

const products = [
  {
    id: 1,
    name: 'Flower Cupcakes',
    description: 'Beautiful buttercream flower cupcakes',
    image: flowerCupcakesImage
  },
  {
    id: 2,
    name: 'Fudgy Brownies',
    description: 'Rich chocolate brownies with Oreos',
    image: browniesImage
  },
  {
    id: 3,
    name: 'Birthday Cake',
    description: 'Elegant celebration cakes with gold accents',
    image: birthdayCakeImage
  },
  {
    id: 4,
    name: 'Lotus Biscoff Cake',
    description: 'Creamy Lotus Biscoff cake with cookie crumbs',
    image: lotusBiscoffImage
  },
  {
    id: 5,
    name: 'Rose Cookies',
    description: 'Handmade rose-shaped cookies with love',
    image: roseCookiesImage
  },
  {
    id: 6,
    name: 'Elegant Tier Cake',
    description: 'Stunning two-tier cake with gold accents and white roses',
    image: tierCakeImage
  }
];

export function BestSellers() {
  return (
    <section id="bestsellers" className="py-20 bg-gradient-to-b from-white to-[#FFF9F5]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-[#8B5E5E] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Best Sellers
          </h2>
          <p className="text-lg text-[#8B7355] max-w-2xl mx-auto">
            Our most loved treats, baked fresh every day with premium ingredients
          </p>
        </div>

        {/* Mobile Bento Grid */}
        <div className="block sm:hidden grid grid-cols-2 auto-rows-[200px] gap-4 max-w-7xl mx-auto">
          {/* Product 1 - Large */}
          <div 
            className="col-span-2 row-span-2 bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg relative"
          >
            <img 
              src={products[0].image}
              alt={products[0].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-xl font-semibold text-white mb-1">
                {products[0].name}
              </h3>
              <p className="text-white/90 text-sm">
                {products[0].description}
              </p>
            </div>
          </div>

          {/* Product 2 - Medium */}
          <div 
            className="col-span-1 row-span-2 bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg relative"
          >
            <img 
              src={products[1].image}
              alt={products[1].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <h3 className="text-base font-semibold text-white mb-1">
                {products[1].name}
              </h3>
              <p className="text-white/90 text-xs">
                {products[1].description}
              </p>
            </div>
          </div>

          {/* Product 3 - Medium */}
          <div 
            className="col-span-1 row-span-2 bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg relative"
          >
            <img 
              src={products[2].image}
              alt={products[2].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <h3 className="text-base font-semibold text-white mb-1">
                {products[2].name}
              </h3>
              <p className="text-white/90 text-xs">
                {products[2].description}
              </p>
            </div>
          </div>

          {/* Product 4 - Wide */}
          <div 
            className="col-span-2 row-span-1 bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg relative"
          >
            <img 
              src={products[3].image}
              alt={products[3].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <h3 className="text-base font-semibold text-white mb-1">
                {products[3].name}
              </h3>
              <p className="text-white/90 text-xs">
                {products[3].description}
              </p>
            </div>
          </div>

          {/* Product 5 - Wide */}
          <div 
            className="col-span-2 row-span-1 bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg relative"
          >
            <img 
              src={products[4].image}
              alt={products[4].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <h3 className="text-base font-semibold text-white mb-1">
                {products[4].name}
              </h3>
              <p className="text-white/90 text-xs">
                {products[4].description}
              </p>
            </div>
          </div>

          {/* Product 6 - Large */}
          <div 
            className="col-span-2 row-span-2 bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg relative"
          >
            <img 
              src={products[5].image}
              alt={products[5].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-xl font-semibold text-white mb-1">
                {products[5].name}
              </h3>
              <p className="text-white/90 text-sm">
                {products[5].description}
              </p>
            </div>
          </div>
        </div>

        {/* Desktop/Tablet Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-gradient-to-b from-[#FFF5F5] to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#8B5E5E] mb-2">
                  {product.name}
                </h3>
                <p className="text-[#8B7355]">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}