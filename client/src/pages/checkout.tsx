import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useLocation } from "wouter";
import Navbar from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CreditCard, MapPin, ShoppingBag } from "lucide-react";
import { Link } from "wouter";

export default function Checkout() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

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

  const { data: cartItems = [], isLoading: cartLoading } = useQuery({
    queryKey: ['/api/cart'],
    enabled: isAuthenticated,
  });

  const placeOrderMutation = useMutation({
    mutationFn: async () => {
      if (!deliveryAddress.trim()) {
        throw new Error("Delivery address is required");
      }

      // Group cart items by vendor
      const itemsByVendor = cartItems.reduce((acc: any, item: any) => {
        const vendorId = item.vendor.id;
        if (!acc[vendorId]) {
          acc[vendorId] = {
            vendor: item.vendor,
            items: [],
          };
        }
        acc[vendorId].items.push({
          productId: item.product.id,
          quantity: item.quantity,
        });
        return acc;
      }, {});

      // Create orders for each vendor
      const orders = [];
      for (const vendorGroup of Object.values(itemsByVendor) as any[]) {
        const orderData = {
          vendorId: vendorGroup.vendor.id,
          deliveryAddress: deliveryAddress.trim(),
          specialInstructions: specialInstructions.trim() || undefined,
          items: vendorGroup.items,
        };
        
        const response = await apiRequest("POST", "/api/orders", orderData);
        const order = await response.json();
        orders.push(order);
      }
      
      return orders;
    },
    onSuccess: (orders) => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      toast({
        title: "Order Placed Successfully!",
        description: `${orders.length} order(s) have been placed and are being prepared.`,
      });
      setLocation("/");
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Order Failed",
        description: error.message || "Failed to place order. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading || cartLoading) {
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

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="pt-6 text-center py-16">
              <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Add some items to your cart before checkout.</p>
              <Link href="/products">
                <Button className="bg-coral-500 hover:bg-coral-600" data-testid="button-browse-products">
                  Browse Products
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Group cart items by vendor for display
  const itemsByVendor = cartItems.reduce((acc: any, item: any) => {
    const vendorId = item.vendor.id;
    if (!acc[vendorId]) {
      acc[vendorId] = {
        vendor: item.vendor,
        items: [],
        subtotal: 0,
      };
    }
    acc[vendorId].items.push(item);
    acc[vendorId].subtotal += parseFloat(item.product.price) * item.quantity;
    return acc;
  }, {});

  const totalSubtotal = Object.values(itemsByVendor).reduce((sum: number, group: any) => sum + group.subtotal, 0);
  
  // Calculate delivery fees
  let totalDeliveryFee = 0;
  Object.values(itemsByVendor).forEach((group: any) => {
    const vendorDeliveryFee = parseFloat(group.vendor.deliveryFee);
    if (user?.subscriptionTier === 'premium') {
      // Premium users get free delivery
      totalDeliveryFee += 0;
    } else if (user?.subscriptionTier === 'standard' && user.deliveriesUsed < 25) {
      // Standard users with available free deliveries
      totalDeliveryFee += 0;
    } else {
      // Free users or standard users who exceeded limit
      totalDeliveryFee += vendorDeliveryFee;
    }
  });

  const grandTotal = totalSubtotal + totalDeliveryFee;

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    placeOrderMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
            <p className="text-gray-600">Review your order and complete your purchase</p>
          </div>
          <Link href="/cart">
            <Button variant="outline" data-testid="button-back-to-cart">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cart
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Delivery Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Delivery Address *</Label>
                  <Textarea
                    id="address"
                    placeholder="Enter your complete delivery address including street, city, and any landmark"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="mt-1"
                    rows={3}
                    data-testid="input-delivery-address"
                  />
                </div>
                <div>
                  <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                  <Textarea
                    id="instructions"
                    placeholder="Any special delivery instructions, gate codes, or preferences"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="mt-1"
                    rows={2}
                    data-testid="input-special-instructions"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-coral-50 border border-coral-200 rounded-lg p-4">
                  <p className="text-coral-800 font-medium">Cash on Delivery</p>
                  <p className="text-sm text-coral-600 mt-1">
                    Pay with cash when your order arrives. Online payment integration coming soon!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items by Vendor */}
                {Object.values(itemsByVendor).map((vendorGroup: any) => (
                  <div key={vendorGroup.vendor.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900">{vendorGroup.vendor.name}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {vendorGroup.vendor.deliveryTime} min
                      </Badge>
                    </div>
                    
                    {vendorGroup.items.map((item: any) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          {item.quantity}x {item.product.name}
                        </span>
                        <span className="font-medium">
                          ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    
                    <div className="flex justify-between text-sm font-medium pt-2 border-t">
                      <span>Subtotal</span>
                      <span>${vendorGroup.subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span>Delivery Fee</span>
                      <span>
                        {user?.subscriptionTier === 'premium' || 
                         (user?.subscriptionTier === 'standard' && user.deliveriesUsed < 25) ? (
                          <span className="text-green-600">Free</span>
                        ) : (
                          `$${vendorGroup.vendor.deliveryFee}`
                        )}
                      </span>
                    </div>
                    
                    <Separator />
                  </div>
                ))}

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${totalSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Delivery Fees</span>
                    <span>${totalDeliveryFee.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Subscription Benefits */}
                {user?.subscriptionTier !== 'free' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 text-sm font-medium">
                      🎉 Subscription Benefit
                    </p>
                    <p className="text-green-700 text-xs mt-1">
                      {user.subscriptionTier === 'premium' 
                        ? 'Free delivery on all orders!'
                        : `${Math.max(0, 25 - user.deliveriesUsed)} free deliveries remaining this month`
                      }
                    </p>
                  </div>
                )}

                {/* Place Order Button */}
                <Button
                  className="w-full bg-coral-500 hover:bg-coral-600"
                  onClick={handlePlaceOrder}
                  disabled={!deliveryAddress.trim() || isPlacingOrder || placeOrderMutation.isPending}
                  data-testid="button-place-order"
                >
                  {isPlacingOrder || placeOrderMutation.isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Placing Order...
                    </>
                  ) : (
                    `Place Order - $${grandTotal.toFixed(2)}`
                  )}
                </Button>
                
                <p className="text-xs text-gray-600 text-center">
                  By placing your order, you agree to our terms of service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
