// portfolio-cms\frontend\admin\src\services\authService.js

import api from "./api.js";

export const login = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};
