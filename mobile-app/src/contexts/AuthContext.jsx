
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

// Dummy delivery partner user
const DUMMY_DELIVERY_USER = {
  username: 'delivery',
  password: 'delivery123',
  role: 'delivery',
  id: 'dp001',
  firstName: 'John',
  lastName: 'Rider',
  email: 'john.rider@nesto.com',
  phone: '+1234567890',
  vehicleType: 'motorcycle',
  rating: 4.8,
  totalDeliveries: 234
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('delivery_auth_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      if (username === DUMMY_DELIVERY_USER.username && password === DUMMY_DELIVERY_USER.password) {
        const userSession = {
          id: DUMMY_DELIVERY_USER.id,
          username: DUMMY_DELIVERY_USER.username,
          role: DUMMY_DELIVERY_USER.role,
          firstName: DUMMY_DELIVERY_USER.firstName,
          lastName: DUMMY_DELIVERY_USER.lastName,
          email: DUMMY_DELIVERY_USER.email,
          phone: DUMMY_DELIVERY_USER.phone,
          vehicleType: DUMMY_DELIVERY_USER.vehicleType,
          rating: DUMMY_DELIVERY_USER.rating,
          totalDeliveries: DUMMY_DELIVERY_USER.totalDeliveries,
          token: 'dummy-jwt-token-' + Date.now()
        };
        
        setUser(userSession);
        await AsyncStorage.setItem('delivery_auth_user', JSON.stringify(userSession));
        return { success: true, user: userSession };
      }
      
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (userData) => {
    // Mock registration - in real app would call API
    try {
      const newUser = {
        ...userData,
        id: 'dp_' + Date.now(),
        role: 'delivery',
        rating: 5.0,
        totalDeliveries: 0,
        token: 'dummy-jwt-token-' + Date.now()
      };
      
      setUser(newUser);
      await AsyncStorage.setItem('delivery_auth_user', JSON.stringify(newUser));
      return { success: true, user: newUser };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('delivery_auth_user');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateProfile = async (updates) => {
    try {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      await AsyncStorage.setItem('delivery_auth_user', JSON.stringify(updatedUser));
      return { success: true };
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, error: 'Profile update failed' };
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
