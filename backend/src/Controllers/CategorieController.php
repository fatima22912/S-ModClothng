<?php

namespace Smod\Controllers;

use Smod\Helpers\Response;
use Smod\Models\Categorie;

class CategorieController
{
    public static function liste(array $query): void
    {
        $espace = isset($query['espace']) && $query['espace'] !== '' ? $query['espace'] : null;
        Response::json(Categorie::listerToutes($espace));
    }
}
