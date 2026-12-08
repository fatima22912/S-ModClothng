-- S'Mod Clothing — migration bijoux (12/2026)
-- À exécuter UNE FOIS sur la base de données existante (ne supprime rien,
-- contrairement à schema.sql qui recrée tout depuis zéro). Tous les produits
-- déjà en ligne restent inchangés : ils passent automatiquement dans
-- l'univers 'vetements' (valeur par défaut).
--
-- Comment l'exécuter :
--   psql "<votre URL de connexion Postgres>" -f database/migration_2026-12-bijoux.sql

-- 1) Colonne "espace" (vetements / bijoux) sur les catégories et les produits
ALTER TABLE categories ADD COLUMN IF NOT EXISTS espace VARCHAR(20) NOT NULL DEFAULT 'vetements';
ALTER TABLE categories DROP CONSTRAINT IF EXISTS chk_categories_espace;
ALTER TABLE categories ADD CONSTRAINT chk_categories_espace CHECK (espace IN ('vetements', 'bijoux'));

ALTER TABLE produits ADD COLUMN IF NOT EXISTS espace VARCHAR(20) NOT NULL DEFAULT 'vetements';
ALTER TABLE produits DROP CONSTRAINT IF EXISTS chk_produits_espace;
ALTER TABLE produits ADD CONSTRAINT chk_produits_espace CHECK (espace IN ('vetements', 'bijoux'));

CREATE INDEX IF NOT EXISTS idx_produits_espace ON produits (espace);

-- 2) Nouvelles catégories bijoux (n'écrase aucune catégorie existante)
INSERT INTO categories (nom, espace) VALUES
    ('Colliers', 'bijoux'),
    ('Bracelets', 'bijoux'),
    ('Bagues', 'bijoux'),
    ('Boucles d''oreilles', 'bijoux'),
    ('Montres', 'bijoux')
ON CONFLICT (nom) DO NOTHING;
