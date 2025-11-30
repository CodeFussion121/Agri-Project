import React, { createContext, useContext, useState, useCallback } from 'react';

export type UserRole = 'exporter' | 'qa' | 'importer' | 'admin';

interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  organization?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User> = {
  'exporter1': { id: '1', username: 'exporter1', role: 'exporter', name: 'Green Valley Farms', organization: 'Green Valley Exports Ltd.' },
  'qa1': { id: '2', username: 'qa1', role: 'qa', name: 'AgriTest Labs', organization: 'AgriTest Quality Agency' },
  'importer1': { id: '3', username: 'importer1', role: 'importer', name: 'Global Foods Inc.', organization: 'Global Foods Import' },
  'admin': { id: '4', username: 'admin', role: 'admin', name: 'System Admin', organization: 'AgriQCert' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (username: string, password: string, role: UserRole): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Demo: accept any password, just check username exists and role matches
    const mockUser = mockUsers[username];
    if (mockUser && mockUser.role === role) {
      setUser(mockUser);
      return true;
    }
    
    // For demo, also allow any login with role
    if (password === 'demo') {
      setUser({
        id: Date.now().toString(),
        username,
        role,
        name: username,
        organization: 'Demo Organization',
      });
      return true;
    }
    
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
