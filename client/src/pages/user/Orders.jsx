import { useState } from 'react';
import UserLayout from '../../components/layouts/UserLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Clock, 
  CheckCircle, 
  Truck,
  Package,
  Star,
  MoreHorizontal,
  MapPin,
  Phone,
  RefreshCw,
  MessageCircle
} from 'lucide-react';

const Orders = () => {
  // Mock orders data
  const orders = [
    {
      id: '#ORD-001',
      vendor: 'Pizza Palace',
      vendorImage: '/placeholder-restaurant.jpg',
      items: [
        { name: 'Pizza Margherita', quantity: 2, price: 14.99 },
        { name: 'Coke', quantity: 1, price: 2.99 }
      ],
      total: 32.97,
      status: 'preparing',
      orderTime: '2024-01-20 10:30 AM',
      estimatedDelivery: '11:00 AM',
      actualDelivery: null,
      deliveryAddress: '123 Main St, Apt 4B, New York, NY 10001',
      driverName: null,
      driverPhone: null,
      canReorder: true,
      canCancel: true,
      canRate: false
    },
    {
      id: '#ORD-002',
      vendor: 'Fresh Market',
      vendorImage: '/placeholder-grocery.jpg',
      items: [
        { name: 'Fresh Bananas', quantity: 3, price: 3.99 },
        { name: 'Organic Milk', quantity: 1, price: 5.99 },
        { name: 'Whole Grain Bread', quantity: 1, price: 4.49 }
      ],
      total: 18.46,
      status: 'out_for_delivery',
      orderTime: '2024-01-20 09:15 AM',
      estimatedDelivery: '10:30 AM',
      actualDelivery: null,
      deliveryAddress: '123 Main St, Apt 4B, New York, NY 10001',
      driverName: 'Mike Johnson',
      driverPhone: '+1 (555) 987-6543',
      canReorder: true,
      canCancel: false,
      canRate: false
    },
    {
      id: '#ORD-003',
      vendor: 'Burger Joint',
      vendorImage: '/placeholder-burger.jpg',
      items: [
        { name: 'Chicken Burger', quantity: 1, price: 12.99 },
        { name: 'Fries', quantity: 1, price: 4.99 }
      ],
      total: 17.98,
      status: 'delivered',
      orderTime: '2024-01-19 07:45 PM',
      estimatedDelivery: '8:30 PM',
      actualDelivery: '8:25 PM',
      deliveryAddress: '123 Main St, Apt 4B, New York, NY 10001',
      driverName: 'Sarah Wilson',
      driverPhone: '+1 (555) 456-7890',
      canReorder: true,
      canCancel: false,
      canRate: true,
      rating: null
    },
    {
      id: '#ORD-004',
      vendor: 'Coffee Corner',
      vendorImage: '/placeholder-coffee.jpg',
      items: [
        { name: 'Cappuccino', quantity: 2, price: 4.99 },
        { name: 'Blueberry Muffin', quantity: 1, price: 3.99 }
      ],
      total: 13.97,
      status: 'delivered',
      orderTime: '2024-01-18 08:20 AM',
      estimatedDelivery: '8:50 AM',
      actualDelivery: '8:45 AM',
      deliveryAddress: '123 Main St, Apt 4B, New York, NY 10001',
      driverName: 'Alex Chen',
      driverPhone: '+1 (555) 234-5678',
      canReorder: true,
      canCancel: false,
      canRate: true,
      rating: 5
    },
    {
      id: '#ORD-005',
      vendor: 'Pizza Palace',
      vendorImage: '/placeholder-restaurant.jpg',
      items: [
        { name: 'Pepperoni Pizza', quantity: 1, price: 16.99 }
      ],
      total: 19.98,
      status: 'cancelled',
      orderTime: '2024-01-17 06:30 PM',
      estimatedDelivery: '7:15 PM',
      actualDelivery: null,
      deliveryAddress: '123 Main St, Apt 4B, New York, NY 10001',
      driverName: null,
      driverPhone: null,
      canReorder: true,
      canCancel: false,
      canRate: false,
      cancelReason: 'Restaurant was closed'
    }
  ];

  const getStatusBadge = (status) => {
    const colors = {
      preparing: 'bg-blue-100 text-blue-800',
      out_for_delivery: 'bg-yellow-100 text-yellow-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'preparing':
        return <Package className="w-4 h-4 text-blue-500" />;
      case 'out_for_delivery':
        return <Truck className="w-4 h-4 text-yellow-500" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'cancelled':
        return <Clock className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    const texts = {
      preparing: 'Preparing',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    };
    return texts[status] || status;
  };

  // Filter orders by status
  const activeOrders = orders.filter(order => ['preparing', 'out_for_delivery'].includes(order.status));
  const pastOrders = orders.filter(order => ['delivered', 'cancelled'].includes(order.status));

  const OrderCard = ({ order, showActions = true }) => (
    <Card className="hover:shadow-md transition-shadow" data-testid={`order-${order.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0"></div>
            <div>
              <h3 className="font-semibold text-gray-900">{order.id}</h3>
              <p className="text-sm text-gray-600">{order.vendor}</p>
              <div className="flex items-center space-x-2 mt-1">
                {getStatusIcon(order.status)}
                <Badge className={`text-xs ${getStatusBadge(order.status)}`}>
                  {getStatusText(order.status)}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <p className="font-semibold text-gray-900">${order.total}</p>
            <p className="text-sm text-gray-600">{order.orderTime}</p>
            {showActions && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="mt-1" data-testid={`order-menu-${order.id}`}>
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {order.canReorder && (
                    <DropdownMenuItem>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Reorder
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    View Details
                  </DropdownMenuItem>
                  {order.status === 'delivered' && (
                    <DropdownMenuItem>
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Contact Support
                    </DropdownMenuItem>
                  )}
                  {order.canCancel && (
                    <DropdownMenuItem className="text-red-600">
                      Cancel Order
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="space-y-2">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.name}</span>
                <span className="font-medium">${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status specific content */}
        {order.status === 'preparing' && (
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 text-blue-700">
              <Package className="w-4 h-4" />
              <span className="text-sm font-medium">Your order is being prepared</span>
            </div>
            <p className="text-sm text-blue-600 mt-1">
              Estimated delivery: {order.estimatedDelivery}
            </p>
          </div>
        )}

        {order.status === 'out_for_delivery' && (
          <div className="bg-yellow-50 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 text-yellow-700 mb-2">
              <Truck className="w-4 h-4" />
              <span className="text-sm font-medium">Out for delivery</span>
            </div>
            <div className="space-y-1 text-sm text-yellow-600">
              <div className="flex items-center space-x-1">
                <span>Driver: {order.driverName}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3" />
                <span>{order.driverPhone}</span>
              </div>
            </div>
          </div>
        )}

        {order.status === 'delivered' && (
          <div className="bg-green-50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-green-700">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Delivered at {order.actualDelivery}</span>
              </div>
              {order.canRate && !order.rating && (
                <Button size="sm" variant="outline" data-testid={`rate-order-${order.id}`}>
                  <Star className="w-4 h-4 mr-1" />
                  Rate Order
                </Button>
              )}
              {order.rating && (
                <div className="flex items-center space-x-1">
                  <span className="text-sm text-green-600">Rated:</span>
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < order.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {order.status === 'cancelled' && (
          <div className="bg-red-50 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 text-red-700">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Order cancelled</span>
            </div>
            {order.cancelReason && (
              <p className="text-sm text-red-600 mt-1">
                Reason: {order.cancelReason}
              </p>
            )}
          </div>
        )}

        {/* Delivery Address */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{order.deliveryAddress}</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <UserLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">Track your current and past orders</p>
        </div>

        {/* Orders Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active" data-testid="active-orders-tab">
              Active Orders ({activeOrders.length})
            </TabsTrigger>
            <TabsTrigger value="past" data-testid="past-orders-tab">
              Past Orders ({pastOrders.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeOrders.length > 0 ? (
              activeOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No active orders</h3>
                <p className="text-gray-600 mb-4">You don't have any orders in progress right now.</p>
                <Button className="bg-coral-500 hover:bg-coral-600">
                  Start Shopping
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastOrders.length > 0 ? (
              pastOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Clock className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No past orders</h3>
                <p className="text-gray-600 mb-4">Your order history will appear here.</p>
                <Button className="bg-coral-500 hover:bg-coral-600">
                  Place Your First Order
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </UserLayout>
  );
};

export default Orders;