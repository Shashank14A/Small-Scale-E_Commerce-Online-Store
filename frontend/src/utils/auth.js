//  Save both token and user info together
export const setToken = (token, user) => {
  localStorage.setItem("token", token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
};

//  Get token
export const getToken = () => localStorage.getItem("token");

// Get user object
export const getUser = () => {
  const userData = localStorage.getItem("user");
  return userData ? JSON.parse(userData) : null;
};

//  Check authentication
export const isAuthenticated = () => !!getToken();

//  Logout — clear everything
export const removeToken = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
