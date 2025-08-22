import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { 
  ShoppingBag, 
  DollarSign, 
  Star, 
  Clock,
  Package,
  Users,
  TrendingUp,
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';

const VendorDashboard = () => {
  // Mock data for vendor dashboard
  const stats = [
    {
      title: 'Today\'s Revenue',
      value: '$1,245',
      change: '+18.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Orders Today',
      value: '24',
      change: '+12.3%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'text-blue-600'
    },
    {
      title: 'Average Rating',
      value: '4.8',
      change: '+0.2',
      trend: 'up',
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      title: 'Active Products',
      value: '156',
      change: '+5',
      trend: 'up',
      icon: Package,
      color: 'text-purple-600'
    }
  ];

  const recentOrders = [
    { 
      id: '#VND-001', 
      customer: 'John Doe', 
      items: 'Pizza Margherita x2, Coke x1',
      amount: '$24.99', 
      status: 'preparing',
      time: '5 mins ago'
    },
    { 
      id: '#VND-002', 
      customer: 'Jane Smith', 
      items: 'Chicken Burger, Fries',
      amount: '$18.50', 
      status: 'ready',
      time: '12 mins ago'
    },
    { 
      id: '#VND-003', 
      customer: 'Bob Johnson', 
      items: 'Caesar Salad, Water',
      amount: '$12.75', 
      status: 'delivered',
      time: '25 mins ago'
    },
    { 
      id: '#VND-004', 
      customer: 'Alice Brown', 
      items: 'Pasta Carbonara',
      amount: '$16.99', 
      status: 'pending',
      time: '32 mins ago'
    }
  ];

  const topProducts = [
    { name: 'Pizza Margherita', sales: 145, revenue: '$2,175', trend: '+12%' },
    { name: 'Chicken Burger', sales: 98, revenue: '$1,470', trend: '+8%' },
    { name: 'Caesar Salad', sales: 76, revenue: '$969', trend: '+15%' },
    { name: 'Pasta Carbonara', sales: 63, revenue: '$1,071', trend: '+5%' }
  ];

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      preparing: 'bg-blue-100 text-blue-800',
      ready: 'bg-green-100 text-green-800',
      delivered: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusAction = (status) => {
    const actions = {
      pending: 'Accept',
      preparing: 'Mark Ready',
      ready: 'Mark Delivered',
      delivered: 'Completed'
    };
    return actions[status] || 'Update';
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendor Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's how your store is performing today.</p>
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

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-gray-900">{order.id}</p>
                        <Badge className={`text-xs ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{order.customer}</p>
                      <p className="text-xs text-gray-500 mt-1">{order.items}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-green-600">{order.amount}</span>
                        <span className="text-xs text-gray-500">{order.time}</span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <Button 
                        size="sm" 
                        variant={order.status === 'delivered' ? 'outline' : 'default'}
                        className={order.status !== 'delivered' ? 'bg-coral-500 hover:bg-coral-600' : ''}
                        data-testid={`order-action-${order.id}`}
                      >
                        {getStatusAction(order.status)}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Top Products</CardTitle>
              <Button variant="outline" size="sm" data-testid="view-all-products">
                Manage Products
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-coral-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.sales} sales</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{product.revenue}</p>
                      <div className="flex items-center">
                        <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                        <span className="text-xs text-green-600">{product.trend}</span>
                      </div>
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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Button className="bg-coral-500 hover:bg-coral-600" data-testid="action-add-product">
                <Package className="w-4 h-4 mr-2" />
                Add Product
              </Button>
              <Button variant="outline" data-testid="action-manage-staff">
                <Users className="w-4 h-4 mr-2" />
                Manage Staff
              </Button>
              <Button variant="outline" data-testid="action-view-analytics">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" data-testid="action-store-settings">
                <MoreHorizontal className="w-4 h-4 mr-2" />
                Store Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default VendorDashboard;