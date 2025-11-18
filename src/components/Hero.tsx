import { Button } from '@/components/ui/button';
import { Sparkles, Star, TrendingUp, Award } from 'lucide-react';
import heroImage from '@/assets/drop earrings.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{
      background: 'linear-gradient(135deg, rgba(234, 156, 175, 0.12) 0%, rgba(194, 220, 128, 0.12) 100%)',
    }}>
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-pink/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-lime/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full shadow-lg border-2 border-pink/30">
              <Sparkles className="h-4 w-4 text-pink animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-pink to-lime bg-clip-text text-transparent">
                New Collection 2024
              </span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold leading-tight">
                <span className="block text-gray-900">Wear the layers
                </span>
                <span className="block text-6xl sm:text-7xl lg:text-8xl bg-gradient-to-r from-pink via-pink-light to-lime bg-clip-text text-transparent">
                  Bring the colour
                </span>
              </h1>
              <p className="text-xl text-gray-700 max-w-lg leading-relaxed font-medium">
                Allsaa is made to layer, stack, and serve, from 9 AM meetings to afterparty moments. Anti-tarnish. Anti-boring. Always extra. Always main character energy.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Button 
                size="lg" 
                className="btn-luxury shimmer text-lg px-8 py-6 rounded-2xl"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Shop Now
              </Button>
              <Button 
                size="lg" 
                className="btn-ghost-lime text-lg px-8 py-6 rounded-2xl font-semibold"
              >
                View Collections
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center p-4 bg-white/80 backdrop-blur rounded-2xl shadow-lg border-2 border-lime/30 hover:scale-105 transition-all duration-300">
                <div className="flex justify-center mb-2">
                  <Award className="h-6 w-6 text-pink" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-pink to-lime bg-clip-text text-transparent">1000+</div>
                <div className="text-xs text-gray-600 font-semibold mt-1">Unique Pieces</div>
              </div>
              <div className="text-center p-4 bg-white/80 backdrop-blur rounded-2xl shadow-lg border-2 border-pink/30 hover:scale-105 transition-all duration-300">
                <div className="flex justify-center mb-2">
                  <TrendingUp className="h-6 w-6 text-lime-dark" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-lime to-pink bg-clip-text text-transparent">50k+</div>
                <div className="text-xs text-gray-600 font-semibold mt-1">Happy Customers</div>
              </div>
              <div className="text-center p-4 bg-white/80 backdrop-blur rounded-2xl shadow-lg border-2 border-lime/30 hover:scale-105 transition-all duration-300">
                <div className="flex justify-center mb-2">
                  <Star className="h-6 w-6 text-pink fill-pink" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-pink to-lime bg-clip-text text-transparent">4.8</div>
                <div className="text-xs text-gray-600 font-semibold mt-1">Customer Rating</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative lg:scale-110">
            {/* Main Image Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white hover:scale-105 transition-all duration-500">
              <img
                src={heroImage}
                alt="Luxury jewelry collection featuring elegant necklaces, rings, and earrings"
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink/20 via-transparent to-lime/10"></div>
            </div>
            
            {/* Floating Price Card */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-lime to-lime-light backdrop-blur rounded-2xl p-5 shadow-2xl border-4 border-white hover:scale-110 transition-all duration-300">
              <div className="text-sm font-bold text-gray-800 mb-1">Starting from</div>
              <div className="text-4xl font-bold text-gray-900">$29</div>
              <div className="text-xs text-gray-700 font-semibold mt-1">Limited Offer</div>
            </div>
            
            {/* Floating Shipping Card */}
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-pink to-pink-light backdrop-blur rounded-2xl p-5 shadow-2xl border-4 border-white hover:scale-110 transition-all duration-300">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-5 w-5 text-white" />
                <span className="text-sm font-bold text-white">Free shipping</span>
              </div>
              <div className="text-2xl font-bold text-white">Worldwide</div>
            </div>

            {/* Decorative Dots */}
            <div className="absolute -z-10 -top-8 -right-8 w-32 h-32 rounded-full border-4 border-pink/30"></div>
            <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 rounded-full border-4 border-lime/30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;