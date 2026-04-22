import { useTheme } from '../../hooks/useTheme';

export default function TachesStats({ stats }) {
  const { darkMode } = useTheme();

  const statCards = [
    { label: 'Total', value: stats.total, bgColor: darkMode ? 'bg-gray-800' : 'bg-white shadow', textColor: darkMode ? 'text-white' : 'text-gray-700' },
    { label: 'À faire', value: stats.a_faire, bgColor: darkMode ? 'bg-gray-700' : 'bg-gray-150 shadow', textColor: darkMode ? 'text-white' : 'text-gray-700' },
    { label: 'En cours', value: stats.en_cours, bgColor: 'bg-blue-100 dark:bg-blue-900/30', textColor: 'text-blue-600 dark:text-blue-400' },
    { label: 'Terminé', value: stats.termine, bgColor: 'bg-green-100 dark:bg-green-900/30', textColor: 'text-green-600 dark:text-green-400' },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {statCards.map((stat, index) => (
        <div key={index} className={`${stat.bgColor} rounded-xl p-4 text-center`}>
          <div className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</div>
          <div className="text-sm text-gray-500">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}