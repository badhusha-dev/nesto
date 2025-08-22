import {
  users,
  vendors,
  products,
  orders,
  orderItems,
  cartItems,
  roles,
  permissions,
  rolePermissions,
  staff,
  revokedTokens,
  type User,
  type UpsertUser,
  type InsertVendor,
  type Vendor,
  type InsertProduct,
  type Product,
  type InsertOrder,
  type Order,
  type InsertOrderItem,
  type OrderItem,
  type InsertCartItem,
  type CartItem,
  type InsertRole,
  type Role,
  type InsertPermission,
  type Permission,
  type InsertRolePermission,
  type RolePermission,
  type InsertStaff,
  type Staff,
  type InsertRevokedToken,
  type RevokedToken,
  type UserWithPermissions,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, count } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserSubscription(id: string, tier: 'free' | 'standard' | 'premium', expiresAt?: Date): Promise<User>;
  incrementDeliveryUsage(id: string): Promise<void>;
  resetDeliveryUsage(id: string): Promise<void>;

  // Vendor operations
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  getVendor(id: string): Promise<Vendor | undefined>;
  getVendorByUserId(userId: string): Promise<Vendor | undefined>;
  getVendorsByCategory(category: string): Promise<Vendor[]>;
  getAllVendors(): Promise<Vendor[]>;
  updateVendor(id: string, updates: Partial<InsertVendor>): Promise<Vendor>;

  // Product operations
  createProduct(product: InsertProduct): Promise<Product>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByVendor(vendorId: string): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getAllProducts(): Promise<Product[]>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Cart operations
  addToCart(item: InsertCartItem): Promise<CartItem>;
  getCartItems(userId: string): Promise<(CartItem & { product: Product; vendor: Vendor })[]>;
  updateCartItem(id: string, quantity: number): Promise<CartItem>;
  removeFromCart(id: string): Promise<void>;
  clearCart(userId: string): Promise<void>;

  // Order operations
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  getOrdersByVendor(vendorId: string): Promise<Order[]>;
  getAllOrders(): Promise<Order[]>;
  updateOrderStatus(id: string, status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'): Promise<Order>;
  getOrderItems(orderId: string): Promise<(OrderItem & { product: Product })[]>;

  // Analytics
  getVendorStats(vendorId: string): Promise<{
    totalOrders: number;
    totalRevenue: string;
    averageRating: string;
    averageDeliveryTime: number;
  }>;
  getPlatformStats(): Promise<{
    totalRevenue: string;
    totalVendors: number;
    totalUsers: number;
    totalOrders: number;
  }>;

  // Role and Permission operations
  createRole(role: InsertRole): Promise<Role>;
  getRoles(): Promise<Role[]>;
  createPermission(permission: InsertPermission): Promise<Permission>;
  getPermissions(): Promise<Permission[]>;
  assignPermissionToRole(rolePermission: InsertRolePermission): Promise<RolePermission>;
  getUserPermissions(userId: string): Promise<Permission[]>;
  getUserWithPermissions(userId: string): Promise<UserWithPermissions | undefined>;

  // Staff operations
  createStaff(staff: InsertStaff): Promise<Staff>;
  getStaffByVendor(vendorId: string): Promise<(Staff & { user: User; role: Role })[]>;
  updateStaff(staffId: string, updates: Partial<InsertStaff>): Promise<Staff>;
  deleteStaff(staffId: string): Promise<void>;

  // JWT Token operations
  revokeToken(revokedToken: InsertRevokedToken): Promise<RevokedToken>;
  isTokenRevoked(jti: string): Promise<boolean>;
  cleanupExpiredTokens(): Promise<void>;

  // User Management operations
  createUser(user: UpsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  updateUser(userId: string, updates: Partial<UpsertUser>): Promise<User>;
  deleteUser(userId: string): Promise<void>;
  getUserByEmail(email: string): Promise<User | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserSubscription(id: string, tier: 'free' | 'standard' | 'premium', expiresAt?: Date): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        subscriptionTier: tier,
        subscriptionExpiresAt: expiresAt,
        deliveriesUsed: 0, // Reset on subscription change
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async incrementDeliveryUsage(id: string): Promise<void> {
    await db
      .update(users)
      .set({
        deliveriesUsed: sql`${users.deliveriesUsed} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id));
  }

  async resetDeliveryUsage(id: string): Promise<void> {
    await db
      .update(users)
      .set({
        deliveriesUsed: 0,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id));
  }

  // Vendor operations
  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const [newVendor] = await db.insert(vendors).values(vendor).returning();
    return newVendor;
  }

  async getVendor(id: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.id, id));
    return vendor;
  }

  async getVendorByUserId(userId: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.userId, userId));
    return vendor;
  }

  async getVendorsByCategory(category: string): Promise<Vendor[]> {
    return await db
      .select()
      .from(vendors)
      .where(and(eq(vendors.category, category as any), eq(vendors.isActive, true)))
      .orderBy(desc(vendors.rating));
  }

  async getAllVendors(): Promise<Vendor[]> {
    return await db
      .select()
      .from(vendors)
      .where(eq(vendors.isActive, true))
      .orderBy(desc(vendors.rating));
  }

  async updateVendor(id: string, updates: Partial<InsertVendor>): Promise<Vendor> {
    const [vendor] = await db
      .update(vendors)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(vendors.id, id))
      .returning();
    return vendor;
  }

  // Product operations
  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getProductsByVendor(vendorId: string): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(and(eq(products.vendorId, vendorId), eq(products.isAvailable, true)))
      .orderBy(products.name);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(and(eq(products.category, category as any), eq(products.isAvailable, true)))
      .orderBy(products.name);
  }

  async getAllProducts(): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(eq(products.isAvailable, true))
      .orderBy(products.name);
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db
      .update(products)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.update(products).set({ isAvailable: false }).where(eq(products.id, id));
  }

  // Cart operations
  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const [existingItem] = await db
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.userId, item.userId), eq(cartItems.productId, item.productId)));

    if (existingItem) {
      // Update quantity
      const [updatedItem] = await db
        .update(cartItems)
        .set({
          quantity: existingItem.quantity + item.quantity,
          updatedAt: new Date(),
        })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updatedItem;
    } else {
      // Create new cart item
      const [newItem] = await db.insert(cartItems).values(item).returning();
      return newItem;
    }
  }

  async getCartItems(userId: string): Promise<(CartItem & { product: Product; vendor: Vendor })[]> {
    return await db
      .select({
        id: cartItems.id,
        userId: cartItems.userId,
        productId: cartItems.productId,
        quantity: cartItems.quantity,
        createdAt: cartItems.createdAt,
        updatedAt: cartItems.updatedAt,
        product: products,
        vendor: vendors,
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .innerJoin(vendors, eq(products.vendorId, vendors.id))
      .where(eq(cartItems.userId, userId))
      .orderBy(cartItems.createdAt);
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const [item] = await db
      .update(cartItems)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(cartItems.id, id))
      .returning();
    return item;
  }

  async removeFromCart(id: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(userId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.userId, userId));
  }

  // Order operations
  async createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    
    // Add order items
    if (items.length > 0) {
      await db.insert(orderItems).values(
        items.map(item => ({ ...item, orderId: newOrder.id }))
      );
    }

    return newOrder;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.customerId, customerId))
      .orderBy(desc(orders.createdAt));
  }

  async getOrdersByVendor(vendorId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.vendorId, vendorId))
      .orderBy(desc(orders.createdAt));
  }

  async getAllOrders(): Promise<Order[]> {
    return await db.select().from(orders).orderBy(desc(orders.createdAt));
  }

  async updateOrderStatus(id: string, status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'): Promise<Order> {
    const [order] = await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return order;
  }

  async getOrderItems(orderId: string): Promise<(OrderItem & { product: Product })[]> {
    return await db
      .select({
        id: orderItems.id,
        orderId: orderItems.orderId,
        productId: orderItems.productId,
        quantity: orderItems.quantity,
        price: orderItems.price,
        createdAt: orderItems.createdAt,
        product: products,
      })
      .from(orderItems)
      .innerJoin(products, eq(orderItems.productId, products.id))
      .where(eq(orderItems.orderId, orderId));
  }

  // Analytics
  async getVendorStats(vendorId: string): Promise<{
    totalOrders: number;
    totalRevenue: string;
    averageRating: string;
    averageDeliveryTime: number;
  }> {
    const [orderStats] = await db
      .select({
        totalOrders: count(orders.id),
        totalRevenue: sql<string>`COALESCE(SUM(${orders.total}), 0)`,
      })
      .from(orders)
      .where(eq(orders.vendorId, vendorId));

    const [vendor] = await db
      .select({
        rating: vendors.rating,
        deliveryTime: vendors.deliveryTime,
      })
      .from(vendors)
      .where(eq(vendors.id, vendorId));

    return {
      totalOrders: orderStats?.totalOrders || 0,
      totalRevenue: orderStats?.totalRevenue || '0',
      averageRating: vendor?.rating || '0.00',
      averageDeliveryTime: vendor?.deliveryTime || 0,
    };
  }

  async getPlatformStats(): Promise<{
    totalRevenue: string;
    totalVendors: number;
    totalUsers: number;
    totalOrders: number;
  }> {
    const [revenueStats] = await db
      .select({
        totalRevenue: sql<string>`COALESCE(SUM(${orders.total}), 0)`,
        totalOrders: count(orders.id),
      })
      .from(orders);

    const [vendorCount] = await db
      .select({ count: count(vendors.id) })
      .from(vendors)
      .where(eq(vendors.isActive, true));

    const [userCount] = await db
      .select({ count: count(users.id) })
      .from(users);

    return {
      totalRevenue: revenueStats?.totalRevenue || '0',
      totalVendors: vendorCount?.count || 0,
      totalUsers: userCount?.count || 0,
      totalOrders: revenueStats?.totalOrders || 0,
    };
  }

  // Role and Permission operations
  async createRole(role: InsertRole): Promise<Role> {
    const [newRole] = await db.insert(roles).values(role).returning();
    return newRole;
  }

  async getRoles(): Promise<Role[]> {
    return await db.select().from(roles);
  }

  async createPermission(permission: InsertPermission): Promise<Permission> {
    const [newPermission] = await db.insert(permissions).values(permission).returning();
    return newPermission;
  }

  async getPermissions(): Promise<Permission[]> {
    return await db.select().from(permissions);
  }

  async assignPermissionToRole(rolePermission: InsertRolePermission): Promise<RolePermission> {
    const [assignment] = await db.insert(rolePermissions).values(rolePermission).returning();
    return assignment;
  }

  async getUserPermissions(userId: string): Promise<Permission[]> {
    // For basic users, get permissions through their role
    const user = await this.getUser(userId);
    if (!user) return [];

    // Get role-based permissions
    const roleBasedPermissions = await db
      .select({ permission: permissions })
      .from(permissions)
      .innerJoin(rolePermissions, eq(permissions.id, rolePermissions.permissionId))
      .innerJoin(roles, eq(rolePermissions.roleId, roles.id))
      .where(eq(roles.name, user.role));

    return roleBasedPermissions.map(rp => rp.permission);
  }

  async getUserWithPermissions(userId: string): Promise<UserWithPermissions | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;

    const userPermissions = await this.getUserPermissions(userId);
    return { ...user, permissions: userPermissions };
  }

  // Staff operations
  async createStaff(staffData: InsertStaff): Promise<Staff> {
    const [newStaff] = await db.insert(staff).values(staffData).returning();
    return newStaff;
  }

  async getStaffByVendor(vendorId: string): Promise<(Staff & { user: User; role: Role })[]> {
    return await db
      .select({
        id: staff.id,
        userId: staff.userId,
        vendorId: staff.vendorId,
        roleId: staff.roleId,
        status: staff.status,
        createdAt: staff.createdAt,
        updatedAt: staff.updatedAt,
        user: users,
        role: roles,
      })
      .from(staff)
      .innerJoin(users, eq(staff.userId, users.id))
      .innerJoin(roles, eq(staff.roleId, roles.id))
      .where(eq(staff.vendorId, vendorId));
  }

  async updateStaff(staffId: string, updates: Partial<InsertStaff>): Promise<Staff> {
    const [updatedStaff] = await db
      .update(staff)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(staff.id, staffId))
      .returning();
    return updatedStaff;
  }

  async deleteStaff(staffId: string): Promise<void> {
    await db.update(staff).set({ status: 'inactive' }).where(eq(staff.id, staffId));
  }

  // JWT Token operations
  async revokeToken(revokedToken: InsertRevokedToken): Promise<RevokedToken> {
    const [token] = await db.insert(revokedTokens).values(revokedToken).returning();
    return token;
  }

  async isTokenRevoked(jti: string): Promise<boolean> {
    const [token] = await db
      .select()
      .from(revokedTokens)
      .where(eq(revokedTokens.jti, jti));
    return !!token;
  }

  async cleanupExpiredTokens(): Promise<void> {
    await db
      .delete(revokedTokens)
      .where(sql`${revokedTokens.expiresAt} < NOW()`);
  }

  // User Management operations
  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.status, 'active'));
  }

  async updateUser(userId: string, updates: Partial<UpsertUser>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async deleteUser(userId: string): Promise<void> {
    await db.update(users).set({ status: 'inactive' }).where(eq(users.id, userId));
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }
}

export const storage = new DatabaseStorage();
