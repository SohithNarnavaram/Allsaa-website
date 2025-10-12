import goldJewelryImage from '@/assets/gold-jewelry.jpg';

const NewArrivals = () => {

  return (
    <section className="w-full">
      {/* Hero Banner - Redesigned with lime-pink theme */}
      <div className="relative w-full overflow-hidden py-20 lg:py-32" style={{
        background: 'linear-gradient(135deg, #ea9caf 0%, #f0b5c3 40%, #c2dc80 100%)',
      }}>
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left Side - Text Block */}
            <div className="flex-1 text-center lg:text-left lg:w-2/5">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-8">
                <h2 className="text-5xl lg:text-7xl font-serif text-white font-bold drop-shadow-lg">
                  New Arrivals
                </h2>
                <div className="inline-flex items-center px-5 py-2.5 bg-white/90 backdrop-blur rounded-2xl text-gray-900 font-bold shadow-xl border-2 border-white">
                  💎 500+ New Items
                </div>
              </div>
              <p className="text-white text-xl lg:text-2xl leading-relaxed max-w-2xl font-medium drop-shadow-md">
                New Arrivals Dropping Daily, Monday through Friday. Explore the Latest Launches Now!
              </p>
            </div>

            {/* Right Side - Product Image */}
            <div className="flex-1 flex justify-center lg:justify-end lg:w-3/5">
              <div className="relative max-w-md lg:max-w-lg">
                <div className="absolute -inset-4 bg-white/20 rounded-full blur-2xl"></div>
                <img 
                  src={goldJewelryImage} 
                  alt="Premium Gold Jewelry Collection" 
                  className="relative w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
