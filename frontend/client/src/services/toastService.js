import toast from 'react-hot-toast';

// Types de toasts prédéfinis
const toastTypes = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
  LOADING: 'loading',
};

// Messages prédéfinis par type d'action
const actionMessages = {
  // Projets
  PROJET_CREATE: { success: 'Projet créé avec succès !', error: 'Erreur lors de la création du projet' },
  PROJET_UPDATE: { success: 'Projet mis à jour avec succès !', error: 'Erreur lors de la mise à jour du projet' },
  PROJET_DELETE: { success: 'Projet supprimé avec succès !', error: 'Erreur lors de la suppression du projet' },
  
  // Tâches
  TACHE_CREATE: { success: 'Tâche créée avec succès !', error: 'Erreur lors de la création de la tâche' },
  TACHE_UPDATE: { success: 'Tâche mise à jour avec succès !', error: 'Erreur lors de la mise à jour de la tâche' },
  TACHE_DELETE: { success: 'Tâche supprimée avec succès !', error: 'Erreur lors de la suppression de la tâche' },
  TACHE_STATUT: { success: 'Statut de la tâche mis à jour !', error: 'Erreur lors du changement de statut' },
  
  // Auth
  LOGIN: { success: 'Connexion réussie !', error: 'Email ou mot de passe incorrect' },
  REGISTER: { success: 'Inscription réussie !', error: "Erreur lors de l'inscription" },
  LOGOUT: { success: 'Déconnexion réussie !', error: 'Erreur lors de la déconnexion' },
  PROFILE_UPDATE: { success: 'Profil mis à jour avec succès !', error: 'Erreur lors de la mise à jour du profil' },
  
  // Utilisateurs
  USER_CREATE: { success: 'Membre ajouté avec succès !', error: "Erreur lors de l'ajout du membre" },
  USER_UPDATE: { success: 'Rôle mis à jour avec succès !', error: 'Erreur lors de la mise à jour du rôle' },
  USER_DELETE: { success: 'Membre retiré avec succès !', error: 'Erreur lors de la suppression du membre' },
  
  // Général
  FETCH_DATA: { success: 'Données chargées !', error: 'Erreur lors du chargement des données' },
};

// Style personnalisé selon le thème
const getToastStyle = (darkMode = false) => ({
  style: {
    background: darkMode ? '#1f2937' : '#ffffff',
    color: darkMode ? '#f3f4f6' : '#1f2937',
    border: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '12px 16px',
    fontSize: '14px',
    fontWeight: '500',
  },
  success: {
    icon: '✅',
    style: {
      background: darkMode ? '#064e3b' : '#ecfdf5',
      color: darkMode ? '#a7f3d0' : '#065f46',
      border: darkMode ? '1px solid #047857' : '1px solid #a7f3d0',
    },
  },
  error: {
    icon: '❌',
    style: {
      background: darkMode ? '#7f1d1d' : '#fef2f2',
      color: darkMode ? '#fca5a5' : '#991b1b',
      border: darkMode ? '1px solid #b91c1c' : '1px solid #fecaca',
    },
  },
  loading: {
    icon: '⏳',
    style: {
      background: darkMode ? '#1e3a8a' : '#eff6ff',
      color: darkMode ? '#93c5fd' : '#1e40af',
      border: darkMode ? '1px solid #2563eb' : '1px solid #bfdbfe',
    },
  },
});

// Service principal
class ToastService {
  constructor() {
    this.darkMode = false;
  }

  setDarkMode(isDark) {
    this.darkMode = isDark;
  }

  // Toast de succès
  success(message, options = {}) {
    const style = getToastStyle(this.darkMode).success.style;
    return toast.success(message, {
      duration: 3000,
      position: 'top-right',
      icon: '✅',
      style,
      ...options,
    });
  }

  // Toast d'erreur
  error(message, options = {}) {
    const style = getToastStyle(this.darkMode).error.style;
    return toast.error(message, {
      duration: 4000,
      position: 'top-right',
      icon: '❌',
      style,
      ...options,
    });
  }

  // Toast d'information
  info(message, options = {}) {
    return toast(message, {
      duration: 3000,
      position: 'top-right',
      icon: 'ℹ️',
      style: {
        background: this.darkMode ? '#374151' : '#f3f4f6',
        color: this.darkMode ? '#e5e7eb' : '#374151',
      },
      ...options,
    });
  }

  // Toast d'avertissement
  warning(message, options = {}) {
    return toast(message, {
      duration: 4000,
      position: 'top-right',
      icon: '⚠️',
      style: {
        background: this.darkMode ? '#78350f' : '#fffbeb',
        color: this.darkMode ? '#fcd34d' : '#92400e',
        border: this.darkMode ? '1px solid #b45309' : '1px solid #fde68a',
      },
      ...options,
    });
  }

  // Toast de chargement (promesse)
  promise(promise, messages, options = {}) {
    const style = getToastStyle(this.darkMode);
    return toast.promise(promise, messages, {
      duration: 3000,
      position: 'top-right',
      style: style.style,
      ...options,
    });
  }

  // Toast pour les actions CRUD avec message automatique
  async action(promise, actionType, customMessages = null) {
    const messages = customMessages || actionMessages[actionType] || {
      success: 'Opération réussie !',
      error: 'Une erreur est survenue',
    };

    return this.promise(promise, {
      loading: 'Chargement...',
      success: messages.success,
      error: messages.error,
    });
  }

  // Toast de succès avec animation personnalisée
  successWithDetails(message, details = null) {
    const content = details ? `${message}\n${details}` : message;
    return this.success(content);
  }

  // Toast d'erreur avec détails techniques
  errorWithDetails(message, error = null) {
    let content = message;
    if (error?.response?.data?.message) {
      content = `${message}: ${error.response.data.message}`;
    } else if (error?.message) {
      content = `${message}: ${error.message}`;
    }
    return this.error(content);
  }

  // Toast personnalisé
  custom(message, type = 'info', options = {}) {
    const icons = {
      success: '✅',
      error: '❌',
      info: 'ℹ️',
      warning: '⚠️',
    };
    
    return toast(message, {
      duration: 3000,
      position: 'top-right',
      icon: icons[type] || 'ℹ️',
      style: getToastStyle(this.darkMode)[type]?.style || getToastStyle(this.darkMode).style,
      ...options,
    });
  }
}

export const toastService = new ToastService();
export default toastService;