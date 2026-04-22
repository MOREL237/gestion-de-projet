import { useTranslation } from 'react-i18next';
import { Plus, ListTodo, Filter } from 'lucide-react';
import TaskCard from './TaskCard';

export default function TaskList({ taches, filtreStatut, setFiltreStatut, onOpenModal, onStatutChange, onDeleteTask }) {
  const { t } = useTranslation();
  
  const tachesFiltrees = filtreStatut
    ? taches.filter(t => t.statut === filtreStatut)
    : taches;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transition-colors duration-300">
      {/* Header avec flex row sur desktop, flex column sur mobile */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <h2 className="text-white text-xl font-bold flex items-center gap-2">
            <ListTodo className="w-6 h-6" />
            {t('projet.tasks_list')}
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative w-full sm:w-auto">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={filtreStatut}
                onChange={e => setFiltreStatut(e.target.value)}
                className="bg-gray-700 text-white border-0 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer appearance-none w-full sm:w-auto"
              >
                <option value="">{t('projet.all_status')}</option>
                <option value="a_faire">{t('status.todo')}</option>
                <option value="en_cours">{t('status.in_progress')}</option>
                <option value="termine">{t('status.completed')}</option>
              </select>
            </div>
            <button
              onClick={onOpenModal}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              {t('projet.new_task')}
            </button>
          </div>
        </div>
      </div>

      {/* Liste des tâches - cartes pleine largeur */}
      <div className="p-4 sm:p-6">
        {tachesFiltrees.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full mb-4">
              <ListTodo className="w-10 h-10 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">{t('projet.no_tasks')}</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">{t('projet.create_first_task')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tachesFiltrees.map(tache => (
              <TaskCard
                key={tache.id}
                tache={tache}
                onStatutChange={onStatutChange}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}