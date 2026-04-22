import { useTheme } from '../hooks/useTheme';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Globe } from 'lucide-react';

export default function Settings() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Paramètres
          </h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Gérez vos préférences
          </p>
        </div>

        <div className={`rounded-2xl shadow-xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {/* Apparence */}
          <div className="p-6 border-b dark:border-gray-700">
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Apparence
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Thème sombre</p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Activer le mode sombre</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                  darkMode 
                    ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {darkMode ? 'Clair' : 'Sombre'}
              </button>
            </div>
          </div>

          {/* Langue */}
          <div className="p-6">
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Langue
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Langue de l'application</p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Changer la langue</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => changeLanguage('fr')}
                  className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                    i18n.language === 'fr'
                      ? 'bg-blue-600 text-white'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  Français
                </button>
                <button
                  onClick={() => changeLanguage('en')}
                  className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                    i18n.language === 'en'
                      ? 'bg-blue-600 text-white'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  English
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}