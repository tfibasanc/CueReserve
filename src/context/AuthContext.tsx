import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'admin' | 'staff';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored auth on mount
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Dummy login - replace with actual API call
    // Admin credentials: admin@cuereserve.com / admin123
    // User credentials: user@example.com / user123
    
    let mockUser: User;
    
    if (email === 'admin@cuereserve.com' && password === 'admin123') {
      mockUser = {
        id: 1,
        name: 'Admin User',
        email: email,
        role: 'admin',
      };
    } else if (email === 'user@example.com' && password === 'user123') {
      mockUser = {
        id: 2,
        name: 'John Doe',
        email: email,
        role: 'customer',
      };
    } else {
      throw new Error('Invalid credentials');
    }

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'dummy-jwt-token');
  };

  const register = async (name: string, email: string, password: string) => {
    // Dummy registration - replace with actual API call
    const mockUser: User = {
      id: Date.now(),
      name,
      email,
      role: 'customer',
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'dummy-jwt-token');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin' || user?.role === 'staff',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
