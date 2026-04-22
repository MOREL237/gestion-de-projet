const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');

// Routes publiques
router.post('/inscription', authController.inscription);
router.post('/connexion', authController.connexion);

// Routes protégées
router.get('/profil', authMiddleware, authController.profil);
router.put('/profil', authMiddleware, authController.updateProfil);

module.exports = router;