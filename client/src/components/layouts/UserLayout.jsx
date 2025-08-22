import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Home, ShoppingBag, ShoppingCart, Package, User, LogOut, Settings } from 'lucide-react';

const UserLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getActiveClass = (path) => {
    return isActive(path) 
      ? "bg-coral-500 text-white" 
      : "text-gray-600 hover:text-coral-500 hover:bg-coral-50";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/home" className="flex items-center space-x-2" data-testid="link-home">
              <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
                <Home className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-gray-900">Nesto</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              <Link to="/home">
                <Button 
                  variant="ghost" 
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/home')}`}
                  data-testid="nav-home"
                >
                  Home
                </Button>
              </Link>
              <Link to="/shop">
                <Button 
                  variant="ghost" 
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/shop')}`}
                  data-testid="nav-shop"
                >
                  Shop
                </Button>
              </Link>
              <Link to="/cart">
                <Button 
                  variant="ghost" 
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/cart')}`}
                  data-testid="nav-cart"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart
                </Button>
              </Link>
              <Link to="/orders">
                <Button 
                  variant="ghost" 
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${getActiveClass('/orders')}`}
                  data-testid="nav-orders"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Orders
                </Button>
              </Link>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2" data-testid="user-menu-trigger">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-coral-100 text-coral-700 text-sm">
                        {getInitials(user?.firstName, user?.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block text-sm font-medium">
                      {user?.firstName}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="p-2">
                    <div className="text-sm font-medium">{user?.firstName} {user?.lastName}</div>
                    <div className="text-xs text-gray-500">{user?.email}</div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem data-testid="user-menu-profile">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="user-menu-settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-600" data-testid="user-menu-logout">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
};

export default UserLayout;