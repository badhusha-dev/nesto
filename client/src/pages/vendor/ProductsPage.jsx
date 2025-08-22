import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  EyeOff,
  Package,
  DollarSign,
  Star,
  TrendingUp
} from 'lucide-react';

const ProductsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock products data
  const products = [
    {
      id: 1,
      name: 'Pizza Margherita',
      description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
      category: 'Pizza',
      price: 14.99,
      cost: 8.50,
      status: 'active',
      inventory: 50,
      sales: 145,
      rating: 4.8,
      image: '/placeholder-pizza.jpg'
    },
    {
      id: 2,
      name: 'Chicken Burger',
      description: 'Grilled chicken breast with lettuce, tomato, and mayo',
      category: 'Burgers',
      price: 12.99,
      cost: 7.25,
      status: 'active',
      inventory: 30,
      sales: 98,
      rating: 4.6,
      image: '/placeholder-burger.jpg'
    },
    {
      id: 3,
      name: 'Caesar Salad',
      description: 'Fresh romaine lettuce with parmesan, croutons, and caesar dressing',
      category: 'Salads',
      price: 9.99,
      cost: 4.50,
      status: 'active',
      inventory: 25,
      sales: 76,
      rating: 4.4,
      image: '/placeholder-salad.jpg'
    },
    {
      id: 4,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon, eggs, and parmesan cheese',
      category: 'Pasta',
      price: 13.99,
      cost: 6.75,
      status: 'inactive',
      inventory: 0,
      sales: 63,
      rating: 4.7,
      image: '/placeholder-pasta.jpg'
    },
    {
      id: 5,
      name: 'Pepperoni Pizza',
      description: 'Classic pizza with tomato sauce, mozzarella, and pepperoni',
      category: 'Pizza',
      price: 16.99,
      cost: 9.25,
      status: 'active',
      inventory: 40,
      sales: 132,
      rating: 4.9,
      image: '/placeholder-pizza.jpg'
    },
    {
      id: 6,
      name: 'Fish Tacos',
      description: 'Grilled fish with cabbage slaw and chipotle mayo in corn tortillas',
      category: 'Mexican',
      price: 11.99,
      cost: 6.50,
      status: 'draft',
      inventory: 20,
      sales: 0,
      rating: 0,
      image: '/placeholder-tacos.jpg'
    }
  ];

  const getCategoryBadge = (category) => {
    const colors = {
      Pizza: 'bg-red-100 text-red-800',
      Burgers: 'bg-orange-100 text-orange-800',
      Salads: 'bg-green-100 text-green-800',
      Pasta: 'bg-yellow-100 text-yellow-800',
      Mexican: 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      draft: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <Eye className="w-4 h-4 text-green-500" />;
      case 'inactive':
        return <EyeOff className="w-4 h-4 text-gray-500" />;
      case 'draft':
        return <Package className="w-4 h-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const getProfit = (price, cost) => {
    return ((price - cost) / price * 100).toFixed(1);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categoryStats = {
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    inactive: products.filter(p => p.status === 'inactive').length,
    draft: products.filter(p => p.status === 'draft').length
  };

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Products Management</h1>
            <p className="text-gray-600">Manage your menu items and inventory</p>
          </div>
          <Button className="bg-coral-500 hover:bg-coral-600" data-testid="add-product-button">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{categoryStats.total}</p>
                <p className="text-sm text-gray-600">Total Products</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{categoryStats.active}</p>
                <p className="text-sm text-gray-600">Active</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-600">{categoryStats.inactive}</p>
                <p className="text-sm text-gray-600">Inactive</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{categoryStats.draft}</p>
                <p className="text-sm text-gray-600">Draft</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex flex-1 gap-4 w-full sm:w-auto">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="search-products"
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" data-testid="filter-category">
                      <Filter className="w-4 h-4 mr-2" />
                      {filterCategory === 'all' ? 'All Categories' : filterCategory}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterCategory('all')}>
                      All Categories
                    </DropdownMenuItem>
                    {categories.map(category => (
                      <DropdownMenuItem key={category} onClick={() => setFilterCategory(category)}>
                        {category}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" data-testid="filter-status">
                      <Filter className="w-4 h-4 mr-2" />
                      {filterStatus === 'all' ? 'All Status' : filterStatus}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterStatus('all')}>
                      All Status
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('active')}>
                      Active
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('inactive')}>
                      Inactive
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('draft')}>
                      Draft
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Products Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{product.name}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={`text-xs ${getCategoryBadge(product.category)}`}>
                              {product.category}
                            </Badge>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(product.status)}
                              <Badge className={`text-xs ${getStatusBadge(product.status)}`}>
                                {product.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" data-testid={`product-actions-${product.id}`}>
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Product
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            {product.status === 'active' ? (
                              <>
                                <EyeOff className="mr-2 h-4 w-4" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <Eye className="mr-2 h-4 w-4" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Product
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Price</p>
                        <p className="text-lg font-semibold text-green-600">${product.price}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Profit Margin</p>
                        <p className="text-lg font-semibold text-blue-600">{getProfit(product.price, product.cost)}%</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center text-sm">
                      <div>
                        <p className="text-gray-600">Stock</p>
                        <p className={`font-medium ${product.inventory > 10 ? 'text-green-600' : 'text-red-600'}`}>
                          {product.inventory}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Sales</p>
                        <p className="font-medium text-gray-900">{product.sales}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Rating</p>
                        <div className="flex items-center justify-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-500" />
                          <p className="font-medium text-gray-900">{product.rating || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No products found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProductsPage;