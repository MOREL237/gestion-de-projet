import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';
import { usePermissions } from '../hooks/usePermissions';
import { 
  Users, 
  UserPlus, 
  Search, 
  Shield,
  MoreVertical,
  X,
  Trash2,
  Edit2,
  UserCheck,
  Crown,
  Mail
} from 'lucide-react';
import api from '../services/api';
import toastService from '../services/toastService';

export default function Team() {
  const { t } = useTranslation();
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const { isAdmin } = usePermissions(); // 👈 Utiliser le hook
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    nom: '',
    role: 'membre'
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const { data: projets } = await api.get('/projets');
      const createursMap = new Map();
      
      for (const projet of projets) {
        if (projet.createur_id && !createursMap.has(projet.createur_id)) {
          createursMap.set(projet.createur_id, {
            id: projet.createur_id,
            nom: projet.createur || `Utilisateur ${projet.createur_id}`,
            email: `utilisateur${projet.createur_id}@example.com`,
            role: projet.createur_id === 1 ? 'admin' : 'membre'
          });
        }
      }
      
      if (user && !createursMap.has(user.id)) {
        createursMap.set(user.id, {
          id: user.id,
          nom: user.nom,
          email: user.email,
          role: user.role || 'admin'
        });
      }
      
      setMembers(Array.from(createursMap.values()));
    } catch (error) {
      console.error('Erreur:', error);
      if (user) {
        setMembers([{
          id: user.id,
          nom: user.nom,
          email: user.email,
          role: user.role || 'admin'
        }]);
      }
      toastService.error('Erreur lors du chargement des membres');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      toastService.error('Vous n\'avez pas les droits pour ajouter un membre');
      return;
    }
    toastService.info('Fonctionnalité à venir - Ajout de membre via invitation');
    setShowAddModal(false);
    setFormData({ email: '', nom: '', role: 'membre' });
  };

  const handleUpdateRole = async () => {
    if (!selectedMember) return;
    if (!isAdmin) {
      toastService.error('Vous n\'avez pas les droits pour modifier les rôles');
      return;
    }
    toastService.info('Fonctionnalité à venir - Modification du rôle');
    setShowRoleModal(false);
    setSelectedMember(null);
  };

  const openDeleteModal = (member) => {
    if (!isAdmin) {
      toastService.error('Vous n\'avez pas les droits pour retirer un membre');
      return;
    }
    if (member.id === user?.id) {
      toastService.error('Vous ne pouvez pas vous retirer vous-même');
      return;
    }
    setSelectedMember(member);
    setShowDeleteModal(true);
  };

  const handleRemoveMember = async () => {
    if (!selectedMember) return;
    toastService.info('Fonctionnalité à venir - Suppression de membre');
    setShowDeleteModal(false);
    setSelectedMember(null);
  };

  const getRoleBadge = (role) => {
    const roles = {
      admin: { color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400', icon: Crown, label: 'Administrateur' },
      manager: { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', icon: Shield, label: 'Manager' },
      membre: { color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300', icon: UserCheck, label: 'Membre' }
    };
    return roles[role] || roles.membre;
  };

  const handleBackdropClick = (e, onClose) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const filteredMembers = members.filter(member =>
    member.nom?.toLowerCase().includes(search.toLowerCase()) ||
    member.email?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: members.length,
    admins: members.filter(m => m.role === 'admin').length,
    managers: members.filter(m => m.role === 'manager').length,
    membres: members.filter(m => m.role === 'membre').length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500 text-lg">Chargement...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Équipe
          </h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Gérez les membres de votre équipe
          </p>
        </div>
        {/* Bouton Ajouter visible seulement pour les admins */}
        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2 font-medium"
          >
            <UserPlus className="w-5 h-5" />
            Inviter un membre
          </button>
        )}
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total membres</p>
              <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.total}</p>
            </div>
            <Users className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
          </div>
        </div>
        <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Administrateurs</p>
              <p className={`text-2xl font-bold mt-1 text-purple-600 dark:text-purple-400`}>{stats.admins}</p>
            </div>
            <Crown className="w-8 h-8 text-purple-500 dark:text-purple-400" />
          </div>
        </div>
        <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Managers</p>
              <p className={`text-2xl font-bold mt-1 text-blue-600 dark:text-blue-400`}>{stats.managers}</p>
            </div>
            <Shield className="w-8 h-8 text-blue-500 dark:text-blue-400" />
          </div>
        </div>
        <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Membres</p>
              <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{stats.membres}</p>
            </div>
            <UserCheck className="w-8 h-8 text-green-500 dark:text-green-400" />
          </div>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="mb-6">
        <div className="relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder="Rechercher un membre..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
            }`}
          />
        </div>
      </div>

      {/* Liste des membres */}
      {filteredMembers.length === 0 ? (
        <div className={`text-center py-16 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <Users className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
          <p className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {search ? 'Aucun membre trouvé' : 'Aucun membre dans l\'équipe'}
          </p>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            {search ? 'Essayez une autre recherche' : 'Invitez votre premier membre'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMembers.map(member => {
            const roleConfig = getRoleBadge(member.role);
            const RoleIcon = roleConfig.icon;
            const isCurrentUser = member.id === user?.id;

            return (
              <div
                key={member.id}
                className={`rounded-xl p-5 ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} hover:shadow-md transition-all`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                      {member.nom?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                        {member.nom}
                        {isCurrentUser && (
                          <span className="ml-2 text-xs text-blue-500">(Vous)</span>
                        )}
                      </h3>
                      <p className={`text-sm flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Mail className="w-3 h-3" />
                        {member.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${roleConfig.color}`}>
                      <RoleIcon className="w-3 h-3" />
                      {roleConfig.label}
                    </span>
                    {/* Menu d'actions visible seulement pour les admins */}
                    {isAdmin && !isCurrentUser && (
                      <div className="relative group">
                        <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-gray-800 rounded-lg shadow-lg border dark:border-gray-700 hidden group-hover:block z-10">
                          <button
                            onClick={() => {
                              setSelectedMember({ ...member, newRole: member.role });
                              setShowRoleModal(true);
                            }}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                          >
                            <Edit2 className="w-4 h-4" />
                            Changer rôle
                          </button>
                          <button
                            onClick={() => openDeleteModal(member)}
                            className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Retirer
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals - inchangées mais avec conditions isAdmin déjà faites */}
      {showAddModal && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => handleBackdropClick(e, () => setShowAddModal(false))}
        >
          <div className={`rounded-2xl shadow-2xl w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex justify-between items-center`}>
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Inviter un membre</h2>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddMember} className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Nom complet *</label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={e => setFormData({ ...formData, nom: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                  required
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                  required
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Rôle</label>
                <select
                  value={formData.role}
                  onChange={e => setFormData({ ...formData, role: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="membre">Membre</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-600 dark:text-blue-400 text-center">
                  ✉️ Une invitation sera envoyée par email
                </p>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Annuler</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">Inviter</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Changer Rôle */}
      {showRoleModal && selectedMember && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => handleBackdropClick(e, () => setShowRoleModal(false))}
        >
          <div className={`rounded-2xl shadow-2xl w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex justify-between items-center`}>
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Changer le rôle</h2>
              <button onClick={() => setShowRoleModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Changer le rôle de <span className="font-semibold">{selectedMember.nom}</span>
              </p>
              <select
                value={selectedMember.newRole}
                onChange={e => setSelectedMember({ ...selectedMember, newRole: e.target.value })}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                }`}
              >
                <option value="membre">Membre</option>
                <option value="manager">Manager</option>
                <option value="admin">Administrateur</option>
              </select>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowRoleModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Annuler</button>
                <button onClick={handleUpdateRole} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">Confirmer</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de confirmation suppression */}
      {showDeleteModal && selectedMember && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => handleBackdropClick(e, () => setShowDeleteModal(false))}
        >
          <div className={`rounded-2xl shadow-2xl w-full max-w-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center gap-3`}>
              <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Confirmer la suppression</h2>
            </div>
            <div className="p-6">
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Êtes-vous sûr de vouloir retirer
              </p>
              <p className={`font-semibold mt-2 p-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-800'}`}>
                "{selectedMember.nom}"
              </p>
              <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                de l'équipe ? Cette action est irréversible.
              </p>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowDeleteModal(false)} className="flex-1 px-4 py-2 border rounded-lg">Annuler</button>
                <button onClick={handleRemoveMember} className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 font-medium flex items-center justify-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}