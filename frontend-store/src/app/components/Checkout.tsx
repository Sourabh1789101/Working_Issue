import { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, Trash2, Plus, Minus } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/client';

export function Checkout() {
  const { items, totalPrice, clearCart, removeFromCart, updateQuantity } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    company: '',
    contactPerson: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'net30',
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Pre-fill form with user data
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        company: user.companyName || '',
      }));
    }
  }, [user]);

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      setError('Cart is empty');
      return;
    }

    if (!formData.company || !formData.email) {
      setError('Please fill in company name and email');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const orderData = {
      customer: formData.company,
      email: formData.email,
      items: items.map((item) => ({
        productId: item._id,
        name: item.name,
        sku: item.sku || item.code || '',
        qty: item.quantity,
        price: item.price,
      })),
      total: totalPrice,
      shippingAddress: {
        company: formData.company,
        contactPerson: formData.contactPerson,
        address: formData.address,
        city: formData.city,
        zipCode: formData.zipCode,
      },
      paymentMethod: formData.paymentMethod,
    };

    const { data, error: apiError } = await createOrder(orderData);

    if (apiError) {
      setError(apiError);
      setIsSubmitting(false);
    } else if (data) {
      setOrderId(data._id);
      setOrderPlaced(true);
      clearCart();
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-primary mb-4">
              Order Placed Successfully!
            </h1>
            <p className="text-muted-foreground text-lg mb-2">
              Your order #{orderId.slice(-8).toUpperCase()} has been confirmed.
            </p>
            <p className="text-muted-foreground mb-8">
              Our team will review your order and contact you shortly.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/tracking"
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Track Order
              </Link>
              <Link
                to="/"
                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Back to Store
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Checkout</h1>
          <p className="text-muted-foreground">
            Review your order and complete purchase
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <strong className="font-bold">Error: </strong>
            <span>{error}</span>
          </div>
        )}

        {items.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add some products to get started!</p>
            <Link
              to="/store"
              className="inline-block px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cart Items */}
              <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-primary mb-6">Order Items</h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={`${item._id}-${item.material}-${item.size}`} className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">SKU: {item.sku || item.code}</p>
                        {item.material && <p className="text-sm text-gray-500">Material: {item.material}</p>}
                        {item.size && <p className="text-sm text-gray-500">Size: {item.size}</p>}
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-sm text-gray-600">Qty:</span>
                          <div className="flex items-center border border-gray-300 rounded">
                            <button
                              onClick={() => updateQuantity(item._id, item.quantity - 1)}
                              className="p-1 hover:bg-gray-100"
                              disabled={item.quantity <= 1}
                              title="Decrease quantity"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-3 font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item._id, item.quantity + 1)}
                              className="p-1 hover:bg-gray-100"
                              title="Increase quantity"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-sm text-gray-600">×</span>
                          <span className="font-semibold">${item.price.toFixed(2)}</span>
                          <span className="text-sm text-gray-600">=</span>
                          <span className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-500 hover:text-red-700 p-2"
                        title="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Information */}
              <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-primary mb-6">
                  Shipping Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Corporation"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      placeholder="email@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shipping Address
                    </label>
                    <input
                      type="text"
                      placeholder="123 Business Blvd"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      placeholder="New York"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      placeholder="10001"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-primary mb-6">
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 p-4 border-2 border-accent bg-accent/5 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="net30"
                      checked={formData.paymentMethod === 'net30'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-5 h-5 text-accent"
                    />
                    <div>
                      <div className="font-medium">Net 30 Terms</div>
                      <div className="text-sm text-muted-foreground">
                        Pay within 30 days of delivery
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input
                      type="radio"
                      name="payment"
                      value="po"
                      checked={formData.paymentMethod === 'po'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-5 h-5 text-accent"
                    />
                    <div>
                      <div className="font-medium">Purchase Order</div>
                      <div className="text-sm text-muted-foreground">
                        Submit PO for approval
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input
                      type="radio"
                      name="payment"
                      value="creditcard"
                      checked={formData.paymentMethod === 'creditcard'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-5 h-5 text-accent"
                    />
                    <div>
                      <div className="font-medium">Credit Card</div>
                      <div className="text-sm text-muted-foreground">
                        Immediate payment
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200 sticky top-24">
                <h2 className="text-xl font-bold text-primary mb-6">
                  Order Summary
                </h2>

                <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax:</span>
                    <span className="font-medium">Calculated at checkout</span>
                  </div>
                </div>

                {/* Shipping Badge */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 text-green-700">
                    <Truck className="w-5 h-5" />
                    <span className="font-medium">Free & Fast Shipping</span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">
                    Delivery in 3-5 business days
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between text-xl font-bold text-primary">
                    <span>Total:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting || items.length === 0}
                  className="w-full bg-accent hover:bg-accent/90 text-white py-4 rounded-lg transition-colors font-bold text-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Placing Order...' : 'Place Bulk Order'}
                </button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  By placing this order, you agree to our terms of service
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
