import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { 
  TrendingUp, 
  Store, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Package,
  BarChart3,
  ArrowUpRight
} from 'lucide-react';

const AdminDashboard = () => {
  // Mock data for dashboard stats
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      change: '+20.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Active Users',
      value: '2,350',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Total Vendors',
      value: '145',
      change: '+8.2%',
      trend: 'up',
      icon: Store,
      color: 'text-purple-600'
    },
    {
      title: 'Orders Today',
      value: '156',
      change: '+12.5%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'text-coral-600'
    }
  ];

  const recentVendors = [
    { id: 1, name: 'Pizza Palace', category: 'Food', status: 'active', revenue: '$2,456' },
    { id: 2, name: 'Fresh Market', category: 'Groceries', status: 'pending', revenue: '$1,832' },
    { id: 3, name: 'Quick Bites', category: 'Snacks', status: 'active', revenue: '$945' },
    { id: 4, name: 'Health Plus', category: 'Essentials', status: 'active', revenue: '$1,234' }
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', vendor: 'Pizza Palace', amount: '$24.99', status: 'delivered' },
    { id: '#ORD-002', customer: 'Jane Smith', vendor: 'Fresh Market', amount: '$45.67', status: 'processing' },
    { id: '#ORD-003', customer: 'Bob Johnson', vendor: 'Quick Bites', amount: '$12.34', status: 'pending' },
    { id: '#ORD-004', customer: 'Alice Brown', vendor: 'Health Plus', amount: '$67.89', status: 'delivered' }
  ];

  const getStatusBadge = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      delivered: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your platform today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-1">
                        <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600">{stat.change}</span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg bg-gray-50`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts and Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Vendors */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Vendors</CardTitle>
              <Button variant="outline" size="sm" data-testid="view-all-vendors">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentVendors.map((vendor) => (
                  <div key={vendor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center">
                        <Store className="w-5 h-5 text-coral-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{vendor.name}</p>
                        <p className="text-sm text-gray-600">{vendor.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{vendor.revenue}</p>
                      <Badge className={`text-xs ${getStatusBadge(vendor.status)}`}>
                        {vendor.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
              <Button variant="outline" size="sm" data-testid="view-all-orders">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer} • {order.vendor}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{order.amount}</p>
                      <Badge className={`text-xs ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="bg-coral-500 hover:bg-coral-600" data-testid="action-add-vendor">
                <Store className="w-4 h-4 mr-2" />
                Add New Vendor
              </Button>
              <Button variant="outline" data-testid="action-manage-users">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
              <Button variant="outline" data-testid="action-view-analytics">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;