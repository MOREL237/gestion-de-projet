const TacheModel = require('../models/tacheModel');

const tacheController = {
  lister: async (req, res) => {
    try {
      const { statut } = req.query;
      let taches;
      if (statut) {
        taches = await TacheModel.findByStatut(parseInt(req.params.id), statut);
      } else {
        taches = await TacheModel.findByProjet(parseInt(req.params.id));
      }
      res.json(taches);
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  creer: async (req, res) => {
    try {
      const { titre, description, assigne_a, echeance } = req.body;
      if (!titre) return res.status(400).json({ message: 'Le titre est obligatoire' });
      const tache = await TacheModel.create(
        parseInt(req.params.id),
        titre,
        description,
        assigne_a || null,
        echeance || null
      );
      res.status(201).json({ message: 'Tâche créée', tache });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  modifier: async (req, res) => {
    try {
      const { titre, description, assigne_a, statut, echeance } = req.body;
      const tache = await TacheModel.update(
        parseInt(req.params.tacheId),
        titre,
        description,
        assigne_a || null,
        statut,
        echeance || null
      );
      if (!tache) return res.status(404).json({ message: 'Tâche introuvable' });
      res.json({ message: 'Tâche mise à jour', tache });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  changerStatut: async (req, res) => {
    try {
      const { statut } = req.body;
      const statutsValides = ['a_faire', 'en_cours', 'termine'];
      if (!statutsValides.includes(statut)) {
        return res.status(400).json({ message: 'Statut invalide' });
      }
      const tache = await TacheModel.updateStatut(parseInt(req.params.tacheId), statut);
      if (!tache) return res.status(404).json({ message: 'Tâche introuvable' });
      res.json({ message: 'Statut mis à jour', tache });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },

  supprimer: async (req, res) => {
    try {
      const rowCount = await TacheModel.delete(parseInt(req.params.tacheId));
      if (!rowCount) return res.status(404).json({ message: 'Tâche introuvable' });
      res.json({ message: 'Tâche supprimée' });
    } catch (err) {
      res.status(500).json({ message: 'Erreur serveur', erreur: err.message });
    }
  },
};

module.exports = tacheController;