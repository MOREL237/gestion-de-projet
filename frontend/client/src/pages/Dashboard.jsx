import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';
import { FolderKanban, CheckSquare, Clock, Zap, CheckCircle, ArrowRight, Users, TrendingUp } from 'lucide-react';
import api from '../services/api';

export default function Dashboard() {
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProjets: 0,
    totalTaches: 0,
    tachesTerminees: 0,
    tachesEnCours: 0,
    tachesAFaire: 0,
  });
  const [projetsRecents, setProjetsRecents] = useState([]);
  const [tachesRecentes, setTachesRecentes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // GET {{base_url}}/projets
      const projetsRes = await api.get('/projets');
      const projets = projetsRes.data;
      
      // Pour chaque projet, récupérer ses tâches
      let toutesTaches = [];
      for (const projet of projets) {
        try {
          // GET {{base_url}}/projets/{projet_id}/taches
          const tachesRes = await api.get(`/projets/${projet.id}/taches`);
          const tachesAvecProjet = tachesRes.data.map(tache => ({
            ...tache,
            projet_nom: projet.titre,
            projet_id: projet.id
          }));
          toutesTaches = [...toutesTaches, ...tachesAvecProjet];
        } catch (error) {
          console.error(`Erreur chargement tâches projet ${projet.id}:`, error);
        }
      }
      
      // Statistiques
      setStats({
        totalProjets: projets.length,
        totalTaches: toutesTaches.length,
        tachesTerminees: toutesTaches.filter(t => t.statut === 'termine').length,
        tachesEnCours: toutesTaches.filter(t => t.statut === 'en_cours').length,
        tachesAFaire: toutesTaches.filter(t => t.statut === 'a_faire').length,
      });
      
      // 3 projets les plus récents
      setProjetsRecents(projets.slice(0, 3));
      
      // 5 tâches les plus récentes
      setTachesRecentes(toutesTaches.slice(0, 5));
      
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const getStatutColor = (statut) => {
    switch (statut) {
      case 'termine': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'en_cours': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatutLabel = (statut) => {
    switch (statut) {
      case 'termine': return 'Terminé';
      case 'en_cours': return 'En cours';
      default: return 'À faire';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500 text-lg">Chargement...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Tableau de bord
        </h1>
        <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Bonjour {user?.nom || 'Utilisateur'}, voici un résumé de votre activité
        </p>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Projets</p>
              <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalProjets}</p>
            </div>
            <FolderKanban className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
          </div>
          <Link to="/projets" className="text-blue-600 text-sm mt-2 inline-block">Voir tous →</Link>
        </div>

        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Tâches</p>
              <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalTaches}</p>
            </div>
            <CheckSquare className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`} />
          </div>
        </div>

        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>À faire</p>
              <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.tachesAFaire}</p>
            </div>
            <Clock className={`w-8 h-8 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
          </div>
        </div>

        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>En cours</p>
              <p className={`text-2xl font-bold mt-1 text-blue-600 dark:text-blue-400`}>{stats.tachesEnCours}</p>
            </div>
            <Zap className={`w-8 h-8 text-blue-500 dark:text-blue-400`} />
          </div>
        </div>

        <div className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Terminé</p>
              <p className={`text-2xl font-bold mt-1 text-green-600 dark:text-green-400`}>{stats.tachesTerminees}</p>
            </div>
            <CheckCircle className={`w-8 h-8 text-green-500 dark:text-green-400`} />
          </div>
        </div>
      </div>

      {/* Projets récents */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Projets récents</h2>
          <Link to="/projets" className="text-blue-600 text-sm">Voir tous</Link>
        </div>
        
        {projetsRecents.length === 0 ? (
          <div className={`text-center py-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Aucun projet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projetsRecents.map(projet => (
              <Link
                key={projet.id}
                to={`/projets/${projet.id}`}
                className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} hover:shadow-md transition-all`}
              >
                <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{projet.titre}</h3>
                <p className={`text-sm mt-1 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {projet.description || 'Aucune description'}
                </p>
                <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  Créé le {new Date(projet.date_creation).toLocaleDateString('fr-FR')}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Tâches récentes */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Tâches récentes</h2>
          <Link to="/taches" className="text-blue-600 text-sm">Voir toutes</Link>
        </div>
        
        {tachesRecentes.length === 0 ? (
          <div className={`text-center py-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Aucune tâche</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tachesRecentes.map(tache => (
              <Link
                key={tache.id}
                to={`/projets/${tache.projet_id}`}
                className={`block p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} hover:shadow-md transition-all`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{tache.titre}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getStatutColor(tache.statut)}`}>
                        {getStatutLabel(tache.statut)}
                      </span>
                    </div>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {tache.description || 'Pas de description'}
                    </p>
                    <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      Projet: {tache.projet_nom}
                    </p>
                  </div>
                  <ArrowRight className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Progression */}
      <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Progression globale</h2>
          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {stats.totalTaches > 0 ? Math.round((stats.tachesTerminees / stats.totalTaches) * 100) : 0}%
          </span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
            style={{ width: `${stats.totalTaches > 0 ? (stats.tachesTerminees / stats.totalTaches) * 100 : 0}%` }}
          ></div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalProjets}</p>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Projets</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.totalTaches}</p>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Tâches</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.tachesTerminees}</p>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Complétées</p>
          </div>
        </div>
      </div>
    </div>
  );
}