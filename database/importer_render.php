<?php

declare(strict_types=1);

// Importe le schéma et les catégories de départ dans la base configurée
// dans backend/.env. À utiliser uniquement sur une base neuve : schema.sql
// supprime les tables existantes avant de les recréer.

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "Lance ce script depuis un terminal, pas depuis un navigateur.\n");
    exit(1);
}

$racine = dirname(__DIR__);
require_once $racine . '/backend/config/database.php';

fwrite(STDOUT, "Ce script va créer les tables et catégories dans la base configurée dans backend/.env.\n");
fwrite(STDOUT, "ATTENTION : les tables existantes seront supprimées. Tape IMPORTER pour continuer : ");
$confirmation = trim((string) fgets(STDIN));

if ($confirmation !== 'IMPORTER') {
    fwrite(STDOUT, "Import annulé.\n");
    exit(0);
}

try {
    $pdo = smod_db();
    $pdo->beginTransaction();
    $pdo->exec((string) file_get_contents(__DIR__ . '/schema.sql'));
    $pdo->exec((string) file_get_contents(__DIR__ . '/seed.sql'));
    $pdo->commit();
    fwrite(STDOUT, "Import terminé : tables et catégories créées.\n");
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    fwrite(STDERR, "Échec de l'import : " . $e->getMessage() . "\n");
    exit(1);
}
