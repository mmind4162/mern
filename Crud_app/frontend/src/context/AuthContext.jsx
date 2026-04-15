// AuthContext.jsx - Global Authentication State
// React Context lets any component in the app know if the user is logged in.
// Instead of passing token as props through every component, we use Context.

import { createContext, useContext, useState } from "react";

// 1. Create the context object
const AuthContext = createContext();

// 2. AuthProvider wraps the whole app (in index.js / App.jsx)
//    It holds the token state and exposes login/logout functions.
export function AuthProvider({ children }) {
  // Read token from localStorage on first load
  // So if the user refreshes the page, they stay logged in
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Called after successful login or signup
  const login = (newToken) => {
    localStorage.setItem("token", newToken); // persist in browser
    setToken(newToken);                       // update React state
  };

  // Called when user clicks Logout
  const logout = () => {
    localStorage.removeItem("token"); // clear from browser
    setToken(null);                   // update React state
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook — any component can call useAuth() to get token/login/logout
export function useAuth() {
  return useContext(AuthContext);
}
