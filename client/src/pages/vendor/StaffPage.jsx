import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  UserPlus, 
  Edit, 
  Trash2, 
  Mail,
  Phone,
  Calendar,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

const StaffPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock staff data
  const staff = [
    {
      id: 1,
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@pizzapalace.com',
      phone: '+1 (555) 123-4567',
      role: 'Manager',
      status: 'active',
      hiredAt: '2023-05-15',
      lastLogin: '2024-01-20 09:30 AM',
      shift: 'Morning (9AM - 5PM)',
      permissions: ['manage_orders', 'manage_inventory', 'view_reports']
    },
    {
      id: 2,
      firstName: 'Mike',
      lastName: 'Chen',
      email: 'mike.chen@pizzapalace.com',
      phone: '+1 (555) 234-5678',
      role: 'Cashier',
      status: 'active',
      hiredAt: '2023-08-20',
      lastLogin: '2024-01-20 10:15 AM',
      shift: 'Evening (2PM - 10PM)',
      permissions: ['process_orders', 'handle_payments']
    },
    {
      id: 3,
      firstName: 'Sarah',
      lastName: 'Wilson',
      email: 'sarah.wilson@pizzapalace.com',
      phone: '+1 (555) 345-6789',
      role: 'Kitchen Staff',
      status: 'active',
      hiredAt: '2023-09-10',
      lastLogin: '2024-01-20 08:45 AM',
      shift: 'Morning (8AM - 4PM)',
      permissions: ['prepare_orders', 'manage_kitchen']
    },
    {
      id: 4,
      firstName: 'David',
      lastName: 'Brown',
      email: 'david.brown@pizzapalace.com',
      phone: '+1 (555) 456-7890',
      role: 'Delivery Driver',
      status: 'inactive',
      hiredAt: '2023-07-05',
      lastLogin: '2024-01-18 06:20 PM',
      shift: 'Evening (5PM - 11PM)',
      permissions: ['delivery_orders', 'update_status']
    },
    {
      id: 5,
      firstName: 'Lisa',
      lastName: 'Garcia',
      email: 'lisa.garcia@pizzapalace.com',
      phone: '+1 (555) 567-8901',
      role: 'Cashier',
      status: 'pending',
      hiredAt: '2024-01-18',
      lastLogin: 'Never',
      shift: 'Not Assigned',
      permissions: []
    }
  ];

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getRoleBadge = (role) => {
    const colors = {
      Manager: 'bg-purple-100 text-purple-800',
      Cashier: 'bg-blue-100 text-blue-800',
      'Kitchen Staff': 'bg-orange-100 text-orange-800',
      'Delivery Driver': 'bg-green-100 text-green-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'inactive':
        return <XCircle className="w-4 h-4 text-gray-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  // Filter staff
  const filteredStaff = staff.filter(member => {
    const matchesSearch = 
      member.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = filterRole === 'all' || member.role === filterRole;
    const matchesStatus = filterStatus === 'all' || member.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const roleStats = {
    total: staff.length,
    manager: staff.filter(s => s.role === 'Manager').length,
    cashier: staff.filter(s => s.role === 'Cashier').length,
    kitchen: staff.filter(s => s.role === 'Kitchen Staff').length,
    delivery: staff.filter(s => s.role === 'Delivery Driver').length
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
            <p className="text-gray-600">Manage your restaurant staff and their roles</p>
          </div>
          <Button className="bg-coral-500 hover:bg-coral-600" data-testid="add-staff-button">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Staff Member
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{roleStats.total}</p>
                <p className="text-sm text-gray-600">Total Staff</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{roleStats.manager}</p>
                <p className="text-sm text-gray-600">Managers</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{roleStats.cashier}</p>
                <p className="text-sm text-gray-600">Cashiers</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">{roleStats.kitchen}</p>
                <p className="text-sm text-gray-600">Kitchen Staff</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{roleStats.delivery}</p>
                <p className="text-sm text-gray-600">Drivers</p>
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
                    placeholder="Search staff..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="search-staff"
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" data-testid="filter-role">
                      <Filter className="w-4 h-4 mr-2" />
                      {filterRole === 'all' ? 'All Roles' : filterRole}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterRole('all')}>
                      All Roles
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterRole('Manager')}>
                      Manager
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterRole('Cashier')}>
                      Cashier
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterRole('Kitchen Staff')}>
                      Kitchen Staff
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterRole('Delivery Driver')}>
                      Delivery Driver
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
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
                    <DropdownMenuItem onClick={() => setFilterStatus('active')}>
                      Active
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('pending')}>
                      Pending
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterStatus('inactive')}>
                      Inactive
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Staff Table */}
            <div className="space-y-4">
              {filteredStaff.map((member) => (
                <Card key={member.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-coral-100 text-coral-700">
                            {getInitials(member.firstName, member.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900">
                              {member.firstName} {member.lastName}
                            </h3>
                            <Badge className={`text-xs ${getRoleBadge(member.role)}`}>
                              {member.role}
                            </Badge>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(member.status)}
                              <Badge className={`text-xs ${getStatusBadge(member.status)}`}>
                                {member.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <div className="flex items-center space-x-1">
                              <Mail className="w-3 h-3" />
                              <span>{member.email}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Phone className="w-3 h-3" />
                              <span>{member.phone}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>Hired {member.hiredAt}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{member.shift}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className="text-right text-sm text-gray-600">
                          <p>Last login:</p>
                          <p>{member.lastLogin}</p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" data-testid={`staff-actions-${member.id}`}>
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Staff
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Calendar className="mr-2 h-4 w-4" />
                              Manage Schedule
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Remove Staff
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    
                    {/* Permissions */}
                    {member.permissions.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-sm font-medium text-gray-700 mb-2">Permissions:</p>
                        <div className="flex flex-wrap gap-2">
                          {member.permissions.map((permission) => (
                            <Badge key={permission} variant="outline" className="text-xs">
                              {permission.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredStaff.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No staff members found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StaffPage;