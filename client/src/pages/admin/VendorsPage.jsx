import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  Store, 
  Edit, 
  Trash2, 
  MapPin,
  Star,
  Package,
  TrendingUp
} from 'lucide-react';

const VendorsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock vendors data
  const vendors = [
    {
      id: 1,
      name: 'Pizza Palace',
      category: 'Food',
      owner: 'Mario Rossi',
      email: 'mario@pizzapalace.com',
      phone: '+1 (555) 123-4567',
      address: '123 Main St, New York, NY',
      status: 'active',
      rating: 4.8,
      totalOrders: 1250,
      revenue: '$15,420',
      joinedAt: '2023-08-15'
    },
    {
      id: 2,
      name: 'Fresh Market',
      category: 'Groceries',
      owner: 'Sarah Johnson',
      email: 'sarah@freshmarket.com',
      phone: '+1 (555) 234-5678',
      address: '456 Oak Ave, New York, NY',
      status: 'active',
      rating: 4.6,
      totalOrders: 890,
      revenue: '$12,350',
      joinedAt: '2023-09-20'
    },
    {
      id: 3,
      name: 'Quick Bites',
      category: 'Snacks',
      owner: 'Mike Chen',
      email: 'mike@quickbites.com',
      phone: '+1 (555) 345-6789',
      address: '789 Pine St, New York, NY',
      status: 'pending',
      rating: 4.2,
      totalOrders: 456,
      revenue: '$5,680',
      joinedAt: '2024-01-10'
    },
    {
      id: 4,
      name: 'Health Plus',
      category: 'Essentials',
      owner: 'Dr. Lisa Wang',
      email: 'lisa@healthplus.com',
      phone: '+1 (555) 456-7890',
      address: '321 Elm St, New York, NY',
      status: 'inactive',
      rating: 4.9,
      totalOrders: 1120,
      revenue: '$18,900',
      joinedAt: '2023-07-05'
    },
    {
      id: 5,
      name: 'Coffee Corner',
      category: 'Food',
      owner: 'James Brown',
      email: 'james@coffeecorner.com',
      phone: '+1 (555) 567-8901',
      address: '654 Maple Ave, New York, NY',
      status: 'active',
      rating: 4.7,
      totalOrders: 2340,
      revenue: '$24,680',
      joinedAt: '2023-06-12'
    }
  ];

  const getInitials = (name) => {
    return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
  };

  const getCategoryBadge = (category) => {
    const colors = {
      Food: 'bg-orange-100 text-orange-800',
      Groceries: 'bg-green-100 text-green-800',
      Snacks: 'bg-purple-100 text-purple-800',
      Essentials: 'bg-blue-100 text-blue-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // Filter vendors
  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = 
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || vendor.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || vendor.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categoryStats = {
    total: vendors.length,
    food: vendors.filter(v => v.category === 'Food').length,
    groceries: vendors.filter(v => v.category === 'Groceries').length,
    snacks: vendors.filter(v => v.category === 'Snacks').length,
    essentials: vendors.filter(v => v.category === 'Essentials').length
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Vendors Management</h1>
            <p className="text-gray-600">Manage all vendors across the platform</p>
          </div>
          <Button className="bg-coral-500 hover:bg-coral-600" data-testid="add-vendor-button">
            <Store className="w-4 h-4 mr-2" />
            Add Vendor
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{categoryStats.total}</p>
                <p className="text-sm text-gray-600">Total Vendors</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">{categoryStats.food}</p>
                <p className="text-sm text-gray-600">Food</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{categoryStats.groceries}</p>
                <p className="text-sm text-gray-600">Groceries</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{categoryStats.snacks}</p>
                <p className="text-sm text-gray-600">Snacks</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{categoryStats.essentials}</p>
                <p className="text-sm text-gray-600">Essentials</p>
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
                    placeholder="Search vendors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="search-vendors"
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
                    <DropdownMenuItem onClick={() => setFilterCategory('Food')}>
                      Food
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterCategory('Groceries')}>
                      Groceries
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterCategory('Snacks')}>
                      Snacks
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterCategory('Essentials')}>
                      Essentials
                    </DropdownMenuItem>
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
                    <DropdownMenuItem onClick={() => setFilterStatus('pending')}>
                      Pending
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('inactive')}>
                      Inactive
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Vendors Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredVendors.map((vendor) => (
                <Card key={vendor.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-coral-100 text-coral-700">
                            {getInitials(vendor.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-gray-900">{vendor.name}</h3>
                          <p className="text-sm text-gray-600">{vendor.owner}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={`text-xs ${getCategoryBadge(vendor.category)}`}>
                              {vendor.category}
                            </Badge>
                            <Badge className={`text-xs ${getStatusBadge(vendor.status)}`}>
                              {vendor.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" data-testid={`vendor-actions-${vendor.id}`}>
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Vendor
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Vendor
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{vendor.address}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{vendor.rating} rating</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-lg font-semibold text-gray-900">{vendor.totalOrders}</p>
                        <p className="text-xs text-gray-600">Orders</p>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-green-600">{vendor.revenue}</p>
                        <p className="text-xs text-gray-600">Revenue</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Joined</p>
                        <p className="text-sm font-medium text-gray-900">{vendor.joinedAt}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredVendors.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No vendors found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default VendorsPage;