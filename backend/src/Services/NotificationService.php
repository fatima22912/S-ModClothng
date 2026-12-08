<?php

namespace Smod\Services;

/**
 * Notifie la propriétaire par email dès qu'une commande est passée, via
 * l'API HTTP de Resend (pas de dépendance externe, un simple appel
 * file_get_contents). Si RESEND_API_KEY n'est pas configurée, ou si l'envoi
 * échoue, la commande n'est jamais bloquée : on journalise et on continue.
 */
class NotificationService
{
    public static function notifierNouvelleCommande(array $commande): void
    {
        $apiKey = env('RESEND_API_KEY');
        if (!$apiKey) {
            return;
        }

        try {
            foreach (self::destinatairesProprietaires((int) $commande['id']) as $destinataire) {
                self::envoyerEmail($apiKey, $destinataire['email'], $commande);
            }
        } catch (\Throwable $e) {
            error_log("[S'Mod Notification] " . $e->getMessage());
        }
    }

    private static function destinatairesProprietaires(int $idCommande): array
    {
        $pdo = smod_db();
        $stmt = $pdo->prepare(
            "SELECT DISTINCT pr.email
             FROM lignes_commande lc
             JOIN produits p ON p.id = lc.id_produit
             JOIN proprietaires pr ON pr.id = p.id_proprietaire
             WHERE lc.id_commande = :id"
        );
        $stmt->execute(['id' => $idCommande]);
        return $stmt->fetchAll();
    }

    private static function envoyerEmail(string $apiKey, string $destinataire, array $commande): void
    {
        $from = env('RESEND_FROM_EMAIL', 'onboarding@resend.dev');

        $lignesTexte = array_map(
            fn(array $l) => "- {$l['nom_produit']}" . (!empty($l['taille']) ? " ({$l['taille']})" : '') . " x{$l['quantite']}",
            $commande['lignes']
        );

        $livraison = "Livraison : {$commande['adresse_livraison']}, {$commande['ville']}";

        $corps = "Nouvelle commande #{$commande['id']} sur S'Mod Clothing\n\n"
            . "Cliente : {$commande['nom_client']} ({$commande['telephone_client']})\n\n"
            . implode("\n", $lignesTexte) . "\n\n"
            . 'Total : ' . number_format((float) $commande['montant_total'], 0, ',', ' ') . " FCFA\n"
            . 'Paiement : ' . ($commande['mode_paiement'] === 'wave' ? 'Wave' : 'Orange Money') . "\n"
            . $livraison . "\n\n"
            . "Connectez-vous à votre tableau de bord pour confirmer le paiement.";

        $payload = json_encode([
            'from' => $from,
            'to' => [$destinataire],
            'subject' => "Nouvelle commande S'Mod Clothing — #{$commande['id']}",
            'text' => $corps,
        ]);

        $contexte = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/json\r\nAuthorization: Bearer {$apiKey}\r\n",
                'content' => $payload,
                'timeout' => 5,
                'ignore_errors' => true,
            ],
        ]);

        $reponse = @file_get_contents('https://api.resend.com/emails', false, $contexte);
        if ($reponse === false) {
            error_log("[S'Mod Notification] Échec de l'envoi de l'email à {$destinataire}");
        }
    }
}
