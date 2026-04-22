import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function NavbarLogo() {
  const { user } = useAuth();
  
  return (
    <Link to={user ? "/projets" : "/"} className="flex items-center space-x-3 group shrink-0">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl transform transition-transform group-hover:scale-105 flex items-center justify-center">
        <img 
          src="/src/assets/téléchargement.png" 
          alt="TM Project" 
          className="h-8 w-auto object-contain"
        />
      </div>
      <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hidden sm:inline">
        TaskFlow
      </span>
    </Link>
  );
}