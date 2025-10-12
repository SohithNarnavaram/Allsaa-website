import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

const CartSidebar = () => {
  const { state, updateQuantity, removeItem, clearCart, toggleCart, closeCart } = useCart();

  if (!state.isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={closeCart}
      />
      
      {/* Sidebar */}
      <div 
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform"
        style={{
          background: 'linear-gradient(180deg, rgba(234, 156, 175, 0.08) 0%, rgba(194, 220, 128, 0.08) 100%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b-4" style={{ borderColor: '#c2dc80' }}>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-pink to-pink-light p-2.5 rounded-xl">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
                <span className="text-sm text-gray-600 font-medium">{state.totalItems} items</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-11 w-11 hover:bg-pink/10 rounded-xl"
              onClick={closeCart}
            >
              <X className="h-5 w-5 text-gray-700" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto">
            {state.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <div className="bg-gradient-to-br from-pink/20 to-lime/20 p-8 rounded-3xl mb-6">
                  <ShoppingBag className="h-16 w-16 text-pink" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Your cart is empty</h3>
                <p className="text-gray-600 mb-8 text-lg">
                  Start shopping to add items to your cart
                </p>
                <Button onClick={closeCart} className="btn-luxury text-base px-8 py-6 rounded-2xl">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="p-5 space-y-4">
                {state.items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl shadow-lg border-2 border-lime/20 hover:shadow-xl transition-all duration-300">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 line-clamp-2 mb-1">{item.name}</h4>
                      <p className="text-pink font-bold text-lg">₹{item.price.toLocaleString('en-IN')}</p>
                      
                      <div className="flex items-center gap-2 mt-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 rounded-xl border-2 border-lime/40 hover:bg-lime hover:border-lime"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        
                        <span className="w-10 text-center text-base font-bold text-gray-900">
                          {item.quantity}
                        </span>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-9 w-9 rounded-xl border-2 border-lime/40 hover:bg-lime hover:border-lime"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 ml-auto text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {state.items.length > 0 && (
            <div className="border-t-4 p-6 space-y-5 bg-white" style={{ borderColor: '#c2dc80' }}>
              {/* Subtotal */}
              <div className="bg-gradient-to-r from-pink/10 to-lime/10 rounded-2xl p-5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 font-medium">Subtotal:</span>
                  <span className="text-gray-900 font-bold text-lg">₹{state.totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 font-medium">Shipping:</span>
                  <span className="text-lime-dark font-bold">Free</span>
                </div>
                <div className="border-t-2 border-lime/20 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-bold text-xl">Total:</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-pink to-pink-dark bg-clip-text text-transparent">
                      ₹{state.totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button className="w-full btn-luxury text-base py-6 rounded-2xl shadow-xl hover:shadow-2xl">
                  Proceed to Checkout
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full py-6 rounded-2xl border-2 border-pink/30 hover:bg-pink/10 hover:border-pink font-semibold"
                  onClick={clearCart}
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;