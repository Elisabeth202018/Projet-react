import React, { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // .trim() enlève les espaces, .toLowerCase() ignore les majuscules
  const login = (u, p) => {
    if (
      u.trim().toLowerCase() === "shecode@test.com" &&
      p.trim() === "123456"
    ) {
      setUser(u);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
