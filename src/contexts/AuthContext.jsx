import { useEffect, useState } from "react";
import { getUser } from "../services/auth/auth";
import { UserContext } from "./userContext";

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const checkUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setUser(null);
        setError(null);
        return;
      }

      const userData = await getUser();
      setUser(userData);
      setError(null);
    } catch (err) {
      setUser(null);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initializeUser = async () => {
      await checkUser();
    };
    void initializeUser();
  }, []);

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const clearUser = () => {
    setUser(null);
    setError(null);
  };

  const refetchUser = async () => {
    setIsLoading(true);
    await checkUser();
  };

  const value = {
    user,
    isLoading,
    error,
    updateUser,
    clearUser,
    refetchUser,
    isAuthenticated: !!user,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};