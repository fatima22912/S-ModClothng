-- S'Mod Clothing — migration de sécurité (09/2026)
-- À exécuter UNE FOIS sur la base de données existante (ne supprime rien,
-- contrairement à schema.sql qui recrée tout depuis zéro).
--
-- Comment l'exécuter :
--   psql "<votre URL de connexion Postgres>" -f database/migration_2026-09-securite.sql

-- 1) Limite de tentatives de connexion (protège /api/auth/login)
CREATE TABLE IF NOT EXISTS tentatives_connexion (
    identifiant     VARCHAR(190) PRIMARY KEY,
    nombre_echecs   INTEGER NOT NULL DEFAULT 0,
    dernier_echec   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    bloque_jusqu_a  TIMESTAMP NULL
);

-- 2) Traçabilité de l'IP sur les commandes (protège /api/commandes du spam)
ALTER TABLE commandes ADD COLUMN IF NOT EXISTS ip_client VARCHAR(45) NULL;
CREATE INDEX IF NOT EXISTS idx_commandes_ip_date ON commandes (ip_client, date_creation);
