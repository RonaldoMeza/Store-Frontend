import { auth } from '@/lib/firebase';
import api from '@/lib/api';
import { isAxiosError } from 'axios';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithRedirect,
  signInWithPopup,
  getRedirectResult,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  User as FirebaseUser,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { useAuthStore, User } from './authStore';

const formatAuthError = (error: unknown) => {
  if (typeof error === 'object' && error && 'code' in error) {
    const code = String((error as { code?: string }).code);
    if (code === 'auth/unauthorized-domain') {
      return 'Dominio no autorizado en Firebase. Agrega tu dominio en Authorized domains.'
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Cerraste la ventana de Google antes de completar el inicio de sesión.'
    }
    if (code === 'auth/popup-blocked') {
      return 'El navegador bloqueó el popup de Google. Habilita popups para este sitio.'
    }
    if (code === 'auth/cancelled-popup-request') {
      return 'El inicio de sesión anterior fue cancelado.'
    }
    if (code === 'auth/operation-not-supported-in-this-environment') {
      return 'El entorno no permite redirect con Google.'
    }
    if (code === 'auth/network-request-failed') {
      return 'Error de red al contactar Firebase.'
    }
    if (code === 'auth/invalid-credential') {
      return 'Credenciales inválidas. Verifica tu correo y contraseña.'
    }
    if (code === 'auth/email-already-in-use') {
      return 'El correo electrónico ya está en uso.'
    }
    if (code === 'auth/weak-password') {
      return 'La contraseña es demasiado débil.'
    }
    if (code === 'auth/user-not-found') {
      return 'No existe una cuenta con este correo electrónico.'
    }
    if (code === 'auth/wrong-password') {
      return 'Contraseña incorrecta.'
    }
    return `Error de autenticación: ${code}`
  }
  return 'Error de autenticación.'
}

const formatBackendError = (error: unknown) => {
  if (isAxiosError(error)) {
    const data = error.response?.data;
    if (typeof data === 'string') {
      return data
    }
    if (data && typeof data === 'object' && 'message' in data) {
      const message = (data as { message?: string }).message
      if (typeof message === 'string') return message
    }
    if (typeof error.message === 'string') return error.message
    return 'Error al sincronizar con el backend.'
  }
  if (error instanceof Error) return error.message
  return 'Error al sincronizar con el backend.'
}

export const authService = {
  formatAuthError,
  formatBackendError,
  async login(email: string, password: string):Promise<User> {
    await setPersistence(auth, browserLocalPersistence);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return this.syncWithBackend(userCredential.user);
  },

  async register(name: string, email: string, password: string):Promise<User> {
    await setPersistence(auth, browserLocalPersistence);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    return this.syncWithBackend(userCredential.user);
  },

  async loginWithGoogle():Promise<void> {
    await setPersistence(auth, browserLocalPersistence);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      if (typeof error === 'object' && error && 'code' in error) {
        const code = String((error as { code?: string }).code);
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
          await signInWithRedirect(auth, provider);
          return;
        }
      }
      throw error;
    }
  },

  async checkRedirectResult(): Promise<User | null> {
    try {
      const result = await getRedirectResult(auth);
      if (result) {
        return this.syncWithBackend(result.user);
      }
      const currentUser = auth.currentUser;
      if (currentUser) {
        return this.syncWithBackend(currentUser);
      }
    } catch (error) {
      throw error;
    }
    return null;
  },

  async logout() {
    await signOut(auth);
    useAuthStore.getState().logout();
  },

  async syncWithBackend(firebaseUser: FirebaseUser):Promise<User> {
    // Force token refresh to ensure we have a valid token
    const token = await firebaseUser.getIdToken(true);
    
    // Call backend to get/create user profile
    const response = await api.post<User>('/api/auth/login', {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const user = response.data;
    useAuthStore.getState().login(user);
    return user;
  }
};
