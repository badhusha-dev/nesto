import { storage } from './storage';
import { JWTService } from './jwtUtils';

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Create roles
    const roles = [
      { name: 'superadmin', description: 'Super Administrator with full system access' },
      { name: 'admin', description: 'Administrator with platform management access' },
      { name: 'vendor', description: 'Vendor with shop and staff management access' },
      { name: 'vendorstaff', description: 'Vendor staff with limited shop access' },
      { name: 'customer', description: 'Customer with ordering access' },
      { name: 'deliveryagent', description: 'Delivery agent with order delivery access' },
      { name: 'cashier', description: 'Vendor staff role for cashiers' },
      { name: 'manager', description: 'Vendor staff role for managers' },
      { name: 'delivery', description: 'Vendor staff role for delivery personnel' },
    ];

    console.log('Creating roles...');
    const createdRoles = [];
    for (const roleData of roles) {
      try {
        const role = await storage.createRole(roleData);
        createdRoles.push(role);
        console.log(`✓ Created role: ${role.name}`);
      } catch (error) {
        console.log(`⚠️  Role ${roleData.name} may already exist`);
      }
    }

    // Create permissions
    const permissions = [
      // User management permissions
      { action: 'CREATE', resource: 'USER', description: 'Create users' },
      { action: 'READ', resource: 'USER', description: 'Read user information' },
      { action: 'UPDATE', resource: 'USER', description: 'Update user information' },
      { action: 'DELETE', resource: 'USER', description: 'Delete users' },
      { action: 'MANAGE', resource: 'USER', description: 'Full user management' },

      // Order management permissions
      { action: 'CREATE', resource: 'ORDER', description: 'Create orders' },
      { action: 'READ', resource: 'ORDER', description: 'Read orders' },
      { action: 'UPDATE', resource: 'ORDER', description: 'Update orders' },
      { action: 'DELETE', resource: 'ORDER', description: 'Delete orders' },
      { action: 'UPDATE_STATUS', resource: 'ORDER', description: 'Update order status' },

      // Product management permissions
      { action: 'CREATE', resource: 'PRODUCT', description: 'Create products' },
      { action: 'READ', resource: 'PRODUCT', description: 'Read products' },
      { action: 'UPDATE', resource: 'PRODUCT', description: 'Update products' },
      { action: 'DELETE', resource: 'PRODUCT', description: 'Delete products' },

      // Vendor management permissions
      { action: 'CREATE', resource: 'VENDOR', description: 'Create vendors' },
      { action: 'READ', resource: 'VENDOR', description: 'Read vendor information' },
      { action: 'UPDATE', resource: 'VENDOR', description: 'Update vendor information' },
      { action: 'DELETE', resource: 'VENDOR', description: 'Delete vendors' },

      // Staff management permissions
      { action: 'CREATE', resource: 'STAFF', description: 'Create staff members' },
      { action: 'READ', resource: 'STAFF', description: 'Read staff information' },
      { action: 'UPDATE', resource: 'STAFF', description: 'Update staff information' },
      { action: 'DELETE', resource: 'STAFF', description: 'Delete staff members' },

      // Policy management permissions
      { action: 'MANAGE', resource: 'POLICY', description: 'Manage policies and permissions' },

      // Analytics permissions
      { action: 'READ', resource: 'ANALYTICS', description: 'Read analytics and reports' },
    ];

    console.log('Creating permissions...');
    const createdPermissions = [];
    for (const permissionData of permissions) {
      try {
        const permission = await storage.createPermission(permissionData);
        createdPermissions.push(permission);
        console.log(`✓ Created permission: ${permission.action}.${permission.resource}`);
      } catch (error) {
        console.log(`⚠️  Permission ${permissionData.action}.${permissionData.resource} may already exist`);
      }
    }

    // Get all roles and permissions for assignment
    const allRoles = await storage.getRoles();
    const allPermissions = await storage.getPermissions();

    // Helper function to find role and permission by name
    const findRole = (name: string) => allRoles.find(r => r.name === name);
    const findPermission = (action: string, resource: string) => 
      allPermissions.find(p => p.action === action && p.resource === resource);

    // Role-Permission assignments
    const rolePermissionAssignments = [
      // SuperAdmin - all permissions
      ...allPermissions.map(p => ({ roleName: 'superadmin', permission: p })),

      // Admin - most permissions except super admin only
      { roleName: 'admin', action: 'MANAGE', resource: 'USER' },
      { roleName: 'admin', action: 'MANAGE', resource: 'POLICY' },
      { roleName: 'admin', action: 'READ', resource: 'ORDER' },
      { roleName: 'admin', action: 'UPDATE', resource: 'ORDER' },
      { roleName: 'admin', action: 'DELETE', resource: 'ORDER' },
      { roleName: 'admin', action: 'READ', resource: 'VENDOR' },
      { roleName: 'admin', action: 'UPDATE', resource: 'VENDOR' },
      { roleName: 'admin', action: 'READ', resource: 'ANALYTICS' },

      // Vendor - manage their own vendor, products, staff, and orders
      { roleName: 'vendor', action: 'READ', resource: 'USER' },
      { roleName: 'vendor', action: 'UPDATE', resource: 'VENDOR' },
      { roleName: 'vendor', action: 'CREATE', resource: 'PRODUCT' },
      { roleName: 'vendor', action: 'READ', resource: 'PRODUCT' },
      { roleName: 'vendor', action: 'UPDATE', resource: 'PRODUCT' },
      { roleName: 'vendor', action: 'DELETE', resource: 'PRODUCT' },
      { roleName: 'vendor', action: 'CREATE', resource: 'STAFF' },
      { roleName: 'vendor', action: 'READ', resource: 'STAFF' },
      { roleName: 'vendor', action: 'UPDATE', resource: 'STAFF' },
      { roleName: 'vendor', action: 'DELETE', resource: 'STAFF' },
      { roleName: 'vendor', action: 'READ', resource: 'ORDER' },
      { roleName: 'vendor', action: 'UPDATE_STATUS', resource: 'ORDER' },
      { roleName: 'vendor', action: 'READ', resource: 'ANALYTICS' },

      // VendorStaff - limited vendor operations
      { roleName: 'vendorstaff', action: 'READ', resource: 'PRODUCT' },
      { roleName: 'vendorstaff', action: 'READ', resource: 'ORDER' },
      { roleName: 'vendorstaff', action: 'UPDATE_STATUS', resource: 'ORDER' },

      // Customer - basic customer operations
      { roleName: 'customer', action: 'CREATE', resource: 'ORDER' },
      { roleName: 'customer', action: 'READ', resource: 'ORDER' },
      { roleName: 'customer', action: 'READ', resource: 'PRODUCT' },

      // DeliveryAgent - delivery operations
      { roleName: 'deliveryagent', action: 'READ', resource: 'ORDER' },
      { roleName: 'deliveryagent', action: 'UPDATE_STATUS', resource: 'ORDER' },

      // Staff roles
      { roleName: 'cashier', action: 'READ', resource: 'PRODUCT' },
      { roleName: 'cashier', action: 'CREATE', resource: 'ORDER' },
      { roleName: 'cashier', action: 'READ', resource: 'ORDER' },
      { roleName: 'cashier', action: 'UPDATE_STATUS', resource: 'ORDER' },

      { roleName: 'manager', action: 'READ', resource: 'PRODUCT' },
      { roleName: 'manager', action: 'UPDATE', resource: 'PRODUCT' },
      { roleName: 'manager', action: 'READ', resource: 'ORDER' },
      { roleName: 'manager', action: 'UPDATE_STATUS', resource: 'ORDER' },
      { roleName: 'manager', action: 'READ', resource: 'STAFF' },
      { roleName: 'manager', action: 'READ', resource: 'ANALYTICS' },

      { roleName: 'delivery', action: 'READ', resource: 'ORDER' },
      { roleName: 'delivery', action: 'UPDATE_STATUS', resource: 'ORDER' },
    ];

    console.log('Assigning permissions to roles...');
    for (const assignment of rolePermissionAssignments) {
      try {
        let role, permission;
        
        if ('permission' in assignment) {
          // SuperAdmin case - already have permission object
          role = findRole(assignment.roleName);
          permission = assignment.permission;
        } else {
          // Other roles - find by action and resource
          role = findRole(assignment.roleName);
          permission = findPermission(assignment.action, assignment.resource);
        }

        if (role && permission) {
          await storage.assignPermissionToRole({
            roleId: role.id,
            permissionId: permission.id,
          });
          console.log(`✓ Assigned ${permission.action}.${permission.resource} to ${role.name}`);
        }
      } catch (error) {
        // Permission assignment may already exist
        console.log(`⚠️  Assignment may already exist`);
      }
    }

    // Create default SuperAdmin user
    console.log('Creating default SuperAdmin user...');
    try {
      const defaultPassword = 'superadmin123';
      const passwordHash = await JWTService.hashPassword(defaultPassword);

      const superAdminUser = await storage.createUser({
        email: 'superadmin@nesto.com',
        passwordHash,
        firstName: 'Super',
        lastName: 'Admin',
        role: 'superadmin',
        status: 'active',
      });

      console.log('✅ Created default SuperAdmin user:');
      console.log(`   Email: superadmin@nesto.com`);
      console.log(`   Password: ${defaultPassword}`);
      console.log(`   ID: ${superAdminUser.id}`);
    } catch (error) {
      console.log('⚠️  SuperAdmin user may already exist');
    }

    // Create sample Admin user
    console.log('Creating sample Admin user...');
    try {
      const defaultPassword = 'admin123';
      const passwordHash = await JWTService.hashPassword(defaultPassword);

      const adminUser = await storage.createUser({
        email: 'admin@nesto.com',
        passwordHash,
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        status: 'active',
      });

      console.log('✅ Created sample Admin user:');
      console.log(`   Email: admin@nesto.com`);
      console.log(`   Password: ${defaultPassword}`);
      console.log(`   ID: ${adminUser.id}`);
    } catch (error) {
      console.log('⚠️  Admin user may already exist');
    }

    // Create sample Vendor user
    console.log('Creating sample Vendor user...');
    try {
      const defaultPassword = 'vendor123';
      const passwordHash = await JWTService.hashPassword(defaultPassword);

      const vendorUser = await storage.createUser({
        email: 'vendor@nesto.com',
        passwordHash,
        firstName: 'Vendor',
        lastName: 'Owner',
        role: 'vendor',
        status: 'active',
      });

      console.log('✅ Created sample Vendor user:');
      console.log(`   Email: vendor@nesto.com`);
      console.log(`   Password: ${defaultPassword}`);
      console.log(`   ID: ${vendorUser.id}`);
    } catch (error) {
      console.log('⚠️  Vendor user may already exist');
    }

    // Create sample Customer user
    console.log('Creating sample Customer user...');
    try {
      const defaultPassword = 'customer123';
      const passwordHash = await JWTService.hashPassword(defaultPassword);

      const customerUser = await storage.createUser({
        email: 'customer@nesto.com',
        passwordHash,
        firstName: 'John',
        lastName: 'Customer',
        role: 'customer',
        status: 'active',
      });

      console.log('✅ Created sample Customer user:');
      console.log(`   Email: customer@nesto.com`);
      console.log(`   Password: ${defaultPassword}`);
      console.log(`   ID: ${customerUser.id}`);
    } catch (error) {
      console.log('⚠️  Customer user may already exist');
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Summary:');
    console.log(`- Roles created/verified: ${roles.length}`);
    console.log(`- Permissions created/verified: ${permissions.length}`);
    console.log('- Role-permission assignments completed');
    console.log('- Sample users created');
    console.log('\n🔐 Login Credentials:');
    console.log('SuperAdmin: superadmin@nesto.com / superadmin123');
    console.log('Admin: admin@nesto.com / admin123');
    console.log('Vendor: vendor@nesto.com / vendor123');
    console.log('Customer: customer@nesto.com / customer123');

  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log('✅ Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}