import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import Navbar from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Store, 
  Users, 
  ShoppingCart,
  UserCheck,
  Settings,
  Megaphone,
  BarChart3,
  Utensils,
  ShoppingBag,
  Heart
} from "lucide-react";

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }

    if (!isLoading && isAuthenticated && user?.role !== 'admin') {
      toast({
        title: "Access Denied",
        description: "Admin access required",
        variant: "destructive",
      });
      return;
    }
  }, [isAuthenticated, isLoading, user, toast]);

  const { data: stats } = useQuery({
    queryKey: ['/api/admin/stats'],
    enabled: isAuthenticated && user?.role === 'admin',
    retry: false,
  });

  const { data: orders = [] } = useQuery({
    queryKey: ['/api/orders'],
    enabled: isAuthenticated && user?.role === 'admin',
    retry: false,
  });

  const { data: vendors = [] } = useQuery({
    queryKey: ['/api/vendors'],
    enabled: isAuthenticated && user?.role === 'admin',
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-coral-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card>
            <CardContent className="pt-6 text-center">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Access Denied</h2>
              <p className="text-gray-600">Admin access required to view this page.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Calculate category distribution
  const categoryStats = {
    food: vendors.filter((v: any) => v.category === 'food').length,
    groceries: vendors.filter((v: any) => v.category === 'groceries').length,
    snacks: vendors.filter((v: any) => v.category === 'snacks').length,
    essentials: vendors.filter((v: any) => v.category === 'essentials').length,
  };

  const totalCategoryVendors = Object.values(categoryStats).reduce((a, b) => a + b, 0);

  // Revenue breakdown (mock data based on platform stats)
  const totalRevenue = parseFloat(stats?.totalRevenue || '0');
  const revenueBreakdown = {
    deliveryFees: Math.round(totalRevenue * 0.36), // ~36%
    subscriptions: Math.round(totalRevenue * 0.31), // ~31%
    commissions: Math.round(totalRevenue * 0.26), // ~26%
    promotions: Math.round(totalRevenue * 0.07), // ~7%
  };

  const pendingVendors = 23; // Mock data for pending vendor applications

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Platform overview and management</p>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-coral-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">${stats?.totalRevenue || '0'}</p>
                </div>
                <div className="w-12 h-12 bg-coral-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-coral-600 w-6 h-6" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-green-600 text-sm font-medium">+15% this month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Vendors</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalVendors || '0'}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Store className="text-blue-600 w-6 h-6" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-blue-600 text-sm font-medium">+23 new this week</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers || '0'}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="text-green-600 w-6 h-6" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-green-600 text-sm font-medium">+8% this month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalOrders || '0'}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="text-purple-600 w-6 h-6" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-purple-600 text-sm font-medium">+12% this month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Analytics */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Revenue Analytics</CardTitle>
                  <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                  </select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">Delivery Fees</p>
                      <p className="text-sm text-gray-600">From non-subscribers</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-coral-600">${revenueBreakdown.deliveryFees.toLocaleString()}</p>
                      <p className="text-sm text-green-600">+18%</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">Subscriptions</p>
                      <p className="text-sm text-gray-600">Standard & Premium plans</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600">${revenueBreakdown.subscriptions.toLocaleString()}</p>
                      <p className="text-sm text-green-600">+12%</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">Vendor Commissions</p>
                      <p className="text-sm text-gray-600">5-10% per order</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">${revenueBreakdown.commissions.toLocaleString()}</p>
                      <p className="text-sm text-green-600">+15%</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">Promotions & Ads</p>
                      <p className="text-sm text-gray-600">Vendor advertising</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-purple-600">${revenueBreakdown.promotions.toLocaleString()}</p>
                      <p className="text-sm text-green-600">+22%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Platform Management */}
          <div className="space-y-6">
            {/* Platform Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Platform Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    className="w-full justify-between" 
                    variant="outline"
                    data-testid="button-vendor-applications"
                  >
                    <span>Vendor Applications</span>
                    <Badge className="bg-coral-100 text-coral-800">{pendingVendors} pending</Badge>
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    data-testid="button-user-management"
                  >
                    <UserCheck className="w-4 h-4 mr-2" />
                    User Management
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    data-testid="button-ads-management"
                  >
                    <Megaphone className="w-4 h-4 mr-2" />
                    Ads Management
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    data-testid="button-platform-settings"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Platform Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Top Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Top Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-coral-100 rounded-lg flex items-center justify-center">
                        <Utensils className="text-coral-600 w-4 h-4" />
                      </div>
                      <span className="font-medium text-gray-900">Food & Restaurants</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      {totalCategoryVendors > 0 ? Math.round((categoryStats.food / totalCategoryVendors) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="text-green-600 w-4 h-4" />
                      </div>
                      <span className="font-medium text-gray-900">Groceries</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      {totalCategoryVendors > 0 ? Math.round((categoryStats.groceries / totalCategoryVendors) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="text-blue-600 w-4 h-4" />
                      </div>
                      <span className="font-medium text-gray-900">Snacks & Beverages</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      {totalCategoryVendors > 0 ? Math.round((categoryStats.snacks / totalCategoryVendors) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Heart className="text-purple-600 w-4 h-4" />
                      </div>
                      <span className="font-medium text-gray-900">Essentials</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      {totalCategoryVendors > 0 ? Math.round((categoryStats.essentials / totalCategoryVendors) * 100) : 0}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
