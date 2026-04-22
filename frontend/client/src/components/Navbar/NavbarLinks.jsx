import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, CheckSquare, Users, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';

export default function NavbarLinks() {
  const { t } = useTranslation();
  const location = useLocation();
  const { user } = useAuth();
  
  const isAdmin = user?.role === 'admin';
  const isMembre = user?.role === 'membre' || !user?.role;

  // Liens pour tout le monde
  const commonLinks = [
    { name: 'nav.dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'nav.projects', href: '/projets', icon: FolderKanban },
    { name: 'nav.tasks', href: '/taches', icon: CheckSquare },
  ];

  // Liens pour les membres (équipe)
  const memberLinks = [
    { name: 'nav.team', href: '/team', icon: Users },
  ];

  // Lien admin (visible uniquement pour les admins)
  const adminLink = { name: 'Administration', href: '/admin', icon: Shield };

  // Construire la navigation selon le rôle
  let navigation = [...commonLinks];
  
  if (isMembre) {
    navigation.push(...memberLinks);
  }
  
  if (isAdmin) {
    navigation.push(...memberLinks);
    navigation.push(adminLink);
  }

  return (
    <div className="hidden md:flex items-center space-x-1">
      {navigation.map((item) => {
        const isActive = location.pathname === item.href;
        const Icon = item.icon;
        
        return (
          <Link
            key={item.name}
            to={item.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
              isActive
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                : 'text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="font-medium">{t(item.name)}</span>
          </Link>
        );
      })}
    </div>
  );
}