import { useTranslation } from 'react-i18next';
import { Edit2, User, Calendar, X, Save } from 'lucide-react';

export default function ProjetHeader({ projet, isEditing, formProjet, setFormProjet, onSave, onCancel, onEdit, canEdit }) {
  const { t } = useTranslation();

  // Fermer la modale sur clic backdrop
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  if (isEditing) {
    return (
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
        onClick={handleBackdropClick}
      >
        <div className="bg-white dark:bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 sm:px-6 py-4 rounded-t-2xl">
            <div className="flex justify-between items-center">
              <h2 className="text-white text-lg sm:text-xl font-bold flex items-center gap-2">
                <Edit2 className="w-5 h-5 sm:w-6 sm:h-6" />
                {t('projet.edit')}
              </h2>
              <button
                onClick={onCancel}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
          <form onSubmit={onSave} className="p-4 sm:p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('task.title')}
              </label>
              <input
                type="text"
                value={formProjet.titre}
                onChange={e => setFormProjet({ ...formProjet, titre: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-gray-900"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t('task.description')}
              </label>
              <textarea
                value={formProjet.description}
                onChange={e => setFormProjet({ ...formProjet, description: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-gray-900"
                rows={3}
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold transition-all flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                {t('common.save')}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl mb-6 sm:mb-8 overflow-hidden transition-colors duration-300">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 break-words">
              {projet?.titre}
            </h1>
            <p className="text-blue-100 text-sm sm:text-base break-words">
              {projet?.description || t('projet.no_description')}
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 sm:mt-4 text-blue-100 text-xs sm:text-sm">
              <span className="flex items-center gap-1">
                <User className="w-3 h-3 sm:w-4 sm:h-4" />
                {t('projet.created_by')} {projet?.createur}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                {new Date(projet?.date_creation).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
          {canEdit && (
            <button
              onClick={onEdit}
              className="bg-white/20 backdrop-blur-sm text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl hover:bg-white/30 transition-all flex items-center gap-2 text-sm sm:text-base"
            >
              <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
              {t('projet.edit')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}