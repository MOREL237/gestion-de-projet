import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';
import { Search, Eye, Calendar, Plus, X, Save, FolderKanban, Trash2, Clock, Zap, CheckCircle } from 'lucide-react';
import api from '../services/api';
import toastService from '../services/toastService';

export default function Taches() {
  const { t } = useTranslation();
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const [taches, setTaches] = useState([]);
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedProjetId, setSelectedProjetId] = useState('');
  const [formTache, setFormTache] = useState({
    titre: '', description: '', assigne_a: '', echeance: ''
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const projetsRes = await api.get('/projets');
      setProjets(projetsRes.data);
      await fetchAllTaches();
    } catch (error) {
      toastService.error(t('projets.load_error'));
    } finally {
      setLoading(false);
    }
  };

  const fetchAllTaches = async () => {
    try {
      const projetsRes = await api.get('/projets');
      const allTaches = [];
      for (const projet of projetsRes.data) {
        try {
          const { data } = await api.get(`/projets/${projet.id}/taches`);
          const tachesWithProjet = data.map(tache => ({
            ...tache,
            projet_nom: projet.titre,
            projet_id: projet.id
          }));
          allTaches.push(...tachesWithProjet);
        } catch (error) {}
      }
      setTaches(allTaches);
    } catch (error) {
      toastService.error(t('projet.tasks_error'));
    }
  };

  const handleCreerTache = async (e) => {
    e.preventDefault();
    if (!selectedProjetId) {
      toastService.error(t('projet.select_project'));
      return;
    }
    try {
      await toastService.action(
        api.post(`/projets/${selectedProjetId}/taches`, {
          titre: formTache.titre,
          description: formTache.description,
          assigne_a: formTache.assigne_a || null,
          echeance: formTache.echeance || null,
        }),
        'TACHE_CREATE'
      );
      await fetchAllTaches();
      setShowModal(false);
      setFormTache({ titre: '', description: '', assigne_a: '', echeance: '' });
      setSelectedProjetId('');
    } catch (err) {
      toastService.errorWithDetails(t('projet.task_error'), err);
    }
  };

  const handleChangerStatut = async (tacheId, projetId, statut) => {
    try {
      await toastService.action(
        api.patch(`/projets/${projetId}/taches/${tacheId}/statut`, { statut }),
        'TACHE_STATUT'
      );
      await fetchAllTaches();
    } catch (err) {
      toastService.errorWithDetails(t('projet.status_error'), err);
    }
  };

  const handleSupprimerTache = async (tacheId, projetId) => {
    if (!confirm(t('projet.delete_confirm'))) return;
    try {
      await toastService.action(
        api.delete(`/projets/${projetId}/taches/${tacheId}`),
        'TACHE_DELETE'
      );
      await fetchAllTaches();
    } catch (err) {
      toastService.errorWithDetails(t('projet.delete_error'), err);
    }
  };

  const getStatutColor = (statut) => {
    switch (statut) {
      case 'a_faire': return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
      case 'en_cours': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'termine': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatutLabel = (statut) => {
    switch (statut) {
      case 'a_faire': return t('status.todo');
      case 'en_cours': return t('status.in_progress');
      case 'termine': return t('status.completed');
      default: return statut;
    }
  };

  const getStatutIcon = (statut) => {
    switch (statut) {
      case 'a_faire': return <Clock className="w-3 h-3" />;
      case 'en_cours': return <Zap className="w-3 h-3" />;
      case 'termine': return <CheckCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  const tachesFiltrees = taches.filter(tache =>
    tache.titre?.toLowerCase().includes(search.toLowerCase()) ||
    tache.description?.toLowerCase().includes(search.toLowerCase()) ||
    tache.projet_nom?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: taches.length,
    a_faire: taches.filter(t => t.statut === 'a_faire').length,
    en_cours: taches.filter(t => t.statut === 'en_cours').length,
    termine: taches.filter(t => t.statut === 'termine').length,
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="text-gray-500">{t('common.loading')}</div></div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {t('projet.tasks_list')}
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {t('projet.new_task')}
        </button>
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder={t('projet.search_task')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
            }`}
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFiltreStatut('')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filtreStatut === '' 
                ? 'bg-blue-600 text-white' 
                : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('projet.all_status')}
          </button>
          <button
            onClick={() => setFiltreStatut('a_faire')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filtreStatut === 'a_faire' 
                ? 'bg-gray-600 text-white' 
                : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('status.todo')}
          </button>
          <button
            onClick={() => setFiltreStatut('en_cours')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filtreStatut === 'en_cours' 
                ? 'bg-blue-600 text-white' 
                : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('status.in_progress')}
          </button>
          <button
            onClick={() => setFiltreStatut('termine')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filtreStatut === 'termine' 
                ? 'bg-green-600 text-white' 
                : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('status.completed')}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-xl p-4 text-center`}>
          <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-700'}`}>{stats.total}</div>
          <div className="text-sm text-gray-500">{t('projet.total_tasks')}</div>
        </div>
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-xl p-4 text-center`}>
          <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-700'}`}>{stats.a_faire}</div>
          <div className="text-sm text-gray-500">{t('status.todo')}</div>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.en_cours}</div>
          <div className="text-sm text-gray-500">{t('status.in_progress')}</div>
        </div>
        <div className="bg-green-100 dark:bg-green-900/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.termine}</div>
          <div className="text-sm text-gray-500">{t('status.completed')}</div>
        </div>
      </div>

      {/* Liste des tâches */}
      {tachesFiltrees.length === 0 ? (
        <div className={`text-center py-12 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <FolderKanban className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t('projet.no_tasks')}</p>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{t('projet.create_first_task')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tachesFiltrees.map(tache => (
            <div
              key={tache.id}
              className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-5 border ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex justify-between items-center hover:shadow-md transition-all`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {tache.titre}
                  </h3>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${getStatutColor(tache.statut)}`}>
                    {getStatutIcon(tache.statut)}
                    {getStatutLabel(tache.statut)}
                  </span>
                </div>
                <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {tache.description || t('projet.no_description')}
                </p>
                <div className="flex flex-wrap gap-4 mt-2 text-xs">
                  <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    <FolderKanban className="w-3 h-3" />
                    {t('projet.project')}: {tache.projet_nom}
                  </span>
                  {tache.echeance && (
                    <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      <Calendar className="w-3 h-3" />
                      {t('task.due_date')}: {new Date(tache.echeance).toLocaleDateString('fr-FR')}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <select
                  value={tache.statut}
                  onChange={e => handleChangerStatut(tache.id, tache.projet_id, e.target.value)}
                  className={`border rounded-lg px-2 py-1 text-xs focus:outline-none ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="a_faire">{t('status.todo')}</option>
                  <option value="en_cours">{t('status.in_progress')}</option>
                  <option value="termine">{t('status.completed')}</option>
                </select>
                <Link
                  to={`/projets/${tache.projet_id}`}
                  className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-100 text-sm flex items-center gap-1 dark:bg-blue-900/30 dark:text-blue-400"
                >
                  <Eye className="w-4 h-4" />
                  {t('projet.view')}
                </Link>
                <button
                  onClick={() => handleSupprimerTache(tache.id, tache.projet_id)}
                  className="text-red-400 hover:text-red-600 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Créer Tâche */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
             onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className={`rounded-xl w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex justify-between items-center`}>
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{t('task.new')}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreerTache} className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t('projet.project')} *</label>
                <select
                  value={selectedProjetId}
                  onChange={(e) => setSelectedProjetId(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                  required
                >
                  <option value="">{t('projet.select_project')}</option>
                  {projets.map(projet => (
                    <option key={projet.id} value={projet.id}>{projet.titre}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t('task.title')} *</label>
                <input
                  type="text"
                  value={formTache.titre}
                  onChange={e => setFormTache({ ...formTache, titre: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                  required
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t('task.description')}</label>
                <textarea
                  value={formTache.description}
                  onChange={e => setFormTache({ ...formTache, description: e.target.value })}
                  rows={3}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t('task.due_date')}</label>
                <input
                  type="date"
                  value={formTache.echeance}
                  onChange={e => setFormTache({ ...formTache, echeance: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 border rounded-lg">{t('common.cancel')}</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{t('task.create')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}