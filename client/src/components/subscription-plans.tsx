import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Zap } from "lucide-react";

export default function SubscriptionPlans() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTier, setSelectedTier] = useState(user?.subscriptionTier || 'free');

  const updateSubscriptionMutation = useMutation({
    mutationFn: async (tier: string) => {
      await apiRequest("POST", "/api/subscription", { tier });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      toast({
        title: "Subscription Updated",
        description: "Your subscription plan has been updated successfully",
      });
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
        title: "Error",
        description: "Failed to update subscription",
        variant: "destructive",
      });
    },
  });

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Pay per delivery',
      icon: null,
      features: [
        'Access to all vendors',
        'Standard delivery fees apply',
        'Basic customer support',
      ],
      buttonText: 'Current Plan',
      popular: false,
    },
    {
      id: 'standard',
      name: 'Standard',
      price: '$9.99',
      period: '/month',
      description: '25 free deliveries',
      icon: Zap,
      features: [
        '25 free deliveries per month',
        'Priority customer support',
        'Exclusive deals & discounts',
      ],
      buttonText: 'Choose Standard',
      popular: true,
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$19.99',
      period: '/month',
      description: 'Unlimited free deliveries',
      icon: Crown,
      features: [
        'Unlimited free deliveries',
        '24/7 premium support',
        'Early access to new features',
        'Cashback rewards',
      ],
      buttonText: 'Choose Premium',
      popular: false,
    },
  ];

  const handlePlanSelect = (planId: string) => {
    if (planId === user?.subscriptionTier) return;
    setSelectedTier(planId);
    updateSubscriptionMutation.mutate(planId);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Nesto Plan</h2>
        <p className="text-lg text-gray-600">Save on delivery with our subscription plans</p>
        {user?.subscriptionTier && (
          <div className="mt-4">
            <Badge variant="secondary" className="text-sm">
              Current Plan: <span className="capitalize font-semibold ml-1">{user.subscriptionTier}</span>
            </Badge>
            {user.subscriptionTier !== 'free' && user.deliveriesUsed !== undefined && (
              <p className="text-sm text-gray-600 mt-2">
                {user.subscriptionTier === 'standard' 
                  ? `${user.deliveriesUsed}/25 deliveries used this month`
                  : 'Unlimited deliveries'}
              </p>
            )}
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const IconComponent = plan.icon;
          const isCurrentPlan = user?.subscriptionTier === plan.id;
          const isSelected = selectedTier === plan.id;
          
          return (
            <Card 
              key={plan.id} 
              className={`relative ${plan.popular ? 'border-2 border-coral-500' : 'border border-gray-200'} ${
                isSelected ? 'ring-2 ring-coral-500 ring-opacity-50' : ''
              }`}
              data-testid={`card-plan-${plan.id}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-coral-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="flex items-center justify-center mb-4">
                  {IconComponent && (
                    <div className="w-12 h-12 bg-coral-100 rounded-lg flex items-center justify-center mr-3">
                      <IconComponent className="w-6 h-6 text-coral-600" />
                    </div>
                  )}
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900">{plan.name}</CardTitle>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className={`text-3xl font-bold ${plan.popular ? 'text-coral-600' : 'text-gray-900'}`}>
                    {plan.price}
                    <span className="text-lg font-normal text-gray-600">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  className={`w-full ${
                    plan.popular
                      ? 'bg-coral-500 hover:bg-coral-600 text-white'
                      : isCurrentPlan
                      ? 'border border-coral-300 text-coral-600 bg-white hover:bg-coral-50'
                      : 'border border-coral-300 text-coral-600 bg-white hover:bg-coral-50'
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => handlePlanSelect(plan.id)}
                  disabled={isCurrentPlan || updateSubscriptionMutation.isPending}
                  data-testid={`button-select-plan-${plan.id}`}
                >
                  {updateSubscriptionMutation.isPending && selectedTier === plan.id ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  ) : null}
                  {isCurrentPlan ? 'Current Plan' : plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      <div className="text-center text-sm text-gray-600">
        <p>All plans include access to our full network of restaurants and stores.</p>
        <p className="mt-1">Subscription plans auto-renew monthly. Cancel anytime.</p>
      </div>
    </div>
  );
}
