import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Dummy users for authentication
const DUMMY_USERS = {
  'admin': { 
    username: 'admin', 
    password: 'admin123', 
    role: 'admin',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@nesto.com'
  },
  'vendor': { 
    username: 'vendor', 
    password: 'vendor123', 
    role: 'vendor',
    firstName: 'Vendor',
    lastName: 'Owner',
    email: 'vendor@nesto.com'
  },
  'user': { 
    username: 'user', 
    password: 'user123', 
    role: 'user',
    firstName: 'John',
    lastName: 'Customer',
    email: 'user@nesto.com'
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('auth_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('auth_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const foundUser = DUMMY_USERS[username];
    
    if (foundUser && foundUser.password === password) {
      const userSession = {
        username: foundUser.username,
        role: foundUser.role,
        firstName: foundUser.firstName,
        lastName: foundUser.lastName,
        email: foundUser.email
      };
      
      setUser(userSession);
      localStorage.setItem('auth_user', JSON.stringify(userSession));
      return { success: true, user: userSession };
    }
    
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  const hasAnyRole = (roles) => {
    return roles.includes(user?.role);
  };

  const value = {
    user,
    login,
    logout,
    hasRole,
    hasAnyRole,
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