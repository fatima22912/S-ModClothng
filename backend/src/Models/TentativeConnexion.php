<?php

namespace Smod\Models;

class TentativeConnexion
{
    private const MAX_ECHECS = 5;
    private const BLOCAGE_MINUTES = 15;

    public static function estBloque(string $identifiant): bool
    {
        $pdo = smod_db();
        $stmt = $pdo->prepare("SELECT bloque_jusqu_a FROM tentatives_connexion WHERE identifiant = :id");
        $stmt->execute(['id' => $identifiant]);
        $ligne = $stmt->fetch();

        return $ligne !== false
            && $ligne['bloque_jusqu_a'] !== null
            && strtotime($ligne['bloque_jusqu_a']) > time();
    }

    public static function enregistrerEchec(string $identifiant): void
    {
        $pdo = smod_db();
        $stmt = $pdo->prepare("SELECT nombre_echecs FROM tentatives_connexion WHERE identifiant = :id");
        $stmt->execute(['id' => $identifiant]);
        $ligne = $stmt->fetch();

        $nombreEchecs = ((int) ($ligne['nombre_echecs'] ?? 0)) + 1;
        $bloqueJusquA = $nombreEchecs >= self::MAX_ECHECS
            ? (new \DateTime())->modify('+' . self::BLOCAGE_MINUTES . ' minutes')->format('Y-m-d H:i:s')
            : null;

        $pdo->prepare(
            "INSERT INTO tentatives_connexion (identifiant, nombre_echecs, dernier_echec, bloque_jusqu_a)
             VALUES (:id, :n, CURRENT_TIMESTAMP, :bloque)
             ON CONFLICT (identifiant) DO UPDATE SET
                nombre_echecs = :n, dernier_echec = CURRENT_TIMESTAMP, bloque_jusqu_a = :bloque"
        )->execute(['id' => $identifiant, 'n' => $nombreEchecs, 'bloque' => $bloqueJusquA]);
    }

    public static function reinitialiser(string $identifiant): void
    {
        $pdo = smod_db();
        $pdo->prepare("DELETE FROM tentatives_connexion WHERE identifiant = :id")->execute(['id' => $identifiant]);
    }
}
