// frontend/admin/src/hooks/useAuth.js

import { useContext } from "react";
import { AuthContext } from "../app/AuthContext.jsx";

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside an AuthProvider");

  const { isLoggedIn, loginUser, logoutUser } = context;

  return {
    isLoggedIn,
    loginUser,
    logoutUser,
  };
};
