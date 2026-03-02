import axios from 'axios';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';

const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8085';
const normalizedBaseUrl = rawBaseUrl.replace(/\/api\/?$/, '').replace(/\/+$/, '');

const api = axios.create({
  baseURL: normalizedBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

const waitForAuthUser = (): Promise<User | null> => new Promise((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    unsubscribe();
    resolve(user);
  });
});

api.interceptors.request.use(async (config) => {
  const url = config.url || '';
  const isAdminRequest = url.startsWith('/api/admin/');
  let user = auth.currentUser;
  if (!user && isAdminRequest) {
    user = await waitForAuthUser();
  }
  if (user) {
    config.headers = config.headers ?? {};
    if (!config.headers.Authorization) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
