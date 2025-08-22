import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { type JWTPayload, type UserRole } from '@shared/schema';

// JWT Configuration
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const JWT_EXPIRES_IN = '15m'; // Access token expires in 15 minutes
const REFRESH_TOKEN_EXPIRES_IN = '7d'; // Refresh token expires in 7 days

export class JWTService {
  // Generate access token
  static generateAccessToken(payload: Omit<JWTPayload, 'iat' | 'exp' | 'jti'>): string {
    const jti = crypto.randomUUID();
    const now = Math.floor(Date.now() / 1000);
    
    const tokenPayload: JWTPayload = {
      ...payload,
      iat: now,
      exp: now + (15 * 60), // 15 minutes
      jti,
    };

    return jwt.sign(tokenPayload, JWT_SECRET, { 
      algorithm: 'HS256',
      expiresIn: JWT_EXPIRES_IN 
    });
  }

  // Generate refresh token
  static generateRefreshToken(): { token: string; expiresAt: Date } {
    const token = crypto.randomBytes(64).toString('hex');
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    return { token, expiresAt };
  }

  // Verify access token
  static verifyAccessToken(token: string): JWTPayload | null {
    try {
      const payload = jwt.verify(token, JWT_SECRET) as JWTPayload;
      return payload;
    } catch (error) {
      return null;
    }
  }

  // Hash password
  static async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  // Verify password
  static async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  // Extract token from Authorization header
  static extractTokenFromHeader(authHeader: string | undefined): string | null {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    return authHeader.substring(7);
  }
}

// Permission checking utilities
export class PermissionService {
  // Check if user has specific permission
  static hasPermission(userPermissions: string[], requiredPermission: string): boolean {
    return userPermissions.includes(requiredPermission);
  }

  // Check if user has any of the required permissions
  static hasAnyPermission(userPermissions: string[], requiredPermissions: string[]): boolean {
    return requiredPermissions.some(permission => userPermissions.includes(permission));
  }

  // Check if user has all required permissions
  static hasAllPermissions(userPermissions: string[], requiredPermissions: string[]): boolean {
    return requiredPermissions.every(permission => userPermissions.includes(permission));
  }

  // Check if user has role
  static hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
    return userRole === requiredRole;
  }

  // Check if user has any of the required roles
  static hasAnyRole(userRole: UserRole, requiredRoles: UserRole[]): boolean {
    return requiredRoles.includes(userRole);
  }

  // Role hierarchy check (higher roles include lower role permissions)
  static hasRoleOrHigher(userRole: UserRole, minimumRole: UserRole): boolean {
    const roleHierarchy: Record<UserRole, number> = {
      'customer': 1,
      'deliveryagent': 2,
      'vendorstaff': 3,
      'vendor': 4,
      'admin': 5,
      'superadmin': 6,
    };

    return roleHierarchy[userRole] >= roleHierarchy[minimumRole];
  }
}