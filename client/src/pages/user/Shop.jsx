import { useState } from 'react';
import UserLayout from '../../components/layouts/UserLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  Star, 
  Clock,
  ShoppingCart,
  MapPin,
  Grid,
  List
} from 'lucide-react';

const Shop = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [viewMode, setViewMode] = useState('grid');

  // Mock data for shop page
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'food', label: 'Food & Restaurants' },
    { value: 'groceries', label: 'Groceries' },
    { value: 'snacks', label: 'Snacks & Beverages' },
    { value: 'essentials', label: 'Health & Essentials' }
  ];

  const vendors = [
    {
      id: 1,
      name: 'Pizza Palace',
      category: 'food',
      description: 'Authentic Italian pizza and pasta',
      rating: 4.8,
      reviewCount: 1205,
      deliveryTime: '25-30 min',
      deliveryFee: 2.99,
      minOrder: 15.00,
      address: '123 Main St, Downtown',
      image: '/placeholder-restaurant.jpg',
      tags: ['Pizza', 'Italian', 'Fast Food'],
      isOpen: true,
      featured: true
    },
    {
      id: 2,
      name: 'Fresh Market',
      category: 'groceries',
      description: 'Fresh produce and organic groceries',
      rating: 4.6,
      reviewCount: 890,
      deliveryTime: '35-45 min',
      deliveryFee: 1.99,
      minOrder: 25.00,
      address: '456 Oak Ave, Riverside',
      image: '/placeholder-grocery.jpg',
      tags: ['Fresh', 'Organic', 'Local'],
      isOpen: true,
      featured: false
    },
    {
      id: 3,
      name: 'Quick Bites',
      category: 'snacks',
      description: 'Quick snacks and refreshing drinks',
      rating: 4.4,
      reviewCount: 567,
      deliveryTime: '15-20 min',
      deliveryFee: 0.99,
      minOrder: 10.00,
      address: '789 Pine St, Midtown',
      image: '/placeholder-snacks.jpg',
      tags: ['Snacks', 'Drinks', 'Quick'],
      isOpen: true,
      featured: false
    },
    {
      id: 4,
      name: 'Health Plus Pharmacy',
      category: 'essentials',
      description: 'Health products and wellness essentials',
      rating: 4.9,
      reviewCount: 432,
      deliveryTime: '40-50 min',
      deliveryFee: 3.99,
      minOrder: 20.00,
      address: '321 Elm St, Uptown',
      image: '/placeholder-pharmacy.jpg',
      tags: ['Health', 'Wellness', 'Pharmacy'],
      isOpen: false,
      featured: true
    },
    {
      id: 5,
      name: 'Burger Joint',
      category: 'food',
      description: 'Gourmet burgers and crispy fries',
      rating: 4.5,
      reviewCount: 923,
      deliveryTime: '20-25 min',
      deliveryFee: 2.49,
      minOrder: 12.00,
      address: '654 Maple Ave, Southside',
      image: '/placeholder-burger.jpg',
      tags: ['Burgers', 'American', 'Grill'],
      isOpen: true,
      featured: false
    },
    {
      id: 6,
      name: 'Coffee Corner',
      category: 'snacks',
      description: 'Premium coffee and pastries',
      rating: 4.7,
      reviewCount: 1340,
      deliveryTime: '10-15 min',
      deliveryFee: 1.49,
      minOrder: 8.00,
      address: '987 Cedar Rd, Westside',
      image: '/placeholder-coffee.jpg',
      tags: ['Coffee', 'Pastries', 'Breakfast'],
      isOpen: true,
      featured: true
    }
  ];

  // Filter and sort vendors
  const filteredVendors = vendors
    .filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          vendor.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          vendor.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'delivery-time':
          return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        case 'delivery-fee':
          return a.deliveryFee - b.deliveryFee;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const VendorCard = ({ vendor }) => (
    <Card className={`hover:shadow-md transition-shadow cursor-pointer ${!vendor.isOpen ? 'opacity-75' : ''}`} data-testid={`vendor-card-${vendor.id}`}>
      <CardContent className="p-0">
        <div className="relative">
          <div className="h-40 bg-gray-200 rounded-t-lg"></div>
          {vendor.featured && (
            <Badge className="absolute top-2 left-2 bg-coral-500 text-white">
              Featured
            </Badge>
          )}
          {!vendor.isOpen && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-t-lg flex items-center justify-center">
              <Badge variant="destructive">Closed</Badge>
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900">{vendor.name}</h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium">{vendor.rating}</span>
              <span className="text-xs text-gray-500">({vendor.reviewCount})</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-3">{vendor.description}</p>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{vendor.deliveryTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span className="truncate">{vendor.address}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {vendor.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <p>Delivery: ${vendor.deliveryFee} • Min: ${vendor.minOrder}</p>
            </div>
            <Button 
              size="sm" 
              disabled={!vendor.isOpen}
              className="bg-coral-500 hover:bg-coral-600 disabled:opacity-50"
              data-testid={`order-button-${vendor.id}`}
            >
              {vendor.isOpen ? 'Order Now' : 'Closed'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const VendorListItem = ({ vendor }) => (
    <Card className={`hover:shadow-md transition-shadow cursor-pointer ${!vendor.isOpen ? 'opacity-75' : ''}`} data-testid={`vendor-list-${vendor.id}`}>
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
            {vendor.featured && (
              <Badge className="absolute -top-1 -right-1 bg-coral-500 text-white text-xs">
                ★
              </Badge>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-semibold text-gray-900">{vendor.name}</h3>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">{vendor.rating}</span>
                <span className="text-xs text-gray-500">({vendor.reviewCount})</span>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-2">{vendor.description}</p>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{vendor.deliveryTime}</span>
              </div>
              <span>Delivery: ${vendor.deliveryFee}</span>
              <span>Min: ${vendor.minOrder}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {vendor.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <Button 
                size="sm" 
                disabled={!vendor.isOpen}
                className="bg-coral-500 hover:bg-coral-600 disabled:opacity-50"
              >
                {vendor.isOpen ? 'Order Now' : 'Closed'}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <UserLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop</h1>
          <p className="text-gray-600">Discover amazing vendors and products near you</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search vendors, food, products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="search-vendors"
              />
            </div>
            
            {/* Filters */}
            <div className="flex gap-4 items-center">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48" data-testid="category-filter">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48" data-testid="sort-filter">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="delivery-time">Delivery Time</SelectItem>
                  <SelectItem value="delivery-fee">Delivery Fee</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
              
              {/* View Mode Toggle */}
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                  data-testid="grid-view"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                  data-testid="list-view"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            {filteredVendors.length} {filteredVendors.length === 1 ? 'vendor' : 'vendors'} found
          </p>
        </div>

        {/* Vendors */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredVendors.map((vendor) => (
              <VendorListItem key={vendor.id} vendor={vendor} />
            ))}
          </div>
        )}

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No vendors found</h3>
            <p className="text-gray-600">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </UserLayout>
  );
};

export default Shop;