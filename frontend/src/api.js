const normalizeBaseUrl = (value) => (value ? value.replace(/\/$/, '') : '');

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return normalizeBaseUrl(import.meta.env.VITE_API_URL);
  }

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return 'http://localhost:5000';
    }

    if (host === 'purelex.onrender.com') {
      return 'https://purelex-backend.onrender.com';
    }

    if (host === 'purelux.onrender.com') {
      return 'https://purelux-backend.onrender.com';
    }
  }

  return 'https://purelex-backend.onrender.com';
};

export const getApiUrl = (path = '') => {
  const baseUrl = getApiBaseUrl();
  const safePath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${safePath}`;
};

export const apiFetch = (path, options = {}) => fetch(getApiUrl(path), options);
