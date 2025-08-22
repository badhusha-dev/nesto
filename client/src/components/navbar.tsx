import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Home, Bell, User, ShoppingCart, Settings, LogOut, Store, BarChart3 } from "lucide-react";

export default function Navbar() {
  const { user } = useAuth();
  const [location] = useLocation();

  const { data: cartItems = [] } = useQuery({
    queryKey: ['/api/cart'],
    enabled: !!user,
  });

  const cartItemCount = cartItems.length;

  const getActiveClass = (path: string) => {
    return location === path 
      ? "bg-coral-500 text-white" 
      : "text-gray-600 hover:text-coral-500";
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
              <Home className="text-white w-4 h-4" />
            </div>
            <span className="text-xl font-bold text-gray-900">Nesto</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {user?.role === 'customer' && (
              <>
                <Link href="/">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/')}`}
                    data-testid="nav-home"
                  >
                    Home
                  </Button>
                </Link>
                <Link href="/products">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/products')}`}
                    data-testid="nav-products"
                  >
                    Browse
                  </Button>
                </Link>
                <Link href="/subscription">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/subscription')}`}
                    data-testid="nav-subscription"
                  >
                    Subscription
                  </Button>
                </Link>
              </>
            )}

            {user?.role === 'vendor' && (
              <>
                <Link href="/">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/')}`}
                    data-testid="nav-customer-view"
                  >
                    Customer View
                  </Button>
                </Link>
                <Link href="/vendor">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/vendor')}`}
                    data-testid="nav-vendor-dashboard"
                  >
                    <Store className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
              </>
            )}

            {user?.role === 'admin' && (
              <>
                <Link href="/">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/')}`}
                    data-testid="nav-customer-view"
                  >
                    Customer View
                  </Button>
                </Link>
                <Link href="/vendor">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/vendor')}`}
                    data-testid="nav-vendor-view"
                  >
                    Vendor View
                  </Button>
                </Link>
                <Link href="/admin">
                  <Button 
                    variant="ghost" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/admin')}`}
                    data-testid="nav-admin-dashboard"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Admin
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative" data-testid="button-notifications">
              <Bell className="w-5 h-5 text-gray-600" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 bg-coral-500 text-white text-xs flex items-center justify-center">
                3
              </Badge>
            </Button>

            {/* Cart (for customers) */}
            {user?.role === 'customer' && (
              <Link href="/cart">
                <Button variant="ghost" size="sm" className="relative" data-testid="button-cart-nav">
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 bg-coral-500 text-white text-xs flex items-center justify-center">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
            )}

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2" data-testid="button-user-menu">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user?.profileImageUrl} alt={user?.firstName || 'User'} />
                    <AvatarFallback className="bg-coral-100 text-coral-600">
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {user?.firstName || 'User'}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                  <Badge variant="secondary" className="mt-1 text-xs capitalize">
                    {user?.role}
                  </Badge>
                </div>
                <DropdownMenuSeparator />
                
                {user?.role === 'customer' && (
                  <>
                    <Link href="/subscription">
                      <DropdownMenuItem data-testid="menu-subscription">
                        <Settings className="w-4 h-4 mr-2" />
                        Subscription
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                  </>
                )}

                <DropdownMenuItem 
                  onClick={() => window.location.href = '/api/logout'}
                  data-testid="menu-logout"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
