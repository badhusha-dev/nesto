import { useState } from 'react';
import UserLayout from '../../components/layouts/UserLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  ArrowLeft,
  CreditCard,
  Clock,
  MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  // Mock cart data
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Pizza Margherita',
      vendor: 'Pizza Palace',
      price: 14.99,
      quantity: 2,
      image: '/placeholder-pizza.jpg',
      options: ['Extra cheese', 'Thin crust']
    },
    {
      id: 2,
      name: 'Chicken Burger',
      vendor: 'Burger Joint',
      price: 12.99,
      quantity: 1,
      image: '/placeholder-burger.jpg',
      options: ['No pickles', 'Extra sauce']
    },
    {
      id: 3,
      name: 'Fresh Bananas',
      vendor: 'Fresh Market',
      price: 3.99,
      quantity: 3,
      image: '/placeholder-bananas.jpg',
      options: []
    },
    {
      id: 4,
      name: 'Chocolate Chip Cookies',
      vendor: 'Quick Bites',
      price: 6.99,
      quantity: 1,
      image: '/placeholder-cookies.jpg',
      options: ['Warm']
    }
  ]);

  // Group items by vendor
  const itemsByVendor = cartItems.reduce((acc, item) => {
    if (!acc[item.vendor]) {
      acc[item.vendor] = [];
    }
    acc[item.vendor].push(item);
    return acc;
  }, {});

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(items => 
      items.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getDeliveryFee = () => {
    // Different delivery fees per vendor
    const vendors = Object.keys(itemsByVendor);
    return vendors.length * 2.99; // $2.99 per vendor
  };

  const getTax = () => {
    return getSubtotal() * 0.08; // 8% tax
  };

  const getTotal = () => {
    return getSubtotal() + getDeliveryFee() + getTax();
  };

  if (cartItems.length === 0) {
    return (
      <UserLayout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add items from vendors to get started!</p>
            <Link to="/shop">
              <Button className="bg-coral-500 hover:bg-coral-600">
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-gray-600 mt-1">{cartItems.length} items in your cart</p>
          </div>
          <Link to="/shop">
            <Button variant="outline" data-testid="continue-shopping">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(itemsByVendor).map(([vendor, items]) => (
              <Card key={vendor}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-coral-100 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-coral-600" />
                    </div>
                    <span>{vendor}</span>
                    <Badge variant="outline" className="ml-auto">
                      {items.length} item{items.length > 1 ? 's' : ''}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0"></div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.vendor}</p>
                        {item.options.length > 0 && (
                          <p className="text-xs text-gray-500 mt-1">
                            {item.options.join(', ')}
                          </p>
                        )}
                        <p className="font-semibold text-gray-900 mt-2">${item.price}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          data-testid={`decrease-${item.id}`}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                          className="w-16 text-center"
                          min="1"
                          data-testid={`quantity-${item.id}`}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          data-testid={`increase-${item.id}`}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 hover:text-red-700 mt-1"
                          data-testid={`remove-${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  {/* Vendor delivery info */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Estimated delivery: 25-30 minutes</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>Delivery fee: $2.99</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${getSubtotal().toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>${getDeliveryFee().toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${getTax().toFixed(2)}</span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${getTotal().toFixed(2)}</span>
                </div>
                
                <Button 
                  className="w-full bg-coral-500 hover:bg-coral-600" 
                  size="lg"
                  data-testid="proceed-to-checkout"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Proceed to Checkout
                </Button>
                
                {/* Promo Code */}
                <div className="pt-4">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Promo Code
                  </label>
                  <div className="flex space-x-2">
                    <Input placeholder="Enter code" data-testid="promo-code" />
                    <Button variant="outline" data-testid="apply-promo">
                      Apply
                    </Button>
                  </div>
                </div>
                
                {/* Delivery Info */}
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <h4 className="font-medium text-gray-900 mb-2">Delivery Information</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>📍 123 Main St, Apt 4B</p>
                    <p>🕒 Estimated time: 25-30 minutes</p>
                    <p>💳 Payment on delivery</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default Cart;