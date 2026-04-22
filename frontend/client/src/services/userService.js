import api from './api';

export const userService = {
  // Récupérer tous les utilisateurs
  getAll: async () => {
    try {
      const { data } = await api.get('/users');
      return data;
    } catch (error) {
      console.error('Erreur chargement utilisateurs:', error);
      return [];
    }
  },
  
  // Récupérer un utilisateur par ID
  getById: async (id) => {
    try {
      const { data } = await api.get(`/users/${id}`);
      return data;
    } catch (error) {
      console.error(`Erreur chargement utilisateur ${id}:`, error);
      return null;
    }
  },
  
  // Mettre à jour le rôle
  updateRole: async (id, role) => {
    const { data } = await api.put(`/users/${id}/role`, { role });
    return data;
  }
};