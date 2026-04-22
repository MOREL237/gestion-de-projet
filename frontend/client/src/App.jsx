import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';
import { useTheme } from './hooks/useTheme';
import { toastService } from './services/toastService';
import Login from './pages/Login';
import Inscription from './pages/Inscription';
import Dashboard from './pages/Dashboard';
import Projets from './pages/Projets';
import ProjetDetail from './pages/ProjetDetail';
import Taches from './pages/Taches';
import Team from './pages/Team';
import UserProfile from './pages/UserProfile';
import Settings from './pages/Settings';
import Navbar from './components/Navbar';
import LoadingSpinner from './components/LoadingSpinner';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return user ? children : <Navigate to="/login" />;
}

function App() {
  const { user, loading } = useAuth();
  const { darkMode } = useTheme();

  toastService.setDarkMode(darkMode);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: darkMode ? '#1f2937' : '#ffffff',
            color: darkMode ? '#f3f4f6' : '#1f2937',
            borderRadius: '12px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: '500',
          },
        }}
      />
      <BrowserRouter>
        {user && <Navbar />}
        <div className={user ? 'pt-16 pb-8 px-3 sm:px-4 md:px-6 lg:px-8' : ''}>
          <div className="max-w-7xl mx-auto">
            <Routes>
              {/* Routes publiques */}
              <Route path="/login" element={<Login />} />
              <Route path="/inscription" element={<Inscription />} />
              
              {/* Routes protégées (tous utilisateurs connectés) */}
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/projets" element={<PrivateRoute><Projets /></PrivateRoute>} />
              <Route path="/projets/:id" element={<PrivateRoute><ProjetDetail /></PrivateRoute>} />
              <Route path="/taches" element={<PrivateRoute><Taches /></PrivateRoute>} />
              <Route path="/team" element={<PrivateRoute><Team /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><UserProfile /></PrivateRoute>} />
              <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
              
              {/* Route par défaut */}
              <Route path="/" element={<Navigate to="/dashboard" />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;