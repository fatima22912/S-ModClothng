<?php

namespace Smod\Models;

class Categorie
{
    public static function listerToutes(?string $espace = null): array
    {
        $pdo = smod_db();

        if ($espace !== null) {
            $stmt = $pdo->prepare("SELECT * FROM categories WHERE espace = :espace ORDER BY nom");
            $stmt->execute(['espace' => $espace]);
            return $stmt->fetchAll();
        }

        return $pdo->query("SELECT * FROM categories ORDER BY nom")->fetchAll();
    }
}
