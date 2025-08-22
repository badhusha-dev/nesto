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
  Clock, 
  CheckCircle, 
  Truck,
  Package,
  AlertCircle,
  DollarSign,
  Calendar,
  User
} from 'lucide-react';

const OrdersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTimeframe, setFilterTimeframe] = useState('today');

  // Mock orders data
  const orders = [
    {
      id: '#VND-001',
      customerName: 'John Doe',
      customerPhone: '+1 (555) 123-4567',
      items: [
        { name: 'Pizza Margherita', quantity: 2, price: 14.99 },
        { name: 'Coke', quantity: 1, price: 2.99 }
      ],
      total: 32.97,
      status: 'pending',
      orderTime: '2024-01-20 10:30 AM',
      estimatedTime: '25-30 mins',
      paymentMethod: 'Credit Card',
      deliveryAddress: '123 Main St, Apt 4B, New York, NY 10001',
      notes: 'Extra cheese, no onions'
    },
    {
      id: '#VND-002',
      customerName: 'Jane Smith',
      customerPhone: '+1 (555) 234-5678',
      items: [
        { name: 'Chicken Burger', quantity: 1, price: 12.99 },
        { name: 'Fries', quantity: 1, price: 4.99 }
      ],
      total: 17.98,
      status: 'preparing',
      orderTime: '2024-01-20 10:15 AM',
      estimatedTime: '15-20 mins',
      paymentMethod: 'Cash',
      deliveryAddress: '456 Oak Ave, New York, NY 10002',
      notes: 'Call when arrived'
    },
    {
      id: '#VND-003',
      customerName: 'Bob Johnson',
      customerPhone: '+1 (555) 345-6789',
      items: [
        { name: 'Caesar Salad', quantity: 1, price: 9.99 },
        { name: 'Water', quantity: 1, price: 1.99 }
      ],
      total: 11.98,
      status: 'ready',
      orderTime: '2024-01-20 09:45 AM',
      estimatedTime: 'Ready now',
      paymentMethod: 'Debit Card',
      deliveryAddress: '789 Pine St, New York, NY 10003',
      notes: 'Leave at door'
    },
    {
      id: '#VND-004',
      customerName: 'Alice Brown',
      customerPhone: '+1 (555) 456-7890',
      items: [
        { name: 'Pasta Carbonara', quantity: 1, price: 13.99 }
      ],
      total: 13.99,
      status: 'delivered',
      orderTime: '2024-01-20 09:20 AM',
      estimatedTime: 'Delivered',
      paymentMethod: 'Credit Card',
      deliveryAddress: '321 Elm St, New York, NY 10004',
      notes: ''
    },
    {
      id: '#VND-005',
      customerName: 'Charlie Wilson',
      customerPhone: '+1 (555) 567-8901',
      items: [
        { name: 'Pepperoni Pizza', quantity: 1, price: 16.99 },
        { name: 'Garlic Bread', quantity: 1, price: 5.99 }
      ],
      total: 22.98,
      status: 'cancelled',
      orderTime: '2024-01-20 09:00 AM',
      estimatedTime: 'Cancelled',
      paymentMethod: 'Credit Card',
      deliveryAddress: '654 Maple Ave, New York, NY 10005',
      notes: 'Customer requested cancellation'
    }
  ];

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      preparing: 'bg-blue-100 text-blue-800',
      ready: 'bg-green-100 text-green-800',
      delivered: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'preparing':
        return <Package className="w-4 h-4 text-blue-500" />;
      case 'ready':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'delivered':
        return <Truck className="w-4 h-4 text-gray-500" />;
      case 'cancelled':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusAction = (status) => {
    const actions = {
      pending: 'Accept Order',
      preparing: 'Mark Ready',
      ready: 'Mark Delivered',
      delivered: 'View Details',
      cancelled: 'View Details'
    };
    return actions[status] || 'Update';
  };

  const getStatusActionVariant = (status) => {
    return ['delivered', 'cancelled'].includes(status) ? 'outline' : 'default';
  };

  // Filter orders
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const statusStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    delivered: orders.filter(o => o.status === 'delivered').length
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
          <p className="text-gray-600">Track and manage all incoming orders</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{statusStats.total}</p>
                <p className="text-sm text-gray-600">Total Orders</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{statusStats.pending}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{statusStats.preparing}</p>
                <p className="text-sm text-gray-600">Preparing</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{statusStats.ready}</p>
                <p className="text-sm text-gray-600">Ready</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-600">{statusStats.delivered}</p>
                <p className="text-sm text-gray-600">Delivered</p>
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
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="search-orders"
                  />
                </div>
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
                    <DropdownMenuItem onClick={() => setFilterStatus('pending')}>
                      Pending
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('preparing')}>
                      Preparing
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('ready')}>
                      Ready
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('delivered')}>
                      Delivered
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('cancelled')}>
                      Cancelled
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" data-testid="filter-timeframe">
                      <Calendar className="w-4 h-4 mr-2" />
                      {filterTimeframe === 'today' ? 'Today' : filterTimeframe}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterTimeframe('today')}>
                      Today
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterTimeframe('week')}>
                      This Week
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterTimeframe('month')}>
                      This Month
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Orders List */}
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-coral-100 rounded-lg flex items-center justify-center">
                          {getStatusIcon(order.status)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900">{order.id}</h3>
                            <Badge className={`text-xs ${getStatusBadge(order.status)}`}>
                              {order.status}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <div className="flex items-center space-x-1">
                              <User className="w-3 h-3" />
                              <span>{order.customerName}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{order.orderTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <DollarSign className="w-3 h-3" />
                              <span>${order.total}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className="text-right text-sm">
                          <p className="font-medium text-gray-900">{order.estimatedTime}</p>
                          <p className="text-gray-600">{order.paymentMethod}</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant={getStatusActionVariant(order.status)}
                          className={getStatusActionVariant(order.status) === 'default' ? 'bg-coral-500 hover:bg-coral-600' : ''}
                          data-testid={`order-action-${order.id}`}
                        >
                          {getStatusAction(order.status)}
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" data-testid={`order-menu-${order.id}`}>
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              Contact Customer
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              Print Receipt
                            </DropdownMenuItem>
                            {order.status !== 'delivered' && order.status !== 'cancelled' && (
                              <DropdownMenuItem className="text-red-600">
                                Cancel Order
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">Order Items:</h4>
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>{item.quantity}x {item.name}</span>
                            <span className="font-medium">${(item.quantity * item.price).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                          <span>Total:</span>
                          <span>${order.total}</span>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="text-sm text-gray-600">
                      <p className="mb-1"><strong>Delivery Address:</strong> {order.deliveryAddress}</p>
                      <p className="mb-1"><strong>Phone:</strong> {order.customerPhone}</p>
                      {order.notes && <p><strong>Notes:</strong> {order.notes}</p>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No orders found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default OrdersPage;