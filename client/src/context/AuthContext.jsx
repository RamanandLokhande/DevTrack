import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "./authContextValue";
import { authApi } from "../api/authApi";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      const token = localStorage.getItem(
        "devtrack-token"
      );

      if (!token) {
        if (active) setLoading(false);
        return;
      }

      try {
        const data = await authApi.getMe();

        if (active) {
          setUser(data.user);
        }
      } catch {
        if (active) {
          localStorage.removeItem("devtrack-token");
          setUser(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    const handleUnauthorized = () => {
      localStorage.removeItem("devtrack-token");
      setUser(null);
      queryClient.clear();
    };

    window.addEventListener(
      "devtrack:unauthorized",
      handleUnauthorized
    );

    initializeAuth();

    return () => {
      active = false;

      window.removeEventListener(
        "devtrack:unauthorized",
        handleUnauthorized
      );
    };
  }, [queryClient]);

  const authenticate = async (data) => {
    if (!data.token) {
      throw new Error("Authentication token missing");
    }

    queryClient.clear();

    localStorage.setItem(
      "devtrack-token",
      data.token
    );

    try {
      const profile = await authApi.getMe();

      if (!profile.user) {
        throw new Error("User profile missing");
      }

      setUser(profile.user);
      return profile.user;
    } catch (error) {
      localStorage.removeItem("devtrack-token");
      setUser(null);
      throw error;
    }
  };

  const login = async (credentials) => {
    const data = await authApi.login(credentials);
    return authenticate(data);
  };

  const register = async (details) => {
    const data = await authApi.register(details);
    return authenticate(data);
  };

  const logout = () => {
    localStorage.removeItem("devtrack-token");
    setUser(null);
    queryClient.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}