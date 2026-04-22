import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useTranslation } from 'react-i18next';
import NavbarLogo from './NavbarLogo';
import NavbarLinks from './NavbarLinks';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import NotificationsPopup from './NotificationsPopup';
import UserMenu from './UserMenu';
import MobileMenu from './MobileMenu';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg' 
          : 'bg-white dark:bg-gray-900 shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <NavbarLogo />
            
            {user && (
              <div className="hidden md:flex items-center justify-center flex-1">
                <NavbarLinks />
              </div>
            )}
            
            <div className="flex items-center gap-1 sm:gap-2">
              {user && <NotificationsPopup />}
              
              <LanguageSwitcher />
              <ThemeToggle />
              
              {user ? (
                <UserMenu />
              ) : (
                <div className="flex items-center gap-2">
                  <Link 
                    to="/login" 
                    className="px-3 py-1.5 sm:px-4 sm:py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600 text-sm sm:text-base"
                  >
                    {t('nav.login')}
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 text-sm sm:text-base"
                  >
                    {t('nav.register')}
                  </Link>
                </div>
              )}
              
              {/* Bouton menu mobile */}
              {user && (
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all"
                  aria-label="Menu"
                >
                  {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              )}
            </div>
          </div>
        </div>
        
        <MobileMenu 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)}
        />
      </nav>
      
      <div className="h-16" />
    </>
  );
}