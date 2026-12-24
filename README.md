# Nakhla

## Annonce à l'ouverture (fichier `vitrine.json`)

L'appli peut afficher une annonce à l'ouverture : elle apparaît, un compte à rebours défile, le bouton « Passer » apparaît après quelques secondes, puis l'annonce disparaît d'elle-même. Tout se règle dans **`vitrine.json`**, à la racine du dépôt, sans toucher au code ni refaire l'APK : l'appli lit ce fichier sur le site à chaque ouverture avec réseau, et garde la dernière version (et ses images) pour l'afficher aussi hors connexion.

**Pour activer une annonce :**
1. Déposer l'image dans le dossier `vitrine/` (JPG ou PNG, idéalement moins de 1 Mo, format portrait ou carré).
2. Dans `vitrine.json`, remplir une entrée de `annonces` et mettre `"active": true` en haut du fichier.

| Champ | Rôle |
|---|---|
| `active` (en haut) | `false` coupe toutes les annonces d'un coup |
| `frequence` | `"chaque"` (à chaque ouverture), `"jour"` (une fois par jour) ou `"semaine"` ; peut aussi être mis dans une annonce |
| `id` | nom unique de l'annonce (sert à savoir si elle a déjà été vue) |
| `active` (dans l'annonce) | `false` met cette annonce de côté |
| `image` | chemin de l'image, par ex. `vitrine/mon-annonce.jpg` |
| `titre`, `texte` | texte sous l'image (facultatif ; une annonce peut n'être que du texte) |
| `action`, `lien` | texte du bouton et adresse ouverte quand on touche l'annonce (doit commencer par `https://`) |
| `duree` | secondes avant la fermeture automatique (2 à 60, 5 par défaut) |
| `passer_apres` | secondes avant l'apparition du bouton « Passer » (2 par défaut) |
| `debut`, `fin` | dates au format `AAAA-MM-JJ` entre lesquelles l'annonce s'affiche |

S'il y a plusieurs annonces valides, elles tournent : celle qui n'a jamais été vue passe en premier.

**Aperçu :** ouvrir le site avec `?vitrine=apercu` à la fin de l'adresse affiche l'annonce tout de suite, même si `active` vaut `false`, sans tenir compte des dates ni de la fréquence.

**Pourquoi « vitrine » et pas « pub » :** les bloqueurs de publicité interdisent les fichiers dont le nom contient « pub » ; avec ces noms neutres, l'appli et son annonce fonctionnent aussi chez les visiteurs qui en utilisent un.

Le code se trouve dans ``js/vitrine.js`` ; les fichiers d'avant cet ajout sont conservés dans `outils/original/`.
