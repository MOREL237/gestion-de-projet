import { Search } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function TachesFilters({ search, onSearchChange, filtreStatut, onFiltreChange }) {
  const { darkMode } = useTheme();

  const filters = [
    { value: '', label: 'Tous', color: 'blue' },
    { value: 'a_faire', label: 'À faire', color: 'gray' },
    { value: 'en_cours', label: 'En cours', color: 'blue' },
    { value: 'termine', label: 'Terminé', color: 'green' },
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
        <input
          type="text"
          placeholder="Rechercher une tâche..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
          }`}
        />
      </div>
      <div className="flex gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFiltreChange(filter.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filtreStatut === filter.value
                ? `bg-${filter.color}-600 text-white`
                : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}