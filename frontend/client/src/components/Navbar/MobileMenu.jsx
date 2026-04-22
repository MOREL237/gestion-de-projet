import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, FolderKanban, CheckSquare, Users, User, Settings, HelpCircle, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePermissions } from '../../hooks/usePermissions';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const commonLinks = [
  { name: 'nav.dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'nav.projects', href: '/projets', icon: FolderKanban },
  { name: 'nav.tasks', href: '/taches', icon: CheckSquare },
];

const memberLinks = [
  { name: 'nav.team', href: '/team', icon: Users },
];

export default function MobileMenu({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const { isAdmin } = usePermissions();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    onClose();
  };

  if (!isOpen || !user) return null;

  // Construire la navigation
  let navigation = [...commonLinks];
  navigation.push(...memberLinks);
  
  if (isAdmin) {
    navigation.push({ name: 'Administration', href: '/admin', icon: Shield });
  }

  return (
    <div className="md:hidden fixed inset-x-0 top-16 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-lg animate-slideDown z-40 max-h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="px-4 pt-4 pb-6 space-y-3">
        {/* Informations utilisateur */}
        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {user?.nom?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 dark:text-white">{user?.nom}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
          </div>
        </div>

        {/* Liens de navigation */}
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.href}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
              onClick={onClose}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{t(item.name)}</span>
            </Link>
          );
        })}
        
        <div className="border-t border-gray-200 dark:border-gray-800 pt-3 space-y-2">
          <Link
            to="/profile"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
            onClick={onClose}
          >
            <User className="h-5 w-5" />
            <span>Mon profil</span>
          </Link>
          
          <Link
            to="/settings"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
            onClick={onClose}
          >
            <Settings className="h-5 w-5" />
            <span>Paramètres</span>
          </Link>
          
          <Link
            to="/help"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
            onClick={onClose}
          >
            <HelpCircle className="h-5 w-5" />
            <span>Aide</span>
          </Link>
          
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
          >
            <LogOut className="h-5 w-5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </div>
  );
}