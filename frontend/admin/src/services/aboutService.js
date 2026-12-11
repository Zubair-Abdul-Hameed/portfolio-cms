// portfolio-cms\frontend\admin\src\services\aboutService.js

import api from "./api.js";

export const getAbout = async () => {
  const response = await api.get("/about");
  return response.data.about;
};

export const updateAbout = async (data) => {
  const response = await api.patch("/about", data);
  return response.data.about;
};
