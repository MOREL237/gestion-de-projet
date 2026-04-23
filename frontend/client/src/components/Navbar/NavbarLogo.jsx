import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Logo from "../../assets/logo.png";
export default function NavbarLogo() {
  const { user } = useAuth();
  
  return (
    <Link to={user ? "/projets" : "/"} className="flex items-center space-x-3 group shrink-0">
      <div className="flex items-center justify-center p-2 transition-transform transform bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl group-hover:scale-105">
        <img 
          src={Logo}
          alt="TM Project" 
          className="object-contain w-auto h-8"
        />
      </div>
      <span className="hidden text-xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text sm:inline">
        TaskFlow
      </span>
    </Link>
  );
}