import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import axios from 'axios';
import type { User } from '@/types';

type LoginCredentials = {
  email: string,
  password: string,
  remember?: boolean
}

// type RegisterCredebtials = {
//   fistName: string,
//   lastName: string,
//   phone: string,
//   email: string,
//   image?: any,
//   password: string,
//   comfermation_password: string
// }
const AuthContext = createContext();

export const AuthProvider = ({ children }: {children: React.ReactNode}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get('/api/user');
        setUser(res.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();

    const handleLogout = () => setUser(null);
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const login = async (credentials: {credentials: LoginCredentials}) => {
    try {
      // 1. Get CSRF Cookie - use full URL since it's not in /api
      await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
        withCredentials: true
      });
      
      // 2. Login
      const res = await api.post('/api/login', credentials);
      console.log(res.data.data);
      setUser(res.data.data)
      
      // 3. Fetch User
      const userRes = await api.get('/api/user');
      // setUser(userRes.data);
      // 4. Set user to localstorege

      return { success: true };
    } catch (error) {
    // console.error('Login error details:', error.response?.data);
    // console.error('Status:', error.response?.status);
    // console.error('Full error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (formData: FormData) => {
    try{
      await axios.get('http://localhost:8000/sanctum/csrf-cookie', {withCredentials: true})

      const res = await api.post('/api/register', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
      setUser(res.data)

      return {success: true}
    }catch(error){
      console.log(error)
      return {
        success: false,
        message: error.response?.data?.message
      }
    }
  }

  const logout = async () => {
    try {
      await api.post('/api/logout');
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);