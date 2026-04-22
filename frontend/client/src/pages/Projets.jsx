import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Plus, 
  Search, 
  Trash2, 
  Eye, 
  X, 
  Save,
  FolderKanban,
  User,
  Calendar,
  FileText,
  XCircle
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';
import { usePermissions } from '../hooks/usePermissions';
import LoadingSpinner from '../components/LoadingSpinner';
import toastService from '../services/toastService';

export default function Projets() {
  const { t } = useTranslation();
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const { isAdmin } = usePermissions();
  const navigate = useNavigate();

  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projetToDelete, setProjetToDelete] = useState(null);
  const [form, setForm] = useState({ titre: '', description: '' });
  const [search, setSearch] = useState('');

  const fetchProjets = async () => {
    try {
      const { data } = await api.get('/projets');
      
      // Si l'utilisateur est membre, filtrer les projets où il participe
      if (!isAdmin) {
        try {
          // Récupérer toutes les tâches pour connaître les projets où l'utilisateur est assigné
          const tachesRes = await api.get('/taches');
          const toutesTaches = tachesRes.data;
          
          // Récupérer les IDs des projets où l'utilisateur a des tâches
          const projetIds = new Set();
          
          // Ajouter les projets créés par l'utilisateur
          data.forEach(projet => {
            if (projet.createur_id === user?.id) {
              projetIds.add(projet.id);
            }
          });
          
          // Ajouter les projets où l'utilisateur a des tâches assignées
          toutesTaches.forEach(tache => {
            if (tache.assigne_a == user?.id) {
              // Récupérer l'ID du projet depuis la tâche
              if (tache.projet_id) {
                projetIds.add(tache.projet_id);
              }
            }
          });
          
          // Filtrer les projets
          const projetsFiltres = data.filter(projet => projetIds.has(projet.id));
          setProjets(projetsFiltres);
        } catch (error) {
          console.error('Erreur lors du filtrage des projets:', error);
          // En cas d'erreur, afficher au moins les projets créés par l'utilisateur
          const mesProjets = data.filter(p => p.createur_id === user?.id);
          setProjets(mesProjets);
        }
      } else {
        // Admin voit tous les projets
        setProjets(data);
      }
    } catch (err) {
      console.error('Erreur chargement projets:', err);
      toastService.error(t('projets.load_error'));
      setProjets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjets();
  }, []);

  const handleCreer = async (e) => {
    e.preventDefault();
    try {
      await toastService.action(
        api.post('/projets', form),
        'PROJET_CREATE'
      );
      await fetchProjets();
      setShowModal(false);
      setForm({ titre: '', description: '' });
    } catch (err) {
      toastService.errorWithDetails(t('projets.create_error'), err);
    }
  };

  const openDeleteModal = (projet) => {
    setProjetToDelete(projet);
    setShowDeleteModal(true);
  };

  const handleSupprimer = async () => {
    if (!projetToDelete) return;
    try {
      await toastService.action(
        api.delete(`/projets/${projetToDelete.id}`),
        'PROJET_DELETE'
      );
      await fetchProjets();
      setShowDeleteModal(false);
      setProjetToDelete(null);
    } catch (err) {
      toastService.errorWithDetails(t('projets.delete_error'), err);
    }
  };

  const handleBackdropClick = (e, onClose) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const projetsFiltres = projets.filter(p =>
    p.titre.toLowerCase().includes(search.toLowerCase()) ||
    p.description?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
        : 'bg-gradient-to-br from-gray-50 to-gray-100'
    } py-4 sm:py-6 md:py-8 px-3 sm:px-4 md:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className={`text-2xl sm:text-3xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              {t('projets.title')}
            </h1>
            <p className={`text-xs sm:text-sm mt-1 ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {!isAdmin ? 'Projets auxquels vous participez' : t('projets.subtitle')}
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2 font-medium text-sm sm:text-base"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">{t('projets.new_project')}</span>
            <span className="sm:hidden">Nouveau</span>
          </button>
        </div>

        {/* Barre de recherche */}
        <div className="mb-8">
          <div className="relative">
            <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
              darkMode ? 'text-gray-400' : 'text-gray-400'
            }`} />
            <input
              type="text"
              placeholder={t('projets.search_placeholder')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode 
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'
              }`}
            />
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className={`rounded-xl p-4 transition-all ${
            darkMode ? 'bg-gray-800/50' : 'bg-white'
          } shadow-md`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {t('projets.total_projects')}
                </p>
                <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {projets.length}
                </p>
              </div>
              <FolderKanban className={`w-10 h-10 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
            </div>
          </div>
          <div className={`rounded-xl p-4 transition-all ${
            darkMode ? 'bg-gray-800/50' : 'bg-white'
          } shadow-md`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {t('projets.filtered')}
                </p>
                <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {projetsFiltres.length}
                </p>
              </div>
              <Search className={`w-10 h-10 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
            </div>
          </div>
          <div className={`rounded-xl p-4 transition-all ${
            darkMode ? 'bg-gray-800/50' : 'bg-white'
          } shadow-md`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {t('projets.your_role')}
                </p>
                <p className={`text-lg font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {isAdmin ? 'Administrateur' : 'Membre'}
                </p>
              </div>
              <User className={`w-10 h-10 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`} />
            </div>
          </div>
        </div>

        {/* Liste des projets */}
        {projetsFiltres.length === 0 ? (
          <div className={`text-center py-16 rounded-2xl ${
            darkMode ? 'bg-gray-800/50' : 'bg-white'
          } shadow-md`}>
            <FolderKanban className={`w-20 h-20 mx-auto mb-4 ${
              darkMode ? 'text-gray-600' : 'text-gray-300'
            }`} />
            <p className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {search ? t('projets.no_results') : 'Aucun projet trouvé'}
            </p>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              {search ? t('projets.try_different_search') : 'Vous ne participez à aucun projet pour le moment'}
            </p>
            {!search && (
              <button
                onClick={() => setShowModal(true)}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all"
              >
                <Plus className="w-5 h-5" />
                Créer un projet
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projetsFiltres.map(projet => (
              <div
                key={projet.id}
                className={`group rounded-2xl transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1 ${
                  darkMode 
                    ? 'bg-gray-800/50 border border-gray-700 hover:border-blue-500/50' 
                    : 'bg-white border border-gray-200 hover:border-blue-200'
                } shadow-md overflow-hidden`}
              >
                <div className={`h-2 bg-gradient-to-r ${
                  projet.id % 2 === 0 
                    ? 'from-blue-500 to-indigo-600' 
                    : 'from-purple-500 to-pink-600'
                }`} />
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className={`text-xl font-bold truncate flex-1 ${
                      darkMode ? 'text-white' : 'text-gray-800'
                    }`}>
                      {projet.titre}
                    </h2>
                    <span className={`text-xs px-2 py-1 rounded-full ml-2 shrink-0 ${
                      darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                    }`}>
                      #{projet.id}
                    </span>
                  </div>
                  
                  <p className={`text-sm mb-4 line-clamp-2 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {projet.description || t('projets.no_description')}
                  </p>
                  
                  <div className={`flex items-center justify-between text-xs mb-4 pt-2 border-t ${
                    darkMode ? 'border-gray-700 text-gray-500' : 'border-gray-100 text-gray-400'
                  }`}>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {projet.createur}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(projet.date_creation).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/projets/${projet.id}`)}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      {t('projets.view_details')}
                    </button>
                    {(isAdmin || projet.createur_id === user?.id) && (
                      <button
                        onClick={() => openDeleteModal(projet)}
                        className="px-4 py-2.5 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all flex items-center gap-1"
                        title={t('common.delete')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals (inchangées) */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={(e) => handleBackdropClick(e, () => setShowModal(false))}
        >
          <div className={`rounded-2xl shadow-2xl w-full max-w-md transform transition-all ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-white text-xl font-bold flex items-center gap-2">
                  <FolderKanban className="w-6 h-6" />
                  {t('projets.new_project')}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <form onSubmit={handleCreer} className="p-6 space-y-5">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('projets.project_title')} *
                </label>
                <div className="relative">
                  <FileText className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                    darkMode ? 'text-gray-500' : 'text-gray-400'
                  }`} />
                  <input
                    type="text"
                    value={form.titre}
                    onChange={e => setForm({ ...form, titre: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                        : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                    }`}
                    placeholder={t('projets.title_placeholder')}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-semibold mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('projets.description')}
                </label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                      : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                  }`}
                  rows={4}
                  placeholder={t('projets.description_placeholder')}
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                    darkMode 
                      ? 'border-2 border-gray-600 text-gray-300 hover:bg-gray-700' 
                      : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <X className="w-5 h-5" />
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  {t('projets.create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de confirmation suppression */}
      {showDeleteModal && projetToDelete && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={(e) => handleBackdropClick(e, () => setShowDeleteModal(false))}
        >
          <div className={`rounded-2xl shadow-2xl w-full max-w-md ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center gap-3`}>
              <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Confirmer la suppression
              </h2>
            </div>
            <div className="p-6">
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Êtes-vous sûr de vouloir supprimer le projet :
              </p>
              <p className={`font-semibold mt-2 p-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'}`}>
                "{projetToDelete.titre}"
              </p>
              <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Cette action est irréversible.
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className={`flex-1 px-4 py-2 border rounded-lg transition-colors ${
                    darkMode 
                      ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Annuler
                </button>
                <button
                  onClick={handleSupprimer}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 font-medium flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}