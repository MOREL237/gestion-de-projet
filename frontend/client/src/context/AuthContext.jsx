import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import api from '../services/api';
import toastService from '../services/toastService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Récupérer le profil utilisateur
  const fetchUser = useCallback(async () => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    setLoading(false);
    return;
  }
  
  try {
    const { data } = await api.get('/auth/profil');
    console.log('Profil récupéré:', data); // Debug
    setUser(data.user || data);
  } catch (error) {
    console.error('Erreur récupération profil:', error);
    localStorage.removeItem('token');
    setUser(null);
  } finally {
    setLoading(false);
  }
}, []);
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // Connexion
  const login = useCallback(async (email, password) => {
    try {
      const { data } = await toastService.action(
        api.post('/auth/connexion', { email, mot_de_passe: password }),
        'LOGIN'
      );
      localStorage.setItem('token', data.token);
      setUser(data.user);
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }, []);

  // Inscription
  const register = useCallback(async (userData) => {
    try {
      const { data } = await toastService.action(
        api.post('/auth/inscription', userData),
        'REGISTER'
      );
      localStorage.setItem('token', data.token);
      setUser(data.user);
      return data;
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  }, []);

  // Déconnexion
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setUser(null);
    toastService.success('Déconnexion réussie !');
  }, []);

  // Modifier le profil
  const updateUser = useCallback(async (updatedData) => {
    try {
      const { data } = await toastService.action(
        api.put('/auth/profil', updatedData),
        'PROFILE_UPDATE'
      );
      setUser(data.user || data);
      return data;
    } catch (error) {
      console.error('Update error:', error);
      throw error;
    }
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user,
      loading, 
      login, 
      register, 
      logout, 
      updateUser, 
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;