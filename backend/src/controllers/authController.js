const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');

const authController = {
  // POST /api/auth/inscription
  inscription: async (req, res) => {
    try {
      const { nom, email, mot_de_passe } = req.body;

      // Vérifier si l'email existe déjà
      const existant = await UserModel.findByEmail(email);
      if (existant) {
        return res.status(400).json({ message: 'Cet email est déjà utilisé' });
      }

      // Hasher le mot de passe
      const hash = await bcrypt.hash(mot_de_passe, 10);

      // Créer l'utilisateur
      const user = await UserModel.create(nom, email, hash);

      res.status(201).json({ message: 'Inscription réussie', user });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // POST /api/auth/connexion
  connexion: async (req, res) => {
    try {
      const { email, mot_de_passe } = req.body;

      // Vérifier si l'utilisateur existe
      const user = await UserModel.findByEmail(email);
      if (!user) {
        return res.status(401).json({ message: 'Identifiants invalides' });
      }

      // Vérifier le mot de passe
      const valide = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
      if (!valide) {
        return res.status(401).json({ message: 'Identifiants invalides' });
      }

      // Générer le token JWT
      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Connexion réussie',
        token,
        user: { id: user.id, nom: user.nom, email: user.email, role: user.role },
      });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // GET /api/auth/profil
  profil: async (req, res) => {
    try {
      const user = await UserModel.findById(req.user.id);
      if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // PUT /api/auth/profil
  updateProfil: async (req, res) => {
    try {
      const { nom, email } = req.body;
      const user = await UserModel.update(req.user.id, nom, email);
      res.json({ message: 'Profil mis à jour', user });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },
};

module.exports = authController;