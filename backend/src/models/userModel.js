const pool = require('../config/db');

const UserModel = {
  // Trouver un utilisateur par email
  findByEmail: async (email) => {
    const { rows } = await pool.query(
      'SELECT * FROM utilisateurs WHERE email = $1',
      [email]
    );
    return rows[0];
  },

  // Trouver un utilisateur par id
  findById: async (id) => {
    const { rows } = await pool.query(
      'SELECT id, nom, email, role, date_inscription FROM utilisateurs WHERE id = $1',
      [id]
    );
    return rows[0];
  },

  // Créer un utilisateur
  create: async (nom, email, mot_de_passe) => {
    const { rows } = await pool.query(
      'INSERT INTO utilisateurs (nom, email, mot_de_passe) VALUES ($1, $2, $3) RETURNING id, nom, email, role',
      [nom, email, mot_de_passe]
    );
    return rows[0];
  },

  // Mettre à jour le profil
  update: async (id, nom, email) => {
    const { rows } = await pool.query(
      'UPDATE utilisateurs SET nom=$1, email=$2 WHERE id=$3 RETURNING id, nom, email, role',
      [nom, email, id]
    );
    return rows[0];
  },

  // Lister tous les utilisateurs (admin)
  findAll: async () => {
    const { rows } = await pool.query(
      'SELECT id, nom, email, role, date_inscription FROM utilisateurs ORDER BY date_inscription DESC'
    );
    return rows;
  },
};

module.exports = UserModel;