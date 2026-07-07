const AUTH_STORAGE_KEY = "minimarketku-user";

function getStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_error) {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

function getAuthToken() {
  return getStoredUser()?.token || null;
}

function getAuthHeader() {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function requireLogin(redirectPath = "/login") {
  if (!getAuthToken()) {
    window.location.href = redirectPath;
    return false;
  }

  return true;
}

function clearUser() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

window.minimarketAuth = {
  clearUser,
  getAuthHeader,
  getAuthToken,
  getStoredUser,
  requireLogin,
  saveUser,
};
