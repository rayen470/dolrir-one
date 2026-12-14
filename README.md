# DOLRIR ONE — première version du site

## Ce qui fonctionne déjà
- Page boutique responsive (téléphone et ordinateur).
- Catalogue de démonstration.
- Panier avec quantités et total.
- Préparation d'une commande WhatsApp.
- Texte de présentation de la livraison via Kolixy.

## Avant publication
1. Ouvrir `config.js`.
2. Remplacer les 3 produits de démonstration par les vrais noms, descriptions et prix.
3. Remplacer `whatsappNumber` par le numéro professionnel au format international sans `+` (exemple de format : `216XXXXXXXX`).
4. Ajouter les vraies photos des produits et adapter le site si nécessaire.
5. Tester le panier et le lien WhatsApp.

Les prix sont initialisés à 0 volontairement : ne publiez pas avant d'avoir renseigné les prix exacts.

## Déploiement gratuit sur Cloudflare Pages
1. Créer un dépôt GitHub nommé `dolrir-one`.
2. Téléverser tous les fichiers de ce dossier à la racine du dépôt (pas le dossier parent).
3. Dans Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
4. Choisir le dépôt `dolrir-one`.
5. Framework preset : `None`.
6. Build command : laisser vide.
7. Build output directory : `/` ou `.` selon l'interface. Si le déploiement échoue, choisir le répertoire racine contenant `index.html`.
8. Déployer. Cloudflare attribue un sous-domaine `*.pages.dev` si le nom est disponible.

## Limites importantes de cette première version
- Le panier et la commande WhatsApp fonctionnent côté navigateur.
- Ce n'est PAS encore une boutique avec base de données, comptes clients, gestion de stock ou Admin Panel sécurisé.
- Aucune commande n'est envoyée automatiquement à Kolixy dans cette version.
- Pour l'intégration Kolixy, il faut utiliser les endpoints exacts de la documentation du compte, tester en Sandbox et garder le secret API uniquement dans un backend (Cloudflare Worker secrets). Ne mettez jamais de clé API dans `config.js`, `app.js` ou le dépôt GitHub.
- N'annoncez pas un suivi colis automatisé tant que l'API et les webhooks ne sont pas implémentés et testés.
