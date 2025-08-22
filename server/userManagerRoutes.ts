import { Router } from 'express';
import { z } from 'zod';
import { JWTService } from './jwtUtils';
import { storage } from './storage';
import { 
  authenticateJWT, 
  requireRole, 
  requireAnyRole, 
  requireVendorOwnership 
} from './jwtMiddleware';
import { type UserRole } from '@shared/schema';

const router = Router();

// Validation schemas
const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(['superadmin', 'admin', 'vendor', 'vendorstaff', 'customer', 'deliveryagent']),
  vendorId: z.string().optional(),
});

const updateUserSchema = z.object({
  email: z.string().email().optional(),
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  role: z.enum(['superadmin', 'admin', 'vendor', 'vendorstaff', 'customer', 'deliveryagent']).optional(),
  vendorId: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
});

const createStaffSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  roleId: z.string(),
});

const updateStaffSchema = z.object({
  roleId: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
});

// ====== ADMIN USER MANAGER ROUTES ======

// Get all users (Admin only)
router.get('/users', authenticateJWT, requireAnyRole(['superadmin', 'admin']), async (req, res) => {
  try {
    const users = await storage.getAllUsers();
    const usersWithoutPasswords = users.map(user => ({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      vendorId: user.vendorId,
      status: user.status,
      createdAt: user.createdAt,
    }));
    
    res.json(usersWithoutPasswords);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// Create user (Admin only)
router.post('/users', authenticateJWT, requireAnyRole(['superadmin', 'admin']), async (req, res) => {
  try {
    const userData = createUserSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await storage.getUserByEmail(userData.email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const passwordHash = await JWTService.hashPassword(userData.password);

    // Create user
    const user = await storage.createUser({
      email: userData.email,
      passwordHash,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userData.role as UserRole,
      vendorId: userData.vendorId,
      status: 'active',
    });

    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        vendorId: user.vendorId,
        status: user.status,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Create user error:', error);
    res.status(500).json({ message: 'Failed to create user' });
  }
});

// Update user (Admin only)
router.put('/users/:id', authenticateJWT, requireAnyRole(['superadmin', 'admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const updates = updateUserSchema.parse(req.body);

    // Check if user exists
    const existingUser = await storage.getUser(id);
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if email is already taken by another user
    if (updates.email) {
      const userWithEmail = await storage.getUserByEmail(updates.email);
      if (userWithEmail && userWithEmail.id !== id) {
        return res.status(400).json({ message: 'Email already taken by another user' });
      }
    }

    // Update user
    const updatedUser = await storage.updateUser(id, updates);

    res.json({
      message: 'User updated successfully',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        role: updatedUser.role,
        vendorId: updatedUser.vendorId,
        status: updatedUser.status,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Failed to update user' });
  }
});

// Delete user (Admin only)
router.delete('/users/:id', authenticateJWT, requireAnyRole(['superadmin', 'admin']), async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const user = await storage.getUser(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Soft delete user
    await storage.deleteUser(id);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Failed to delete user' });
  }
});

// Reset user password (Admin only)
router.post('/users/:id/reset-password', authenticateJWT, requireAnyRole(['superadmin', 'admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = z.object({ newPassword: z.string().min(6) }).parse(req.body);

    // Check if user exists
    const user = await storage.getUser(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Hash new password
    const passwordHash = await JWTService.hashPassword(newPassword);

    // Update user password
    await storage.updateUser(id, { passwordHash });

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Failed to reset password' });
  }
});

// ====== VENDOR STAFF MANAGER ROUTES ======

// Get vendor staff (Vendor only - their own staff)
router.get('/vendor/staff', authenticateJWT, requireRole('vendor'), requireVendorOwnership, async (req, res) => {
  try {
    if (!req.jwtUser?.vendorId) {
      return res.status(400).json({ message: 'Vendor ID not found in token' });
    }

    const staff = await storage.getStaffByVendor(req.jwtUser.vendorId);
    
    const staffWithoutPasswords = staff.map(s => ({
      id: s.id,
      userId: s.userId,
      vendorId: s.vendorId,
      roleId: s.roleId,
      status: s.status,
      createdAt: s.createdAt,
      user: {
        id: s.user.id,
        email: s.user.email,
        firstName: s.user.firstName,
        lastName: s.user.lastName,
      },
      role: {
        id: s.role.id,
        name: s.role.name,
        description: s.role.description,
      },
    }));
    
    res.json(staffWithoutPasswords);
  } catch (error) {
    console.error('Get vendor staff error:', error);
    res.status(500).json({ message: 'Failed to fetch staff' });
  }
});

// Create vendor staff (Vendor only)
router.post('/vendor/staff', authenticateJWT, requireRole('vendor'), requireVendorOwnership, async (req, res) => {
  try {
    if (!req.jwtUser?.vendorId) {
      return res.status(400).json({ message: 'Vendor ID not found in token' });
    }

    const staffData = createStaffSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await storage.getUserByEmail(staffData.email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const passwordHash = await JWTService.hashPassword(staffData.password);

    // Create user first
    const user = await storage.createUser({
      email: staffData.email,
      passwordHash,
      firstName: staffData.firstName,
      lastName: staffData.lastName,
      role: 'vendorstaff' as UserRole,
      vendorId: req.jwtUser.vendorId,
      status: 'active',
    });

    // Create staff record
    const staff = await storage.createStaff({
      userId: user.id,
      vendorId: req.jwtUser.vendorId,
      roleId: staffData.roleId,
      status: 'active',
    });

    res.status(201).json({
      message: 'Staff member created successfully',
      staff: {
        id: staff.id,
        userId: staff.userId,
        vendorId: staff.vendorId,
        roleId: staff.roleId,
        status: staff.status,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Create staff error:', error);
    res.status(500).json({ message: 'Failed to create staff member' });
  }
});

// Update vendor staff (Vendor only)
router.put('/vendor/staff/:id', authenticateJWT, requireRole('vendor'), requireVendorOwnership, async (req, res) => {
  try {
    if (!req.jwtUser?.vendorId) {
      return res.status(400).json({ message: 'Vendor ID not found in token' });
    }

    const { id } = req.params;
    const updates = updateStaffSchema.parse(req.body);

    // Get current staff to verify ownership
    const currentStaff = await storage.getStaffByVendor(req.jwtUser.vendorId);
    const staffMember = currentStaff.find(s => s.id === id);
    
    if (!staffMember) {
      return res.status(404).json({ message: 'Staff member not found' });
    }

    // Update staff
    const updatedStaff = await storage.updateStaff(id, updates);

    // If status is being changed, also update the user status
    if (updates.status) {
      await storage.updateUser(staffMember.userId, { status: updates.status });
    }

    res.json({
      message: 'Staff member updated successfully',
      staff: updatedStaff,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    console.error('Update staff error:', error);
    res.status(500).json({ message: 'Failed to update staff member' });
  }
});

// Delete vendor staff (Vendor only)
router.delete('/vendor/staff/:id', authenticateJWT, requireRole('vendor'), requireVendorOwnership, async (req, res) => {
  try {
    if (!req.jwtUser?.vendorId) {
      return res.status(400).json({ message: 'Vendor ID not found in token' });
    }

    const { id } = req.params;

    // Get current staff to verify ownership
    const currentStaff = await storage.getStaffByVendor(req.jwtUser.vendorId);
    const staffMember = currentStaff.find(s => s.id === id);
    
    if (!staffMember) {
      return res.status(404).json({ message: 'Staff member not found' });
    }

    // Soft delete staff
    await storage.deleteStaff(id);
    
    // Also soft delete the user
    await storage.deleteUser(staffMember.userId);

    res.json({ message: 'Staff member deleted successfully' });
  } catch (error) {
    console.error('Delete staff error:', error);
    res.status(500).json({ message: 'Failed to delete staff member' });
  }
});

export default router;