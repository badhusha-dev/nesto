import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Home,
  BarChart3, 
  Users, 
  Store, 
  Package, 
  ShoppingCart,
  UserCog,
  LogOut,
  Settings,
  TrendingUp
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    if (user?.role === 'admin') {
      return [
        { 
          name: 'Dashboard', 
          href: '/admin/dashboard', 
          icon: BarChart3,
          description: 'Overview & Analytics'
        },
        { 
          name: 'Users', 
          href: '/admin/users', 
          icon: Users,
          description: 'Manage Users'
        },
        { 
          name: 'Vendors', 
          href: '/admin/vendors', 
          icon: Store,
          description: 'Manage Vendors'
        }
      ];
    }

    if (user?.role === 'vendor') {
      return [
        { 
          name: 'Dashboard', 
          href: '/vendor/dashboard', 
          icon: BarChart3,
          description: 'Overview & Stats'
        },
        { 
          name: 'Staff', 
          href: '/vendor/staff', 
          icon: UserCog,
          description: 'Manage Staff'
        },
        { 
          name: 'Products', 
          href: '/vendor/products', 
          icon: Package,
          description: 'Manage Products'
        },
        { 
          name: 'Orders', 
          href: '/vendor/orders', 
          icon: ShoppingCart,
          description: 'View Orders'
        }
      ];
    }

    return [];
  };

  const menuItems = getMenuItems();

  const isActive = (href) => {
    return location.pathname === href;
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
            <Home className="text-white w-4 h-4" />
          </div>
          <span className="text-xl font-bold text-gray-900">Nesto</span>
        </div>
        <p className="text-sm text-gray-600 mt-1 capitalize">{user?.role} Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          
          return (
            <Link key={item.href} to={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start h-auto p-3 ${
                  active 
                    ? 'bg-coral-50 text-coral-700 border border-coral-200' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                data-testid={`sidebar-${item.name.toLowerCase()}`}
              >
                <Icon className={`w-5 h-5 mr-3 ${active ? 'text-coral-500' : 'text-gray-500'}`} />
                <div className="text-left">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.description}</div>
                </div>
              </Button>
            </Link>
          );
        })}
      </nav>

      <Separator />

      {/* User Actions */}
      <div className="p-4 space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-700 hover:bg-gray-50"
          data-testid="sidebar-settings"
        >
          <Settings className="w-5 h-5 mr-3 text-gray-500" />
          Settings
        </Button>
        
        <Button
          variant="ghost"
          onClick={logout}
          className="w-full justify-start text-gray-700 hover:bg-gray-50 hover:text-red-600"
          data-testid="sidebar-logout"
        >
          <LogOut className="w-5 h-5 mr-3 text-gray-500" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;