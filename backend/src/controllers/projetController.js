const ProjetModel = require('../models/projetModel');

const projetController = {
  // GET /api/projets
  lister: async (req, res) => {
    try {
      const projets = await ProjetModel.findAll();
      res.json(projets);
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // GET /api/projets/:id
  detail: async (req, res) => {
    try {
      const projet = await ProjetModel.findById(parseInt(req.params.id));
      if (!projet) return res.status(404).json({ message: 'Projet introuvable' });

      const membres = await ProjetModel.getMembers(projet.id);
      res.json({ ...projet, membres });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // POST /api/projets
  creer: async (req, res) => {
    try {
      const { titre, description } = req.body;
      if (!titre) return res.status(400).json({ message: 'Le titre est obligatoire' });

      const projet = await ProjetModel.create(titre, description, req.user.id);
      res.status(201).json({ message: 'Projet créé', projet });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // PUT /api/projets/:id
  modifier: async (req, res) => {
    try {
      const { titre, description } = req.body;
      const projet = await ProjetModel.update(
        parseInt(req.params.id),
        titre,
        description,
        req.user.id
      );
      if (!projet) return res.status(403).json({ message: 'Non autorisé ou projet introuvable' });
      res.json({ message: 'Projet mis à jour', projet });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  // DELETE /api/projets/:id
  supprimer: async (req, res) => {
    try {
      const rowCount = await ProjetModel.delete(parseInt(req.params.id), req.user.id);
      if (!rowCount) return res.status(403).json({ message: 'Non autorisé ou projet introuvable' });
      res.json({ message: 'Projet supprimé' });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

 // POST /api/projets/:id/membres
ajouterMembre: async (req, res) => {
  try {
    console.log('Body reçu:', req.body);
    const utilisateur_id = req.body.utilisateur_id;

    if (!utilisateur_id) {
      return res.status(400).json({ message: 'utilisateur_id est requis' });
    }

    await ProjetModel.addMember(parseInt(req.params.id), parseInt(utilisateur_id));
    res.json({ message: 'Membre ajouté au projet' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
  }
},
};

module.exports = projetController;