import { createContext, useContext, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const register = async (name, email, password) => {
    const res = await axiosClient.get('/users');
    if (res.data.some((u) => u.email === email)) {
      return { success: false, message: 'Cet email est déjà utilisé.' };
    }
    const created = await axiosClient.post('/users', { name, email, password });
    setUser(created.data);
    localStorage.setItem('user', JSON.stringify(created.data));
    return { success: true };
  };

  const login = async (email, password) => {
    const res = await axiosClient.get('/users');
    const found = res.data.find((u) => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('user', JSON.stringify(found));
      return { success: true };
    }
    return { success: false, message: 'Email ou mot de passe incorrect.' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
