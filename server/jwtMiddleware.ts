import { Request, Response, NextFunction } from 'express';
import { JWTService, PermissionService } from './jwtUtils';
import { storage } from './storage';
import { type JWTPayload, type UserRole } from '@shared/schema';

// Extend Express Request interface
declare global {
  namespace Express {
    interface Request {
      jwtUser?: JWTPayload;
    }
  }
}

// JWT Authentication middleware
export const authenticateJWT = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = JWTService.extractTokenFromHeader(req.headers.authorization);
    
    if (!token) {
      return res.status(401).json({ message: 'Access token required' });
    }

    const payload = JWTService.verifyAccessToken(token);
    
    if (!payload) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    // Check if token is revoked
    const isRevoked = await storage.isTokenRevoked(payload.jti);
    if (isRevoked) {
      return res.status(401).json({ message: 'Token has been revoked' });
    }

    req.jwtUser = payload;
    next();
  } catch (error) {
    console.error('JWT Authentication error:', error);
    res.status(401).json({ message: 'Authentication failed' });
  }
};

// Permission-based authorization middleware
export const requirePermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!PermissionService.hasPermission(req.jwtUser.permissions, permission)) {
      return res.status(403).json({ message: `Permission '${permission}' required` });
    }

    next();
  };
};

// Multiple permissions (any) authorization middleware
export const requireAnyPermission = (permissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!PermissionService.hasAnyPermission(req.jwtUser.permissions, permissions)) {
      return res.status(403).json({ message: `One of these permissions required: ${permissions.join(', ')}` });
    }

    next();
  };
};

// Role-based authorization middleware
export const requireRole = (role: UserRole) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!PermissionService.hasRole(req.jwtUser.role, role)) {
      return res.status(403).json({ message: `Role '${role}' required` });
    }

    next();
  };
};

// Multiple roles authorization middleware
export const requireAnyRole = (roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!PermissionService.hasAnyRole(req.jwtUser.role, roles)) {
      return res.status(403).json({ message: `One of these roles required: ${roles.join(', ')}` });
    }

    next();
  };
};

// Role hierarchy authorization middleware
export const requireRoleOrHigher = (minimumRole: UserRole) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!PermissionService.hasRoleOrHigher(req.jwtUser.role, minimumRole)) {
      return res.status(403).json({ message: `Role '${minimumRole}' or higher required` });
    }

    next();
  };
};

// Vendor ownership middleware (ensures vendor can only access their own resources)
export const requireVendorOwnership = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // SuperAdmin and Admin can access any vendor's resources
    if (PermissionService.hasAnyRole(req.jwtUser.role, ['superadmin', 'admin'])) {
      return next();
    }

    // Vendor can only access their own resources
    if (req.jwtUser.role === 'vendor' && req.jwtUser.vendorId) {
      // Check if the requested resource belongs to this vendor
      const vendorId = req.params.vendorId || req.body.vendorId;
      if (vendorId && vendorId !== req.jwtUser.vendorId) {
        return res.status(403).json({ message: 'Access denied: You can only access your own vendor resources' });
      }
      return next();
    }

    // VendorStaff can only access resources of their vendor
    if (req.jwtUser.role === 'vendorstaff' && req.jwtUser.vendorId) {
      const vendorId = req.params.vendorId || req.body.vendorId;
      if (vendorId && vendorId !== req.jwtUser.vendorId) {
        return res.status(403).json({ message: 'Access denied: You can only access your vendor resources' });
      }
      return next();
    }

    res.status(403).json({ message: 'Access denied: Insufficient permissions' });
  } catch (error) {
    console.error('Vendor ownership check error:', error);
    res.status(500).json({ message: 'Authorization check failed' });
  }
};

// Customer ownership middleware (ensures customer can only access their own resources)
export const requireCustomerOwnership = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  // SuperAdmin and Admin can access any customer's resources
  if (PermissionService.hasAnyRole(req.jwtUser.role, ['superadmin', 'admin'])) {
    return next();
  }

  // Customer can only access their own resources
  if (req.jwtUser.role === 'customer') {
    const customerId = req.params.customerId || req.params.userId || req.body.customerId || req.body.userId;
    if (customerId && customerId !== req.jwtUser.sub) {
      return res.status(403).json({ message: 'Access denied: You can only access your own resources' });
    }
    return next();
  }

  res.status(403).json({ message: 'Access denied: Insufficient permissions' });
};