import { useNavigate } from 'react-router-dom';
import whiteJewelryImage from '@/assets/white-jewelry.jpg';
import goldJewelryImage from '@/assets/gold-jewelry.jpg';
import platinumJewelryImage from '@/assets/platinum-jewelry.jpg';
import customJewelryImage from '@/assets/custom-jewelry.jpg';
import heroJewelryImage from '@/assets/hero-jewelry.jpg';
import product1Image from '@/assets/product-1.jpg';
import product2Image from '@/assets/product-2.jpg';
import product3Image from '@/assets/product-3.jpg';
import product4Image from '@/assets/product-4.jpg';

const Categories = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      title: "Rings",
      imageUrl: heroJewelryImage, // Premium hero jewelry image for rings
      itemCount: 120,
      isPrimary: true
    },
    {
      title: "Bracelets",
      imageUrl: product1Image, // Premium product image for bracelets
      itemCount: 85,
      isPrimary: false
    },
    {
      title: "Earrings",
      imageUrl: product2Image, // Premium product image for earrings
      itemCount: 95,
      isPrimary: false
    },
    {
      title: "Pendants",
      imageUrl: product3Image, // Premium product image for pendants
      itemCount: 50,
      isPrimary: false
    }
  ];

  const primaryCategory = categories.find(cat => cat.isPrimary);
  const secondaryCategories = categories.filter(cat => !cat.isPrimary);

  return (
    <section className="py-24 relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, rgba(234, 156, 175, 0.05) 0%, rgba(194, 220, 128, 0.08) 100%)',
    }}>
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-lime/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border-2 border-lime/20 mb-6">
            <span className="text-sm font-bold text-gray-700">✨ Explore Collections</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="bg-gradient-to-r from-pink via-pink-light to-lime bg-clip-text text-transparent">
              Shop by Category
            </span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto font-medium">
            Discover our curated collections of fine jewelry, each piece carefully selected 
            to complement your unique style and personality.
          </p>
        </div>
        
        {/* Perfect Grid Layout with Enhanced Styling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-7xl mx-auto">
          {/* Large Primary Category - Rings (Left Column) */}
          <div 
            className="group relative overflow-hidden rounded-3xl cursor-pointer lg:row-span-2 lg:flex lg:flex-col shadow-xl border-4 border-white hover:shadow-2xl transition-all duration-500"
            onClick={() => navigate('/')}
          >
            <div className="aspect-[4/3] lg:flex-1 overflow-hidden">
              <img
                src={primaryCategory?.imageUrl}
                alt={primaryCategory?.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-pink/40 via-transparent to-lime/20 opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
            
            {/* Text Overlay with Background */}
            <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-2 border-lime/30 group-hover:scale-105 transition-all duration-300">
              <h3 className="text-2xl lg:text-3xl font-bold mb-1 bg-gradient-to-r from-pink to-lime bg-clip-text text-transparent">
                {primaryCategory?.title}
              </h3>
              <p className="text-sm lg:text-base font-bold text-gray-700">
                {primaryCategory?.itemCount} pieces
              </p>
            </div>
          </div>

          {/* Secondary Categories (Right Column) */}
          <div className="grid grid-cols-1 gap-5">
            {/* Bracelets - Top Right */}
            <div 
              className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-xl border-4 border-white hover:shadow-2xl transition-all duration-500"
              onClick={() => navigate('/')}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={secondaryCategories[0]?.imageUrl}
                  alt={secondaryCategories[0]?.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-lime/40 to-pink/20 opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
              
              {/* Text Overlay */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border-2 border-pink/30 group-hover:scale-105 transition-all duration-300">
                <h3 className="text-lg lg:text-xl font-bold mb-1 bg-gradient-to-r from-lime to-pink bg-clip-text text-transparent">
                  {secondaryCategories[0]?.title}
                </h3>
                <p className="text-sm font-bold text-gray-700">
                  {secondaryCategories[0]?.itemCount} pieces
                </p>
              </div>
            </div>

            {/* Bottom Row - Earrings and Pendants */}
            <div className="grid grid-cols-2 gap-5">
              {/* Earrings - Bottom Left */}
              <div 
                className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-xl border-4 border-white hover:shadow-2xl transition-all duration-500"
                onClick={() => navigate('/')}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={secondaryCategories[1]?.imageUrl}
                    alt={secondaryCategories[1]?.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tl from-pink/40 to-lime/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                
                {/* Text Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border-2 border-lime/30 group-hover:scale-105 transition-all duration-300">
                  <h3 className="text-base font-bold mb-1 bg-gradient-to-r from-pink to-lime bg-clip-text text-transparent">
                    {secondaryCategories[1]?.title}
                  </h3>
                  <p className="text-xs font-bold text-gray-700">
                    {secondaryCategories[1]?.itemCount} pieces
                  </p>
                </div>
              </div>

              {/* Pendants - Bottom Right */}
              <div 
                className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-xl border-4 border-white hover:shadow-2xl transition-all duration-500"
                onClick={() => navigate('/')}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={secondaryCategories[2]?.imageUrl}
                    alt={secondaryCategories[2]?.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-lime/30 to-pink/30 opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                
                {/* Text Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border-2 border-pink/30 group-hover:scale-105 transition-all duration-300">
                  <h3 className="text-base font-bold mb-1 bg-gradient-to-r from-lime to-pink bg-clip-text text-transparent">
                    {secondaryCategories[2]?.title}
                  </h3>
                  <p className="text-xs font-bold text-gray-700">
                    {secondaryCategories[2]?.itemCount} pieces
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;