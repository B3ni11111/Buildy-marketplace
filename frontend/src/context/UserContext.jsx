import { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../api/mockData';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [currentUserRole, setCurrentUserRole] = useState(() => {
    const saved = localStorage.getItem('userRole');
    return saved || 'customer';
  });

  const currentUser = mockUsers[currentUserRole];

  useEffect(() => {
    localStorage.setItem('userRole', currentUserRole);
  }, [currentUserRole]);

  const switchRole = (role) => {
    if (mockUsers[role]) {
      setCurrentUserRole(role);
    }
  };

  return (
    <UserContext.Provider value={{ currentUser, currentUserRole, switchRole }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}
