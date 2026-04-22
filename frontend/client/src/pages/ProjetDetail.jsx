import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, LayoutGrid, Clock, Zap, CheckCircle } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ProjetHeader from '../components/ProjetHeader';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import toastService from '../services/toastService';

export default function ProjetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useTranslation();
  const { darkMode } = useTheme();

  const [projet, setProjet] = useState(null);
  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editProjet, setEditProjet] = useState(false);
  const [filtreStatut, setFiltreStatut] = useState('');
  const [tacheToDelete, setTacheToDelete] = useState(null);
  const [formTache, setFormTache] = useState({
    titre: '', description: '', assigne_a: '', echeance: ''
  });
  const [formProjet, setFormProjet] = useState({
    titre: '', description: ''
  });

  // Vérifier si l'utilisateur peut modifier le projet
  const canEditProject = projet?.createur_id === user?.id || user?.role === 'admin';

  const fetchProjet = useCallback(async () => {
    try {
      const { data } = await api.get(`/projets/${id}`);
      setProjet(data);
      setFormProjet({ titre: data.titre, description: data.description || '' });
    } catch (_err) {
      toastService.error(t('projet.not_found'));
      navigate('/projets');
    }
  }, [id, navigate, t]);

  const fetchTaches = useCallback(async () => {
    try {
      const { data } = await api.get(`/projets/${id}/taches`);
      setTaches(data);
    } catch (_err) {
      toastService.error(t('projet.tasks_error'));
    } finally {
      setLoading(false);
    }
  }, [id, t]);

  useEffect(() => {
    const loadData = async () => {
      await fetchProjet();
      await fetchTaches();
    };
    loadData();
  }, [fetchProjet, fetchTaches]);

  const handleModifierProjet = async (e) => {
    e.preventDefault();
    if (!canEditProject) {
      toastService.error('Vous n\'avez pas les droits pour modifier ce projet');
      return;
    }
    try {
      await toastService.action(
        api.put(`/projets/${id}`, formProjet),
        'PROJET_UPDATE'
      );
      setProjet({ ...projet, ...formProjet });
      setEditProjet(false);
    } catch (err) {
      toastService.errorWithDetails(t('projet.update_error'), err);
    }
  };

  const handleCreerTache = async (e) => {
    e.preventDefault();
    try {
      await toastService.action(
        api.post(`/projets/${id}/taches`, {
          titre: formTache.titre,
          description: formTache.description,
          assigne_a: formTache.assigne_a || null,
          echeance: formTache.echeance || null,
        }),
        'TACHE_CREATE'
      );
      await fetchTaches();
      setShowModal(false);
      setFormTache({ titre: '', description: '', assigne_a: '', echeance: '' });
    } catch (err) {
      toastService.errorWithDetails(t('projet.task_error'), err);
    }
  };

  const handleChangerStatut = async (tacheId, statut) => {
    try {
      await toastService.action(
        api.patch(`/projets/${id}/taches/${tacheId}/statut`, { statut }),
        'TACHE_STATUT'
      );
      await fetchTaches();
    } catch (err) {
      toastService.errorWithDetails(t('projet.status_error'), err);
    }
  };

  const openDeleteModal = (tache) => {
    setTacheToDelete(tache);
    setShowDeleteModal(true);
  };

  const handleSupprimerTache = async () => {
    if (!tacheToDelete) return;
    try {
      await toastService.action(
        api.delete(`/projets/${id}/taches/${tacheToDelete.id}`),
        'TACHE_DELETE'
      );
      await fetchTaches();
      setShowDeleteModal(false);
      setTacheToDelete(null);
    } catch (err) {
      toastService.errorWithDetails(t('projet.delete_error'), err);
    }
  };

  const handleBackdropClick = (e, onClose) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const stats = {
    total: taches.length,
    a_faire: taches.filter(t => t.statut === 'a_faire').length,
    en_cours: taches.filter(t => t.statut === 'en_cours').length,
    termine: taches.filter(t => t.statut === 'termine').length,
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
        : 'bg-gradient-to-br from-gray-50 to-gray-100'
    } py-4 sm:py-6 md:py-8 px-3 sm:px-4 md:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Bouton retour responsive */}
        <button
          onClick={() => navigate('/projets')}
          className={`group mb-4 sm:mb-6 inline-flex items-center gap-1 sm:gap-2 transition-all duration-200 font-medium text-sm sm:text-base ${
            darkMode 
              ? 'text-gray-400 hover:text-blue-400' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:-translate-x-1 transition-transform" />
          {t('projet.back')}
        </button>

        {/* Header Projet - canEdit utilise le nouveau calcul */}
        <ProjetHeader
          projet={projet}
          isEditing={editProjet}
          formProjet={formProjet}
          setFormProjet={setFormProjet}
          onSave={handleModifierProjet}
          onCancel={() => setEditProjet(false)}
          onEdit={() => setEditProjet(true)}
          canEdit={canEditProject}
        />

        {/* Statistiques - Grille responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
          <StatCard
            label={t('projet.total_tasks')}
            value={stats.total}
            color={darkMode ? 'text-gray-100' : 'text-gray-800'}
            icon={LayoutGrid}
            iconColor="text-white"
            iconBgColor="bg-gradient-to-r from-gray-400 to-gray-500"
          />
          <StatCard
            label={t('projet.todo')}
            value={stats.a_faire}
            color={darkMode ? 'text-gray-100' : 'text-gray-800'}
            icon={Clock}
            iconColor="text-white"
            iconBgColor="bg-gradient-to-r from-gray-400 to-gray-500"
          />
          <StatCard
            label={t('projet.in_progress')}
            value={stats.en_cours}
            color="text-blue-600 dark:text-blue-400"
            icon={Zap}
            iconColor="text-white"
            iconBgColor="bg-gradient-to-r from-blue-500 to-blue-600"
          />
          <StatCard
            label={t('projet.completed')}
            value={stats.termine}
            color="text-green-600 dark:text-green-400"
            icon={CheckCircle}
            iconColor="text-white"
            iconBgColor="bg-gradient-to-r from-green-500 to-emerald-600"
          />
        </div>

        {/* TaskList */}
        <TaskList
          taches={taches}
          filtreStatut={filtreStatut}
          setFiltreStatut={setFiltreStatut}
          onOpenModal={() => setShowModal(true)}
          onStatutChange={handleChangerStatut}
          onDeleteTask={openDeleteModal}
        />

        {/* Modal Créer Tâche */}
        <TaskModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={handleCreerTache}
          formData={formTache}
          setFormData={setFormTache}
        />

        {/* Modal de confirmation de suppression */}
        {showDeleteModal && tacheToDelete && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
            onClick={(e) => handleBackdropClick(e, () => setShowDeleteModal(false))}
          >
            <div className={`rounded-2xl shadow-2xl w-full max-w-md mx-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className={`px-4 sm:px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center gap-3`}>
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  Confirmer la suppression
                </h2>
              </div>
              <div className="p-4 sm:p-6">
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm sm:text-base`}>
                  Êtes-vous sûr de vouloir supprimer la tâche :
                </p>
                <p className={`font-semibold mt-2 p-3 rounded-lg text-sm sm:text-base ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'}`}>
                  "{tacheToDelete.titre}"
                </p>
                <p className={`text-xs sm:text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Cette action est irréversible.
                </p>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className={`flex-1 px-3 sm:px-4 py-2 border rounded-lg transition-colors text-sm sm:text-base ${
                      darkMode 
                        ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSupprimerTache}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 font-medium flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}