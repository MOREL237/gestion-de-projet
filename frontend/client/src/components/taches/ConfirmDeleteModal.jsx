import { AlertTriangle, Trash2 } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ConfirmDeleteModal({ isOpen, onClose, onConfirm, tache }) {
  const { darkMode } = useTheme();

  if (!isOpen || !tache) return null;

  // Fermer la modal si on clique sur le backdrop
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className={`rounded-xl w-full max-w-md shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center gap-3`}>
          <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Confirmer la suppression</h2>
        </div>
        <div className="p-6">
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Êtes-vous sûr de vouloir supprimer la tâche :</p>
          <p className={`font-semibold mt-2 p-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'}`}>
            "{tache.titre}"
          </p>
          <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Cette action est irréversible.</p>
          <div className="flex gap-3 mt-6">
            <button 
              onClick={onClose} 
              className={`flex-1 px-4 py-2 border rounded-lg transition-colors ${
                darkMode 
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Annuler
            </button>
            <button 
              onClick={onConfirm} 
              className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 font-medium flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" /> Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}