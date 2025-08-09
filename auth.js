import Cookies from 'js-cookie';

const TOKEN_KEY = 'ventora_auth_token';
const USER_KEY = 'ventora_user_data';

export const loginUser = (username, token) => {
  Cookies.set(TOKEN_KEY, token, { expires: 7 }); // Token expira en 7 días
  Cookies.set(USER_KEY, JSON.stringify({ username }), { expires: 7 });
};

export const logoutUser = () => {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(USER_KEY);
};

export const isAuthenticated = () => {
  return Cookies.get(TOKEN_KEY) !== undefined;
};

export const getAuthUser = () => {
  const userData = Cookies.get(USER_KEY);
  return userData ? JSON.parse(userData) : null;
};