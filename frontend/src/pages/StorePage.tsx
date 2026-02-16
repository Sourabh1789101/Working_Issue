import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { getProductsApi, type Product } from '@/api/client';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

export default function StorePage() {
  const { user, logout } = useAuth();
  const { addToCart, items: cartItems, totalItems } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    const { data, error } = await getProductsApi();
    if (error) {
      setError(error);
    } else if (data?.data) {
      setProducts(data.data);
      // Initialize quantities to 1 for each product
      const initialQty: Record<string, number> = {};
      data.data.forEach((p) => {
        initialQty[p._id] = 1;
      });
      setQuantities(initialQty);
    }
    setLoading(false);
  };

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleAddToCart = (product: Product) => {
    const qty = quantities[product._id] || 1;
    addToCart(product, qty);
    
    // Show added feedback
    setAddedProducts((prev) => new Set(prev).add(product._id));
    setTimeout(() => {
      setAddedProducts((prev) => {
        const next = new Set(prev);
        next.delete(product._id);
        return next;
      });
    }, 2000);
  };

  const getCartItemCount = (productId: string) => {
    const item = cartItems.find((i) => i._id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">B2B Store</h1>
            <p className="text-slate-500 text-sm mt-1">Welcome, {user?.companyName || user?.username}</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/cart')}
              className="relative flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="font-medium">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button 
              onClick={logout}
              className="text-sm text-red-600 hover:text-red-800 font-medium"
            >
              Sign Out
            </button>
          </div>
        </header>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-slate-500 text-lg mt-4">Loading products...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
            <p className="text-slate-500 text-lg">No products found.</p>
            <p className="text-slate-400 text-sm mt-2">
              Run <code className="bg-slate-100 px-2 py-1 rounded">npm run seed:data</code> in the backend folder to add sample products.
            </p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const inCart = getCartItemCount(product._id);
              const isAdded = addedProducts.has(product._id);
              
              return (
                <div key={product._id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-shadow">
                  <div className="mb-4 flex justify-between items-start">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {product.category}
                    </span>
                    {inCart > 0 && (
                      <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                        {inCart} in cart
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{product.name}</h3>
                  <p className="text-slate-600 text-sm mb-2">SKU: {product.sku}</p>
                  <p className="text-slate-600 text-sm mb-4 flex-grow">{product.description}</p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-slate-900">${(product.price || 0).toFixed(2)}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-slate-300 rounded-lg">
                        <button
                          onClick={() => handleQuantityChange(product._id, -1)}
                          className="p-2 hover:bg-slate-100 transition-colors"
                          disabled={quantities[product._id] <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4 text-slate-600" />
                        </button>
                        <span className="px-4 py-1 font-medium text-slate-900 min-w-[3rem] text-center">
                          {quantities[product._id] || 1}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(product._id, 1)}
                          className="p-2 hover:bg-slate-100 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4 text-slate-600" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                          isAdded
                            ? 'bg-green-600 text-white'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {isAdded ? '✓ Added' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}