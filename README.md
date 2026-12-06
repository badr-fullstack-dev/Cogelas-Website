# Cogelas — Site web

Site institutionnel de Cogelas, entreprise de construction et rénovation
en Île-de-France : expertises (planchers techniques surélevés, revêtement de
sol, terrassement et assainissement, maçonnerie / gros œuvre, isolation
thermique par l'extérieur), réalisations, fiches projet, page contact avec
formulaire et pages légales.

Production : <https://cogelas.fr>

## Stack

Site statique en HTML / CSS / JavaScript vanilla, sans étape de build ni
framework. Polices Google Fonts (Jost pour les titres, Montserrat pour le menu
et les boutons, Open Sans pour le texte). Une seule fonction serveur : l'API du
formulaire de contact. Tout le site vit dans `Cogelas-frontend/`.

## Structure

```
Cogelas-frontend/
  index.html                        Accueil
  qui-sommes-nous.html              Présentation de l'entreprise
  realisations.html                 Grille des projets avec filtres par expertise
  contact.html                      Formulaire de contact
  planchers-techniques.html         Expertises (5 pages au même gabarit)
  revetement-de-sol.html
  terrassement.html
  maconnerie.html
  isolation-thermique.html
  <projet>.html                     Fiches projet (une par chantier)
  mentions-legales.html             Pages légales
  politique-de-confidentialite.html
  style.css / script.js             Base historique (en-tête, menu, formulaire)
  refonte.css / refonte.js          Design actuel : chargés après style.css
  fiche-projet.css / fiche-projet.js  Gabarit des fiches projet et lightbox
  media/                            Images, logos, vidéo du hero
  api/contact.js                    Fonction serverless du formulaire
  sitemap.xml, robots.txt
```

## Fichiers partagés

- `refonte.css` : thème commun (couleurs, typographie, boutons, sections,
  pied de page, gabarits des expertises et du contact). Toutes les pages
  migrées le chargent après `style.css`. Les règles existantes ne se
  modifient pas à la légère : ajouter des classes plutôt que changer celles
  déjà utilisées.
- `refonte.js` : animations d'apparition légères et filtres de
  `realisations.html`.
- `fiche-projet.css` et `fiche-projet.js` : gabarit des fiches projet
  (bandeau, photo principale, chiffres clés, tableau des prestations,
  galerie avec lightbox).
- Après une modification de ces fichiers, incrémenter le paramètre `?v=` dans
  les pages qui les chargent pour contourner le cache.

## Ajouter une fiche projet

1. Copier une fiche existante (par exemple `serenity-clamart.html`) vers
   `<nom-du-projet>.html` et remplacer le titre, le fil d'Ariane, les chiffres
   clés, le tableau des prestations, les textes et les balises SEO (title,
   description, canonical, Open Graph). Un seul `h1` par page.
2. Créer `media/<nom-du-projet>/` avec les images en WebP
   (`principale-800.webp`, `principale-1600.webp`, `galerie-N-800.webp`,
   `galerie-N-1600.webp`), 1600 px de large au maximum, et un `alt` descriptif
   sur chaque image.
3. Ajouter la tuile dans `realisations.html` (copier une tuile existante, lien
   vers la fiche, `data-expertise` avec l'expertise concernée) et, si besoin,
   dans la page d'expertise correspondante.
4. Ajouter l'URL dans `sitemap.xml`.

## API du formulaire de contact

`POST /api/contact` (`api/contact.js`) valide les champs, filtre les robots
(champ piège et horodatage) puis envoie l'e-mail par SMTP avec `nodemailer`.
Les identifiants sont des variables d'environnement Vercel
(`IONOS_SMTP_USER`, `IONOS_SMTP_PASS`) ; ne jamais les écrire dans le dépôt.
Le formulaire de `contact.html` et sa validation (`script.js`) ne doivent pas
être modifiés sans test d'envoi sur un aperçu Vercel.

## Développement local

```bash
cd Cogelas-frontend
python3 -m http.server 8765
```

Puis ouvrir <http://localhost:8765/>. L'API `/api/contact` ne fonctionne pas
avec ce serveur : tester l'envoi sur un aperçu Vercel.

## Déploiement

Déploiement sur Vercel depuis la branche `main` (dossier du projet :
`Cogelas-frontend/`). Chaque branche et chaque Pull Request obtient un aperçu.
Le domaine `cogelas.fr` est géré chez IONOS avec des boîtes mail `info@` et
`y.ozbek@` : conserver les enregistrements MX lors de toute modification DNS.

## Licence

© 2026 Cogelas. Tous droits réservés. Voir [`LICENSE`](LICENSE).
