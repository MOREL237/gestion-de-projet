const pool = require('../config/db');

const TacheModel = {
  // Lister les tâches d'un projet
  findByProjet: async (projet_id) => {
    const { rows } = await pool.query(
      `SELECT t.*, u.nom AS assignee
       FROM taches t
       LEFT JOIN utilisateurs u ON t.assigne_a = u.id
       WHERE t.projet_id = $1
       ORDER BY t.id ASC`,
      [projet_id]
    );
    return rows;
  },

  // Trouver une tâche par id
  findById: async (id) => {
    const { rows } = await pool.query(
      `SELECT t.*, u.nom AS assignee
       FROM taches t
       LEFT JOIN utilisateurs u ON t.assigne_a = u.id
       WHERE t.id = $1`,
      [id]
    );
    return rows[0];
  },

  // Créer une tâche
  create: async (projet_id, titre, description, assigne_a, echeance) => {
    const { rows } = await pool.query(
      'INSERT INTO taches (projet_id, titre, description, assigne_a, echeance) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [projet_id, titre, description, assigne_a, echeance]
    );
    return rows[0];
  },

  // Modifier une tâche
  update: async (id, titre, description, assigne_a, statut, echeance) => {
    const { rows } = await pool.query(
      'UPDATE taches SET titre=$1, description=$2, assigne_a=$3, statut=$4, echeance=$5 WHERE id=$6 RETURNING *',
      [titre, description, assigne_a, statut, echeance, id]
    );
    return rows[0];
  },

  // Changer uniquement le statut
  updateStatut: async (id, statut) => {
    const { rows } = await pool.query(
      'UPDATE taches SET statut=$1 WHERE id=$2 RETURNING *',
      [statut, id]
    );
    return rows[0];
  },

  // Supprimer une tâche
  delete: async (id) => {
    const { rowCount } = await pool.query(
      'DELETE FROM taches WHERE id=$1',
      [id]
    );
    return rowCount;
  },

  // Filtrer par statut
  findByStatut: async (projet_id, statut) => {
    const { rows } = await pool.query(
      `SELECT t.*, u.nom AS assignee
       FROM taches t
       LEFT JOIN utilisateurs u ON t.assigne_a = u.id
       WHERE t.projet_id = $1 AND t.statut = $2`,
      [projet_id, statut]
    );
    return rows;
  },
};

module.exports = TacheModel;