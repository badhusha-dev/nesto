import { Router } from 'express';
import { z } from 'zod';
import { JWTService } from './jwtUtils';
import { storage } from './storage';
import { authenticateJWT, requireRole, requireAnyRole } from './jwtMiddleware';
import { type UserRole } from '@shared/schema';

const router = Router();

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(['customer', 'vendor', 'deliveryagent']).optional().default('customer'),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const refreshSchema = z.object({
  refreshToken: z.string(),
});

// Register endpoint
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, role } = registerSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await storage.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const passwordHash = await JWTService.hashPassword(password);

    // Create user
    const user = await storage.createUser({
      email,
      passwordHash,
      firstName,
      lastName,
      role: role as UserRole,
      status: 'active',
    });

    // Get user permissions
    const userWithPermissions = await storage.getUserWithPermissions(user.id);
    if (!userWithPermissions) {
      return res.status(500).json({ message: 'Failed to retrieve user permissions' });
    }

    // Generate tokens
    const accessToken = JWTService.generateAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role as UserRole,
      vendorId: user.vendorId || undefined,
      permissions: userWithPermissions.permissions.map(p => `${p.action}.${p.resource}`),
    });

    const { token: refreshToken, expiresAt } = JWTService.generateRefreshToken();

    // Update user with refresh token
    await storage.updateUser(user.id, {
      refreshToken,
      refreshTokenExpiresAt: expiresAt,
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    // Find user
    const user = await storage.getUserByEmail(email);
    if (!user || user.status !== 'active') {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Verify password
    if (!user.passwordHash || !await JWTService.verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Get user permissions
    const userWithPermissions = await storage.getUserWithPermissions(user.id);
    if (!userWithPermissions) {
      return res.status(500).json({ message: 'Failed to retrieve user permissions' });
    }

    // Generate tokens
    const accessToken = JWTService.generateAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role as UserRole,
      vendorId: user.vendorId || undefined,
      permissions: userWithPermissions.permissions.map(p => `${p.action}.${p.resource}`),
    });

    const { token: refreshToken, expiresAt } = JWTService.generateRefreshToken();

    // Update user with refresh token
    await storage.updateUser(user.id, {
      refreshToken,
      refreshTokenExpiresAt: expiresAt,
    });

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Refresh token endpoint
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = refreshSchema.parse(req.body);

    // Find user with this refresh token
    const users = await storage.getAllUsers();
    const user = users.find(u => u.refreshToken === refreshToken && 
      u.refreshTokenExpiresAt && u.refreshTokenExpiresAt > new Date());

    if (!user) {
      return res.status(401).json({ message: 'Invalid or expired refresh token' });
    }

    // Get user permissions
    const userWithPermissions = await storage.getUserWithPermissions(user.id);
    if (!userWithPermissions) {
      return res.status(500).json({ message: 'Failed to retrieve user permissions' });
    }

    // Generate new tokens
    const accessToken = JWTService.generateAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role as UserRole,
      vendorId: user.vendorId || undefined,
      permissions: userWithPermissions.permissions.map(p => `${p.action}.${p.resource}`),
    });

    const { token: newRefreshToken, expiresAt } = JWTService.generateRefreshToken();

    // Update user with new refresh token
    await storage.updateUser(user.id, {
      refreshToken: newRefreshToken,
      refreshTokenExpiresAt: expiresAt,
    });

    res.json({
      accessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Token refresh error:', error);
    res.status(500).json({ message: 'Token refresh failed' });
  }
});

// Logout endpoint
router.post('/logout', authenticateJWT, async (req, res) => {
  try {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // Revoke the current access token
    await storage.revokeToken({
      jti: req.jwtUser.jti,
      userId: req.jwtUser.sub,
      expiresAt: new Date(req.jwtUser.exp * 1000),
    });

    // Clear refresh token
    await storage.updateUser(req.jwtUser.sub, {
      refreshToken: null,
      refreshTokenExpiresAt: null,
    });

    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Logout failed' });
  }
});

// Get current user endpoint
router.get('/me', authenticateJWT, async (req, res) => {
  try {
    if (!req.jwtUser) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const user = await storage.getUser(req.jwtUser.sub);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userPermissions = await storage.getUserPermissions(user.id);

    res.json({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      vendorId: user.vendorId,
      permissions: userPermissions.map(p => `${p.action}.${p.resource}`),
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ message: 'Failed to get user information' });
  }
});

export default router;