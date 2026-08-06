# Directives & Règles d'Architecture du Projet Weeboyz

## 1. Règles d'Intégrité du Catalogue & Des Produits
- **Unicité des Produits** : Chaque produit doit posséder un nom unique (comparaison insensible à la casse et sans espaces superflus).
- **Protection Anti-Doublons Serveur** : Lors de l'ajout (`action: 'insert'`) via l'API Express `/api/admin/products`, le serveur vérifie si le nom existe déjà. Si le produit existe, il met à jour la fiche existante et fusionne la grille tarifaire au lieu de créer un doublon.
- **Normalisation de la Grille Tarifaire** : Chaque tarif (`product_prices`) est lié à un `product_id` et à un poids/quantité unique (ex: `5g`, `10g`). L'ajout d'une déclinaison pour une quantité déjà existante met à jour le prix sans générer de lignes parasites.
- **Routine de Consolidation Automatique** : La fonction `consolidateAndCleanProducts()` s'exécute automatiquement lors des appels au catalogue et sur demande via `/api/admin/clean-duplicate-products` pour nettoyer et garder un score d'audit de 100%.

## 2. Structure et Organisation des Fichiers sur le VPS
- **Dossier Réseau / Stockage** : Tous les fichiers de données locales JSON (`products.json`, `categories.json`, `prices.json`, `brands.json`, `promo_codes.json`) et les images/médias téléversés sont strictement isolés dans le répertoire `./uploads/`.
- **Interdiction de fichiers parasites** : Aucun fichier temporaire ou de sauvegarde ne doit être généré à la racine du VPS (`/home/ubuntu` ou racine du projet).

## 3. Sécurité des API & Authentification Admin
- **Contrôle d'Accès** : Les routes d'administration `/api/admin/*` exigent la vérification de l'identifiant Telegram ou nom d'utilisateur par rapport à la liste des administrateurs et gestionnaires autorisés.
- **Audit Système 6 Points** : L'endpoint `/api/diagnostics` (ou `/api/system-integrity-check`) vérifie en temps réel le serveur API, le webhook Telegram, la base de données, la cohérence des prix, les permissions d'écriture et le routage des notifications.
