// frontend\admin\src\app\AuthContext.jsx

import { createContext, useState } from "react";
import { login } from "../services/authService.js";
import { setToken, getToken, removeToken } from "../utils/tokenHelper.js";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // lazy initial state
  // where a function is passed into the usestate as an argument, and the returned value is used as the state
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = getToken()
    return saved ? true : false
  });

  const loginUser = async (email, password) => {
    const data = await login(email, password);
    setToken(data.token);
    setIsLoggedIn(true);
  };

  const logoutUser = () => {
    removeToken();
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
