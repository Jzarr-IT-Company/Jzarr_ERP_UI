// import { superAdminCredentials, superAdminUser } from '../constants'
import type { AuthSession, LoginCredentials } from '../types';
import axios from 'axios';
function delay(ms = 260) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    try {
      const response = await axios.post('http://localhost:9001/api/v1/auth/login', credentials);
      const data = await response.data;
      const token = data.data?.token;
      console.log("data",data)
      const bearerToken = `${token}`;

      return {
        user: data.data?.user,
        token: bearerToken,
        loggedInAt: new Date().toISOString(),
      };
    } catch (error: any) {
      // Proper error throw for frontend
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },
};
