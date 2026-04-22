const express = require('express');
const router = express.Router({ mergeParams: true }); // mergeParams pour accéder à :id du projet
const tacheController = require('../controllers/tacheController');
const { authMiddleware } = require('../middleware/auth');

// Toutes les routes sont protégées
router.use(authMiddleware);

// Routes tâches d'un projet
router.get('/', tacheController.lister);
router.post('/', tacheController.creer);

// Routes tâche individuelle
router.put('/:tacheId', tacheController.modifier);
router.patch('/:tacheId/statut', tacheController.changerStatut);
router.delete('/:tacheId', tacheController.supprimer);

module.exports = router;