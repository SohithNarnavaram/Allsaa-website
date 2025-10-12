import { useState } from 'react';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  isNew?: boolean;
  isSale?: boolean;
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  originalPrice, 
  rating, 
  reviewCount, 
  imageUrl, 
  isNew, 
  isSale 
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      imageUrl,
    });
  };

  const handleToggleFavorite = () => {
    if (isFavorite(id)) {
      removeFromFavorites(id);
    } else {
      addToFavorites({
        id,
        name,
        price,
        imageUrl,
      });
    }
  };

  const handleProductClick = () => {
    navigate(`/product/${id}`);
  };

  return (
    <div 
      className="group bg-white overflow-hidden border-3 border-white hover:border-lime/40 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={handleProductClick}>
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-pink/20 to-lime/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isNew && (
            <span className="px-3 py-1.5 text-xs font-bold bg-gradient-to-r from-lime to-lime-light text-gray-900 rounded-full shadow-lg border-2 border-white">
              ✨ New
            </span>
          )}
          {isSale && (
            <span className="px-3 py-1.5 text-xs font-bold bg-gradient-to-r from-pink to-pink-light text-white rounded-full shadow-lg border-2 border-white">
              🔥 Sale
            </span>
          )}
        </div>
        
        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 h-11 w-11 bg-white/95 backdrop-blur hover:bg-white rounded-xl shadow-lg transition-all duration-300 hover:scale-110"
          onClick={(e) => {
            e.stopPropagation();
            handleToggleFavorite();
          }}
        >
          <Heart 
            className={`h-5 w-5 transition-colors ${
              isFavorite(id) ? 'fill-pink text-pink' : 'text-gray-400 hover:text-pink'
            }`} 
          />
        </Button>
        
        {/* Quick Add Button */}
        <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <Button 
            className="btn-luxury px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl hover:scale-105" 
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            Quick Add
          </Button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-5 space-y-3">
        <div className="space-y-2">
          <h3 
            className="font-semibold text-gray-900 line-clamp-2 hover:text-pink transition-colors cursor-pointer text-base"
            onClick={handleProductClick}
          >
            {name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(rating)
                      ? 'fill-pink text-pink'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 font-medium">
              ({reviewCount})
            </span>
          </div>
        </div>
        
        {/* Price */}
        <div className="flex items-center gap-3 pt-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-pink to-pink-dark bg-clip-text text-transparent">
            ₹{price.toLocaleString('en-IN')}
          </span>
          {originalPrice && (
            <span className="text-sm text-gray-400 line-through font-medium">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;