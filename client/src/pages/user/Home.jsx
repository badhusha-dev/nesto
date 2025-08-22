import { useState } from 'react';
import UserLayout from '../../components/layouts/UserLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Search, 
  ShoppingCart, 
  Star, 
  Clock,
  Utensils,
  ShoppingBag,
  Package,
  Heart,
  TrendingUp
} from 'lucide-react';

const UserHome = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for user home page
  const categories = [
    { id: 'food', name: 'Food', icon: Utensils, description: 'Restaurants & Fast Food', count: 24 },
    { id: 'groceries', name: 'Groceries', icon: ShoppingBag, description: 'Fresh & Pantry Items', count: 18 },
    { id: 'snacks', name: 'Snacks', icon: Package, description: 'Treats & Beverages', count: 12 },
    { id: 'essentials', name: 'Essentials', icon: Heart, description: 'Health & Household', count: 8 }
  ];

  const featuredVendors = [
    {
      id: 1,
      name: 'Pizza Palace',
      category: 'Food',
      rating: 4.8,
      deliveryTime: '25-30 min',
      deliveryFee: 2.99,
      image: '/placeholder-restaurant.jpg',
      tags: ['Pizza', 'Italian', 'Fast Food']
    },
    {
      id: 2,
      name: 'Fresh Market',
      category: 'Groceries',
      rating: 4.6,
      deliveryTime: '35-45 min',
      deliveryFee: 1.99,
      image: '/placeholder-grocery.jpg',
      tags: ['Fresh', 'Organic', 'Local']
    },
    {
      id: 3,
      name: 'Quick Bites',
      category: 'Snacks',
      rating: 4.4,
      deliveryTime: '15-20 min',
      deliveryFee: 0.99,
      image: '/placeholder-snacks.jpg',
      tags: ['Snacks', 'Quick', 'Affordable']
    },
    {
      id: 4,
      name: 'Health Plus',
      category: 'Essentials',
      rating: 4.9,
      deliveryTime: '40-50 min',
      deliveryFee: 3.99,
      image: '/placeholder-pharmacy.jpg',
      tags: ['Health', 'Wellness', 'Pharmacy']
    }
  ];

  const popularProducts = [
    {
      id: 1,
      name: 'Pizza Margherita',
      vendor: 'Pizza Palace',
      price: 14.99,
      rating: 4.8,
      image: '/placeholder-pizza.jpg',
      discount: 15
    },
    {
      id: 2,
      name: 'Fresh Bananas',
      vendor: 'Fresh Market',
      price: 3.99,
      rating: 4.6,
      image: '/placeholder-bananas.jpg',
      discount: null
    },
    {
      id: 3,
      name: 'Chocolate Chip Cookies',
      vendor: 'Quick Bites',
      price: 6.99,
      rating: 4.7,
      image: '/placeholder-cookies.jpg',
      discount: 10
    },
    {
      id: 4,
      name: 'Vitamin C Tablets',
      vendor: 'Health Plus',
      price: 12.99,
      rating: 4.9,
      image: '/placeholder-vitamins.jpg',
      discount: null
    }
  ];

  return (
    <UserLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-coral-500 to-coral-600 text-white rounded-xl p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Welcome back, {user?.firstName || 'there'}!
              </h1>
              <p className="text-lg text-coral-100 mb-6">
                Everything you need, delivered to your nest. Fast, fresh, and convenient.
              </p>
              
              {/* Search Bar */}
              <div className="flex items-center bg-white rounded-lg px-4 py-3 shadow-lg max-w-md">
                <Search className="text-coral-500 mr-3 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search for restaurants, groceries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-none outline-none flex-1 text-gray-700 bg-transparent"
                  data-testid="hero-search"
                />
              </div>
            </div>
            
            <div className="text-center lg:text-right">
              <div className="inline-block bg-white bg-opacity-10 rounded-lg p-6">
                <TrendingUp className="w-12 h-12 mx-auto mb-2" />
                <p className="text-sm text-coral-100">Track your orders</p>
                <p className="text-lg font-semibold">Real-time updates</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.id} className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`category-${category.id}`}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-coral-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-coral-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                    <Badge variant="outline" className="text-xs">
                      {category.count} stores
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Featured Vendors */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Vendors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVendors.map((vendor) => (
              <Card key={vendor.id} className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`vendor-${vendor.id}`}>
                <CardContent className="p-0">
                  <div className="h-32 bg-gray-200 rounded-t-lg"></div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{vendor.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{vendor.category}</p>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium">{vendor.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{vendor.deliveryTime}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {vendor.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Delivery: ${vendor.deliveryFee}
                      </span>
                      <Button size="sm" className="bg-coral-500 hover:bg-coral-600">
                        Order Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Popular Products */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular This Week</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`product-${product.id}`}>
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="h-32 bg-gray-200 rounded-t-lg"></div>
                    {product.discount && (
                      <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                        -{product.discount}%
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{product.vendor}</p>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900">${product.price}</span>
                        {product.discount && (
                          <span className="text-sm text-gray-500 line-through">
                            ${(product.price / (1 - product.discount / 100)).toFixed(2)}
                          </span>
                        )}
                      </div>
                      <Button size="sm" variant="outline" data-testid={`add-to-cart-${product.id}`}>
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </UserLayout>
  );
};

export default UserHome;