const express = require('express');
const router = express.Router();
const projetController = require('../controllers/projetController');
const tacheController = require('../controllers/tacheController');
const { authMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

// Routes projets
router.get('/', projetController.lister);
router.get('/:id', projetController.detail);
router.post('/', projetController.creer);
router.put('/:id', projetController.modifier);
router.delete('/:id', projetController.supprimer);
router.post('/:id/membres', projetController.ajouterMembre);

// Routes tâches imbriquées
router.get('/:id/taches', tacheController.lister);
router.post('/:id/taches', tacheController.creer);
router.put('/:id/taches/:tacheId', tacheController.modifier);
router.patch('/:id/taches/:tacheId/statut', tacheController.changerStatut);
router.delete('/:id/taches/:tacheId', tacheController.supprimer);

module.exports = router;