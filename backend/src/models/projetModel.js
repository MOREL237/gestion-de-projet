const pool = require('../config/db');

const ProjetModel = {
  // Lister tous les projets
  findAll: async () => {
    const { rows } = await pool.query(
      `SELECT p.*, u.nom AS createur
       FROM projets p
       JOIN utilisateurs u ON p.createur_id = u.id
       ORDER BY p.date_creation DESC`
    );
    return rows;
  },

  // Trouver un projet par id
  findById: async (id) => {
    const { rows } = await pool.query(
      `SELECT p.*, u.nom AS createur
       FROM projets p
       JOIN utilisateurs u ON p.createur_id = u.id
       WHERE p.id = $1`,
      [id]
    );
    return rows[0];
  },

  // Créer un projet
  create: async (titre, description, createur_id) => {
    const { rows } = await pool.query(
      'INSERT INTO projets (titre, description, createur_id) VALUES ($1, $2, $3) RETURNING *',
      [titre, description, createur_id]
    );
    return rows[0];
  },

  // Modifier un projet
  update: async (id, titre, description, createur_id) => {
    const { rows } = await pool.query(
      'UPDATE projets SET titre=$1, description=$2 WHERE id=$3 AND createur_id=$4 RETURNING *',
      [titre, description, id, createur_id]
    );
    return rows[0];
  },

  // Supprimer un projet
  delete: async (id, createur_id) => {
    const { rowCount } = await pool.query(
      'DELETE FROM projets WHERE id=$1 AND createur_id=$2',
      [id, createur_id]
    );
    return rowCount;
  },

  // Membres d'un projet
  getMembers: async (projet_id) => {
    const { rows } = await pool.query(
      `SELECT u.id, u.nom, u.email, u.role
       FROM projet_membres pm
       JOIN utilisateurs u ON pm.utilisateur_id = u.id
       WHERE pm.projet_id = $1`,
      [projet_id]
    );
    return rows;
  },

  // Ajouter un membre
  addMember: async (projet_id, utilisateur_id) => {
    await pool.query(
      'INSERT INTO projet_membres (projet_id, utilisateur_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [projet_id, utilisateur_id]
    );
  },
};

module.exports = ProjetModel;