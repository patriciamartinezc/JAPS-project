// client/src/context/AuthContext.jsx
// useContext: the logged-in user, login() and logout() are shared with the
// header, the forms and the pages that hide or disable buttons.
import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getToken, setToken } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id, name, email, role } or null
  // true while we check a token that was saved in a previous visit
  const [checking, setChecking] = useState(Boolean(getToken()));

  // On first load: if a token is saved, ask the server who it belongs to.
  useEffect(() => {
    if (!getToken()) return;
    apiRequest("GET", "/auth/me")
      .then(setUser)
      .catch(() => setToken(null)) // expired or invalid token: forget it
      .finally(() => setChecking(false));
  }, []);

  // POST /auth/login answers { token }; then /auth/me gives the user.
  // Errors (400 field errors, 401 wrong credentials) travel up to the form.
  async function login(email, password) {
    const { token } = await apiRequest("POST", "/auth/login", { email, password });
    setToken(token);
    const me = await apiRequest("GET", "/auth/me");
    setUser(me);
    return me;
  }

  // Signing up does not log you in: the form calls login() afterwards.
  function signup(name, email, password) {
    return apiRequest("POST", "/auth/signup", { name, email, password });
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  const value = { user, checking, isAdmin: user?.role === "admin", login, signup, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// A small custom hook so components write useAuth() instead of useContext(AuthContext)
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
