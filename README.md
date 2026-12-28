# haythemfood
snack resto grill

## Paiement en ligne (Mollie)

Bancontact, Payconiq, cartes, Apple Pay et Google Pay passent par Mollie.
La clé secrète Mollie n'est jamais dans ce dépôt public : elle est gardée par
la fonction Supabase `mollie` (code dans `supabase/functions/mollie/index.ts`,
déjà déployée sur le projet Supabase « Haythemfood.com »).

1. Créer un compte sur mollie.com (TVA BE1030348450, IBAN pour recevoir l'argent),
   activer Bancontact, cartes, Apple Pay… et attendre la validation du compte.
2. Copier la clé API « Live » (commence par `live_`) depuis Mollie → Développeurs → Clés API.
3. Supabase → projet Haythemfood.com → Edge Functions → Secrets : ajouter
   `MOLLIE_KEY` = la clé copiée. (Pour essayer sans vrai argent : la clé `test_…`.)
4. Sur le site : réglages (logo + code PIN) → Options & Paiements → Paiement en ligne →
   « Tester la connexion Mollie », puis « Activé » et Enregistrer.

La commande n'arrive en cuisine que si Mollie confirme le paiement ; l'écran cuisine
revérifie chaque paiement auprès de Mollie (« ✅ Payé en ligne » ou « ⚠ PAIEMENT NON CONFIRMÉ »).

La fonction `mollie` compare chaque ligne au prix de la carte (DEFAULT_D d'`app.js` + réglages
`site_config` de Firebase) : un paiement plus bas que la carte est refusé (erreur `price`, le site
recharge alors la carte et prévient le client). Un article inconnu est marqué `pv` et la cuisine
l'affiche « ⚠ Article inconnu ». L'écran cuisine signale aussi « ⚠ PRIX MODIFIÉ » sur toute commande
(espèces comprises) dont un prix est plus bas que la carte.

Titres-repas : chaque paiement liste les articles avec la catégorie « meal », pour que Mollie propose
Edenred Repas (et Pluxee / Monizze s'ils sont activés dans Mollie → Paiements en ligne → Voucher).
Pourboire et remise (❤ 🎁) restent hors titres-repas. Si Mollie refuse les lignes, le paiement est recréé
sans elles. L'identifiant de contrat Edenred du site est enregistré dans Mollie (demande envoyée le 28/12/2026).
Le panier affiche « Chèques-repas Edenred acceptés » tout seul dès que Mollie les a activés : la fonction Supabase
`mollie-methods` (lecture seule) le demande à Mollie, et le téléphone garde la réponse 1 h.

La commande est gardée dans Supabase (table `mollie_orders`) pendant le paiement. Dès que Mollie
confirme, la fonction `mollie` l'envoie elle-même en cuisine (une seule fois), même si le client
a fermé la page après avoir payé.

## Écrans séparés

- Site clients : https://haythemfood.com/
- Écran cuisine (code PIN) : https://haythemfood.com/cuisine/
- Écran d'attente clients (TV) : https://haythemfood.com/file/

Chaque écran est une appli à part (installable sur l'écran d'accueil / la TV).
`cuisine/index.html` et `file/index.html` sont des copies d'`index.html` avec
`window.HF_SCREEN` : si `index.html` change, lancer `python3 outils/ecrans.py`
(GitHub le fait aussi tout seul : `.github/workflows/ecrans.yml`).

Icônes des applis : `icons/cuisine-*.png` (écran cuisine, fond bordeaux, toque) et
`icons/file-*.png` (écran d'attente, fond vert, écran TV) ; reliées dans
`cuisine/` et `file/` (manifest + index.html).

## Verrou Firebase (règles)

`firebase-rules.json` = les règles à coller dans Firebase → Realtime Database → Règles.
- Réglages du site (`site_config`) : lisibles par tous, modifiables seulement avec le mot de passe Firebase.
- Commandes (`orders`) : une nouvelle commande n'est acceptée qu'avec le pass anonyme Firebase du téléphone
  et son ticket `rl/<identité>` écrit en même temps (au plus une commande toutes les 15 s par identité) ;
  personne ne peut modifier ou effacer celle d'un autre ; la liste complète n'est lisible qu'avec le mot de passe
  (requête `endAt` = mot de passe haché).
- `q` (numéros du jour) : pris seulement avec le pass anonyme. `board`, `pop` : utilisés par le site public,
  avec des contrôles de forme.
- Ces règles (étape 2) sont en ligne depuis le 10/12/2026 à 22 h 35. Retour en arrière possible : coller
  `firebase-rules-etape1.json` (commandes acceptées aussi sans pass).
- Avant d'installer : créer le mot de passe (logo + code → Sécurité & Sauvegarde → Verrou Firebase),
  puis « Autoriser cet appareil » sur chaque écran cuisine. Bouton « Tester le verrou » pour vérifier.

## Fausses commandes

Une commande « à payer au comptoir » est limitée à 3 envois en 20 min par téléphone, et à
`cashMax` € (120 € par défaut, réglable dans Options & paiements ; 0 = sans limite).
Au-delà, le client doit payer en ligne ou appeler.

## Sécurité des paiements (mise à jour du 10/12/2026)

- L'écran cuisine n'affiche « ✅ Payé en ligne » que si le paiement Mollie appartient à CETTE commande.
  Une copie d'une commande déjà payée affiche « ⚠ COPIE : PAIEMENT DÉJÀ UTILISÉ ».
- La fonction `mollie` refuse un paiement sans commande, vérifie aussi le prix des suppléments
  (« Suppléments : … » sur le site, « Extra : … » sur la borne) et la boisson ajoutée à un plat.
- Les commandes de la borne ne sont plus dispensées du contrôle « Article inconnu »
  (seuls le pourboire ❤ et la remise 🎁 de la borne sont ignorés).

## Alerte WhatsApp automatique (CallMeBot)

Secret Supabase `WA_ALERT` = `+32465582024:CLÉ` (clé reçue en envoyant « I allow callmebot to send me messages »
au +34 644 66 32 62 depuis ce numéro). Une fois installée, chaque commande (site et borne) arrive sur WhatsApp
et le site n'ouvre plus WhatsApp chez le client. `WA_ALERT_ALL` = `0` pour la limiter aux commandes payées.

## Pages

- Mentions légales, conditions de vente et confidentialité : https://haythemfood.com/legal/
  (l'e-mail affiché vient du réglage « E-mail » : Réglages → Infos & Horaires).
