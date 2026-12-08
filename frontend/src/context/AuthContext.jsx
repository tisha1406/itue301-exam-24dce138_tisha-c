
import { createContext, useContext, useState } from "react";

// Create authentication context
const AuthContext = createContext();

// Provider component
export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  // Store user details after successful login
  const login = (data) => {
    setCustomer(data.customer);
    setToken(data.token);
    setRole(data.customer.role);
  };

  // Clear user details after logout
  const logout = () => {
    setCustomer(null);
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{ customer, token, role, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication data
export function useAuth() {
  return useContext(AuthContext);
}
