export default function StatCard({ label, value, color, icon: Icon, iconColor, iconBgColor }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">{label}</p>
          <p className={`text-xl sm:text-2xl font-bold ${color}`}>{value}</p>
        </div>
        <div className={`w-8 h-8 sm:w-10 sm:h-10 ${iconBgColor} rounded-lg flex items-center justify-center`}>
          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}