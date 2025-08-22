import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/navbar";
import SubscriptionPlans from "@/components/subscription-plans";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, Package, Star, TrendingUp } from "lucide-react";

export default function Subscription() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect if not authenticated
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
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-coral-500 border-t-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // Calculate delivery usage progress for standard users
  const deliveryProgress = user?.subscriptionTier === 'standard' 
    ? Math.min((user.deliveriesUsed || 0) / 25 * 100, 100)
    : 0;

  const subscriptionExpiresAt = user?.subscriptionExpiresAt 
    ? new Date(user.subscriptionExpiresAt)
    : null;

  const daysUntilExpiry = subscriptionExpiresAt 
    ? Math.ceil((subscriptionExpiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Subscription Management</h1>
          <p className="text-gray-600">Manage your Nesto subscription and track your benefits</p>
        </div>

        {/* Current Subscription Status */}
        {user?.subscriptionTier && user.subscriptionTier !== 'free' && (
          <div className="mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-coral-500" />
                  Current Subscription Status
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Plan Info */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-coral-500 text-white capitalize">
                      {user.subscriptionTier} Plan
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    {user.subscriptionTier === 'standard' 
                      ? '25 free deliveries per month'
                      : 'Unlimited free deliveries'
                    }
                  </p>
                  {subscriptionExpiresAt && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-1" />
                      {daysUntilExpiry > 0 
                        ? `Expires in ${daysUntilExpiry} days`
                        : 'Expired'
                      }
                    </div>
                  )}
                </div>

                {/* Delivery Usage */}
                {user.subscriptionTier === 'standard' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">Deliveries Used</span>
                      <span className="text-sm text-gray-600">{user.deliveriesUsed || 0}/25</span>
                    </div>
                    <Progress value={deliveryProgress} className="h-2" />
                    <p className="text-xs text-gray-600">
                      {25 - (user.deliveriesUsed || 0)} free deliveries remaining
                    </p>
                  </div>
                )}

                {user.subscriptionTier === 'premium' && (
                  <div className="space-y-2">
                    <div className="flex items-center text-green-600">
                      <Package className="w-4 h-4 mr-1" />
                      <span className="text-sm font-medium">Unlimited Deliveries</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Enjoy free delivery on all orders
                    </p>
                  </div>
                )}

                {/* Savings */}
                <div className="space-y-2">
                  <div className="flex items-center text-green-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">Monthly Savings</span>
                  </div>
                  <p className="text-lg font-bold text-green-600">
                    ${user.subscriptionTier === 'standard' ? '25.00' : '50.00'}+
                  </p>
                  <p className="text-xs text-gray-600">
                    Estimated based on average delivery fees
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Subscription Plans */}
        <SubscriptionPlans />

        {/* Benefits Comparison */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Why Subscribe to Nesto?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-coral-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Package className="w-6 h-6 text-coral-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Save on Delivery</h3>
                  <p className="text-sm text-gray-600">
                    Free delivery saves you money on every order, especially for frequent users.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-coral-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Star className="w-6 h-6 text-coral-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Priority Support</h3>
                  <p className="text-sm text-gray-600">
                    Get faster customer support response times and dedicated assistance.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-coral-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-coral-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Exclusive Deals</h3>
                  <p className="text-sm text-gray-600">
                    Access subscriber-only discounts and early access to new features.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">How do free deliveries work?</h4>
                <p className="text-sm text-gray-600">
                  Standard plan includes 25 free deliveries per month. Premium plan includes unlimited free deliveries. 
                  Free deliveries apply to the standard delivery fee charged by each vendor.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Can I change my plan anytime?</h4>
                <p className="text-sm text-gray-600">
                  Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, 
                  and you'll be billed pro-rata for plan differences.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">What happens if I exceed my delivery limit?</h4>
                <p className="text-sm text-gray-600">
                  If you're on the Standard plan and exceed 25 deliveries in a month, 
                  you'll pay the regular delivery fee for additional orders.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
