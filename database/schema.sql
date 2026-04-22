-- Nettoyage si besoin
DROP TABLE IF EXISTS projet_membres CASCADE;
DROP TABLE IF EXISTS taches CASCADE;
DROP TABLE IF EXISTS projets CASCADE;
DROP TABLE IF EXISTS utilisateurs CASCADE;
DROP TYPE IF EXISTS role_utilisateur CASCADE;
DROP TYPE IF EXISTS statut_tache CASCADE;

-- Types ENUM
CREATE TYPE role_utilisateur AS ENUM ('admin', 'membre');
CREATE TYPE statut_tache AS ENUM ('a_faire', 'en_cours', 'termine');

-- Table utilisateurs
CREATE TABLE utilisateurs (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  role role_utilisateur DEFAULT 'membre',
  date_inscription TIMESTAMPTZ DEFAULT NOW()
);

-- Table projets
CREATE TABLE projets (
  id SERIAL PRIMARY KEY,
  titre VARCHAR(200) NOT NULL,
  description TEXT,
  createur_id INT NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  date_creation TIMESTAMPTZ DEFAULT NOW()
);

-- Table taches
CREATE TABLE taches (
  id SERIAL PRIMARY KEY,
  projet_id INT NOT NULL REFERENCES projets(id) ON DELETE CASCADE,
  titre VARCHAR(200) NOT NULL,
  description TEXT,
  assigne_a INT REFERENCES utilisateurs(id) ON DELETE SET NULL,
  statut statut_tache DEFAULT 'a_faire',
  echeance DATE
);

-- Table de jointure N-N
CREATE TABLE projet_membres (
  projet_id INT NOT NULL REFERENCES projets(id) ON DELETE CASCADE,
  utilisateur_id INT NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  PRIMARY KEY (projet_id, utilisateur_id)
);

-- Données de test
INSERT INTO utilisateurs (nom, email, mot_de_passe, role) VALUES
('Admin Test', 'admin@test.com', 'hash_temporaire', 'admin'),
('Marie Dupont', 'marie@test.com', 'hash_temporaire', 'membre'),
('Jean Martin', 'jean@test.com', 'hash_temporaire', 'membre');

INSERT INTO projets (titre, description, createur_id) VALUES
('Projet Alpha', 'Premier projet de test', 1),
('Projet Beta', 'Deuxième projet de test', 1);

INSERT INTO taches (projet_id, titre, description, assigne_a, statut) VALUES
(1, 'Créer la maquette', 'Design UI/UX', 2, 'en_cours'),
(1, 'Setup backend', 'Node + Express + PG', 1, 'termine'),
(2, 'Rédiger les specs', 'Documentation', 3, 'a_faire');

INSERT INTO projet_membres (projet_id, utilisateur_id) VALUES
(1, 2), (1, 3), (2, 2);