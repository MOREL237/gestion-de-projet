import { Plus } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function TachesHeader({ onNewTask }) {
  const { darkMode } = useTheme();

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Mes Tâches
      </h1>
      <button
        onClick={onNewTask}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Nouvelle Tâche
      </button>
    </div>
  );
}