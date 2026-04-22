require('dotenv').config({ path: '../backend/.env' });
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 5432,
});

async function seed() {
  try {
    console.log('Nettoyage des données...');
    await pool.query('DELETE FROM projet_membres');
    await pool.query('DELETE FROM taches');
    await pool.query('DELETE FROM projets');
    await pool.query('DELETE FROM utilisateurs');
    await pool.query('ALTER SEQUENCE utilisateurs_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE projets_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE taches_id_seq RESTART WITH 1');

    console.log('Insertion des utilisateurs...');
    const hash1 = await bcrypt.hash('admin123', 10);
    const hash2 = await bcrypt.hash('marie123', 10);
    const hash3 = await bcrypt.hash('jean123', 10);

    const { rows: users } = await pool.query(`
      INSERT INTO utilisateurs (nom, email, mot_de_passe, role) VALUES
      ('Admin Test', 'admin@test.com', $1, 'admin'),
      ('Marie Dupont', 'marie@test.com', $2, 'membre'),
      ('Jean Martin', 'jean@test.com', $3, 'membre')
      RETURNING id, nom, email
    `, [hash1, hash2, hash3]);
    console.log('✓ Utilisateurs insérés :', users);

    console.log('Insertion des projets...');
    const { rows: projets } = await pool.query(`
      INSERT INTO projets (titre, description, createur_id) VALUES
      ('Projet Alpha', 'Premier projet de test', 1),
      ('Projet Beta', 'Deuxième projet de test', 1),
      ('Projet Gamma', 'Troisième projet de test', 2)
      RETURNING id, titre
    `);
    console.log('✓ Projets insérés :', projets);

    console.log('Insertion des tâches...');
    const { rows: taches } = await pool.query(`
      INSERT INTO taches (projet_id, titre, description, assigne_a, statut, echeance) VALUES
      (1, 'Créer la maquette', 'Design UI/UX', 2, 'en_cours', '2026-05-01'),
      (1, 'Setup backend', 'Node + Express + PG', 1, 'termine', '2026-04-20'),
      (1, 'Tests unitaires', 'Jest + Supertest', 3, 'a_faire', '2026-05-15'),
      (2, 'Rédiger les specs', 'Documentation', 3, 'a_faire', '2026-05-10'),
      (2, 'Intégration API', 'Connexion frontend', 2, 'en_cours', '2026-05-20'),
      (3, 'Setup projet', 'Initialisation', 2, 'a_faire', '2026-06-01')
      RETURNING id, titre
    `);
    console.log('✓ Tâches insérées :', taches);

    console.log('Insertion des membres...');
    await pool.query(`
      INSERT INTO projet_membres (projet_id, utilisateur_id) VALUES
      (1, 2), (1, 3),
      (2, 2), (2, 3),
      (3, 1), (3, 3)
    `);
    console.log('✓ Membres insérés !');

    console.log('');
    console.log('Seed terminé avec succès !');
    console.log('Comptes de test :');
    console.log('  admin@test.com   / admin123  (admin)');
    console.log('  marie@test.com   / marie123  (membre)');
    console.log('  jean@test.com    / jean123   (membre)');

  } catch (err) {
    console.error('Erreur seed :', err.message);
  } finally {
    await pool.end();
  }
}

seed();