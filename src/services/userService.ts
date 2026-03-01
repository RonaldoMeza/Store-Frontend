import api from '@/lib/api';
import { User, useAuthStore } from '@/auth/authStore';

export const userService = {
  async getMe(): Promise<User> {
    const response = await api.get<User>('/api/me');
    const user = response.data;
    
    // Update local state just in case
    useAuthStore.getState().login(user);
    
    return user;
  },

  async updateProfile(name: string, photoUrl?: string): Promise<User> {
    // Note: The API docs currently specify GET /api/me and POST /api/auth/login.
    // If PUT /api/me exists for updates, we keep this.
    // If not, this might need to be adjusted based on backend implementation.
    // Assuming standard REST pattern for now.
    const response = await api.put<User>('/api/me', { name, photoUrl });
    const updatedUser = response.data;
    
    // Update local state
    useAuthStore.getState().login(updatedUser);
    
    return updatedUser;
  }
};
