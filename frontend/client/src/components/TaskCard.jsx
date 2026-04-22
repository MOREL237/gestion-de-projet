import { useTranslation } from 'react-i18next';
import { Trash2, CheckCircle, Clock, Zap, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const statutConfig = {
  a_faire: {
    icon: Clock,
    label: 'À faire',
    bg: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
  },
  en_cours: {
    icon: Zap,
    label: 'En cours',
    bg: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  },
  termine: {
    icon: CheckCircle,
    label: 'Terminé',
    bg: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
};

export default function TaskCard({ tache, onStatutChange, onDelete, showProjectLink = false }) {
  const { t } = useTranslation();
  const config = statutConfig[tache.statut];
  const StatutIcon = config.icon;

  return (
    <div className="group rounded-xl transition-all duration-300 hover:shadow-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-4">
          {/* Partie gauche */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h3 className="font-semibold text-gray-800 dark:text-white text-base sm:text-lg truncate max-w-full">
                {tache.titre}
              </h3>
              <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${config.bg}`}>
                <StatutIcon className="w-3 h-3" />
                {config.label}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
              {tache.description || 'Pas de description'}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-gray-400">
              {showProjectLink && tache.projet_nom && (
                <span className="flex items-center gap-1">
                  📁 {tache.projet_nom}
                </span>
              )}
              {tache.assigne_a && (
                <span className="flex items-center gap-1">
                  👤 ID: {tache.assigne_a}
                </span>
              )}
              {tache.echeance && (
                <span className="flex items-center gap-1">
                  📅 {new Date(tache.echeance).toLocaleDateString('fr-FR')}
                </span>
              )}
            </div>
          </div>
          
          {/* Partie droite - actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
            <select
              value={tache.statut}
              onChange={e => onStatutChange(tache.id, e.target.value)}
              className="border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 dark:text-white"
            >
              <option value="a_faire">À faire</option>
              <option value="en_cours">En cours</option>
              <option value="termine">Terminé</option>
            </select>
            {showProjectLink && tache.projet_id && (
              <Link
                to={`/projets/${tache.projet_id}`}
                className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 text-xs flex items-center gap-1 dark:bg-blue-900/30 dark:text-blue-400"
              >
                <Eye className="w-3 h-3" />
                Voir
              </Link>
            )}
            <button
              onClick={() => onDelete(tache.id)}
              className="text-red-400 hover:text-red-600 transition-colors p-1.5"
              title="Supprimer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}