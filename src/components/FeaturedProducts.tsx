import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import { Button } from '@/components/ui/button';
import { getAllProducts, getProductsByCategory } from '@/data/products';

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const allProducts = getAllProducts();
  const products = getProductsByCategory(activeCategory).slice(0, 8);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'necklaces', name: 'Necklaces' },
    { id: 'rings', name: 'Rings' },
    { id: 'earrings', name: 'Earrings' },
    { id: 'bracelets', name: 'Bracelets' }
  ];

  return (
    <section className="py-24 pb-32 relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, white 0%, rgba(194, 220, 128, 0.05) 100%)',
    }}>
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-pink/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink/10 to-lime/10 rounded-full shadow-md border-2 border-lime/20 mb-4">
              <span className="text-sm font-bold text-gray-700">🌟 Top Picks</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-3">
              <span className="bg-gradient-to-r from-pink via-pink-light to-lime bg-clip-text text-transparent">
                Featured Products
              </span>
            </h2>
            <p className="text-gray-700 text-lg font-medium">
              Handpicked favorites that our customers love most
            </p>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-pink to-pink-light text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-lime/20 hover:text-gray-900 shadow-md border-2 border-lime/20'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-16">
          <Button 
            onClick={() => navigate('/')} 
            className="btn-luxury px-10 py-6 rounded-2xl text-base font-bold shadow-xl hover:shadow-2xl"
          >
            View All Products
          </Button>
          <Button 
            onClick={() => navigate('/custom-jewelry')} 
            className="btn-ghost-lime px-10 py-6 rounded-2xl text-base font-bold shadow-lg"
          >
            Create Custom Design
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;