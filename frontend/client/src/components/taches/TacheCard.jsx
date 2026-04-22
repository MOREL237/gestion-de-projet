import { Link } from 'react-router-dom';
import { Eye, Calendar, FolderKanban, Trash2, Clock, Zap, CheckCircle } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const statutConfig = {
  a_faire: { icon: Clock, label: 'À faire', color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' },
  en_cours: { icon: Zap, label: 'En cours', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  termine: { icon: CheckCircle, label: 'Terminé', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
};

export default function TacheCard({ tache, onStatutChange, onDelete }) {
  const { darkMode } = useTheme();
  const config = statutConfig[tache.statut] || statutConfig.a_faire;
  const StatutIcon = config.icon;

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-5 border ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex justify-between items-center hover:shadow-md transition-all`}>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1 flex-wrap">
          <h3 className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {tache.titre}
          </h3>
          <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${config.color}`}>
            <StatutIcon className="w-3 h-3" />
            {config.label}
          </span>
        </div>
        <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {tache.description || 'Pas de description'}
        </p>
        <div className="flex flex-wrap gap-4 mt-2 text-xs">
          <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            <FolderKanban className="w-3 h-3" />
            Projet: {tache.projet_nom}
          </span>
          {tache.echeance && (
            <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              <Calendar className="w-3 h-3" />
              Échéance: {new Date(tache.echeance).toLocaleDateString('fr-FR')}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 ml-4">
        <select
          value={tache.statut}
          onChange={(e) => onStatutChange(tache.id, tache.projet_id, e.target.value)}
          className={`border rounded-lg px-2 py-1 text-xs focus:outline-none ${
            darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
          }`}
        >
          <option value="a_faire">À faire</option>
          <option value="en_cours">En cours</option>
          <option value="termine">Terminé</option>
        </select>
        <Link
          to={`/projets/${tache.projet_id}`}
          className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-100 text-sm flex items-center gap-1 dark:bg-blue-900/30 dark:text-blue-400"
        >
          <Eye className="w-4 h-4" />
          Voir
        </Link>
        <button onClick={() => onDelete(tache)} className="text-red-400 hover:text-red-600 p-1">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}