import { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state, toggleCart } = useCart();
  const { state: favoritesState } = useFavorites();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 shadow-lg backdrop-blur-md" style={{ 
      background: 'linear-gradient(135deg, #c2dc80 0%, #d4e69a 100%)',
      borderColor: '#ea9caf'
    }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo with gradient and icon */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="bg-white/90 p-2.5 rounded-2xl shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
              <Sparkles className="h-6 w-6 text-pink" />
            </div>
            <div>
              <h1 className="text-3xl league-spartan font-bold bg-gradient-to-r from-pink to-pink-dark bg-clip-text text-transparent">
                Allsaa
              </h1>
              <p className="text-xs text-gray-700 font-medium">Luxury Jewelry</p>
            </div>
          </div>

          {/* Desktop Navigation - Enhanced */}
          <nav className="hidden md:flex items-center gap-2">
            <button 
              onClick={() => navigate('/')}
              className="px-5 py-2.5 text-sm font-semibold text-gray-800 rounded-xl hover:bg-white/80 hover:text-pink transition-all duration-300 hover:shadow-md"
            >
              Home
            </button>
            <button 
              onClick={() => navigate('/')}
              className="px-5 py-2.5 text-sm font-semibold text-gray-800 rounded-xl hover:bg-white/80 hover:text-pink transition-all duration-300 hover:shadow-md"
            >
              Products
            </button>
            <button 
              onClick={() => navigate('/custom-jewelry')}
              className="px-5 py-2.5 text-sm font-semibold text-gray-800 rounded-xl hover:bg-white/80 hover:text-pink transition-all duration-300 hover:shadow-md"
            >
              Custom Jewelry
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="px-5 py-2.5 text-sm font-semibold text-gray-800 rounded-xl hover:bg-white/80 hover:text-pink transition-all duration-300 hover:shadow-md"
            >
              Contact
            </button>
          </nav>

          {/* Desktop Actions - Enhanced with badges */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-11 w-11 text-gray-800 hover:bg-white/80 hover:text-pink rounded-xl transition-all duration-300 hover:shadow-md"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-11 w-11 text-gray-800 hover:bg-white/80 hover:text-pink rounded-xl transition-all duration-300 hover:shadow-md relative"
              onClick={() => navigate('/custom-jewelry')}
            >
              <Heart className="h-5 w-5" />
              {favoritesState.items.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-br from-pink to-pink-light text-xs text-white flex items-center justify-center font-bold shadow-lg">
                  {favoritesState.items.length}
                </span>
              )}
            </Button>
            
            <Button 
              className="h-11 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #ea9caf, #f0b5c3)' }}
              onClick={toggleCart}
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              <span className="text-white">Cart</span>
              {state.totalItems > 0 && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-white text-pink text-xs font-bold">
                  {state.totalItems}
                </span>
              )}
            </Button>
          </div>

          {/* Mobile Menu Button - Enhanced */}
          <div className="flex md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 text-gray-800 hover:bg-white/80 rounded-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation - Enhanced */}
        {isMenuOpen && (
          <div className="md:hidden border-t-2 border-pink/30 bg-white/90 backdrop-blur-md rounded-b-2xl shadow-xl mb-2">
            <div className="px-4 py-6 space-y-3">
              <button 
                onClick={() => {
                  navigate('/');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-pink/10 hover:text-pink rounded-xl transition-all"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  navigate('/');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-pink/10 hover:text-pink rounded-xl transition-all"
              >
                Products
              </button>
              <button 
                onClick={() => {
                  navigate('/custom-jewelry');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-pink/10 hover:text-pink rounded-xl transition-all"
              >
                Custom Jewelry
              </button>
              <button 
                onClick={() => {
                  navigate('/contact');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-pink/10 hover:text-pink rounded-xl transition-all"
              >
                Contact
              </button>
              
              <div className="pt-4 border-t-2 border-pink/20 flex items-center justify-around">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-12 w-12 text-gray-800 hover:bg-pink/10 rounded-xl"
                >
                  <Search className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-12 w-12 text-gray-800 hover:bg-pink/10 rounded-xl relative"
                  onClick={() => {
                    navigate('/custom-jewelry');
                    setIsMenuOpen(false);
                  }}
                >
                  <Heart className="h-5 w-5" />
                  {favoritesState.items.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-pink text-xs text-white flex items-center justify-center font-bold">
                      {favoritesState.items.length}
                    </span>
                  )}
                </Button>
                <Button 
                  size="icon" 
                  className="h-12 w-12 rounded-xl shadow-lg relative"
                  style={{ background: 'linear-gradient(135deg, #ea9caf, #f0b5c3)' }}
                  onClick={() => {
                    toggleCart();
                    setIsMenuOpen(false);
                  }}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {state.totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-white text-pink text-xs flex items-center justify-center font-bold">
                      {state.totalItems}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;