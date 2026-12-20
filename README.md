# Site scan-horizon.com

Site vitrine de l'application ScanHorizon (SAS SCAN HORIZON), construit avec [Astro](https://astro.build) et publié par Cloudflare Pages.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/pages/` | Pages construites par Astro : accueil FR/EN (`fr/index.astro`, `en/index.astro`), pages Télécharger (`fr/telecharger.astro`, `en/download.astro`), pages Aide (`fr/aide.astro`, `en/help.astro`), les 8 pages légales (`[lang]/[slug].astro`) et la page 404. |
| `src/legal/fr/`, `src/legal/en/` | Textes légaux v2.1, **copiés mot pour mot** de la version validée. Ne pas les modifier sans accord : ce sont des textes opposables. |
| `src/layouts/`, `src/components/` | Gabarit commun, en-tête (avec le bouton vision nocturne), pied de page, badges des stores, pages Télécharger et Aide. |
| `src/components/home/` | Blocs de l'accueil : démo du scanner (`SkyScope`), compteur en tableau à palettes (`FlapBoard`), carrousel 3D des cartes, globe des clans, carte Business Class. |
| `src/scripts/globe-runtime.ts`, `src/data/globe-110m.json` | Dessin du globe et carte du monde (côtes et frontières Natural Earth, reprises de l'app par `scripts/gen-globe-data.mjs`). |
| `public/img/scan/` | Bouton et animations du scan, repris de l'app (`assets/logos/`), réduits pour le web. |
| `src/data/home.ts` | Textes de l'accueil FR/EN et liste des cartes du carrousel. |
| `src/data/help.ts`, `src/components/HelpPage.astro` | Page Aide FR/EN. Chaque réponse est vérifiée dans le code de l'app ou du backend (sources en tête de `help.ts`) : la mettre à jour si le comportement de l'app change. |
| `src/styles/tokens.css` | Couleurs, polices, rayons et espacements, repris de l'app (`lib/theme/app_colors.dart`). |
| `src/data/site.ts` | Adresses des pages légales, liens des stores, libellés FR/EN. |
| `public/` | Fichiers publiés tels quels : page d'aiguillage `index.html` (envoie vers `/fr/` ou `/en/`), images, QR codes (`img/`), `app-ads.txt`, `robots.txt`, `sitemap.xml`, `llms.txt`, `_headers`. |
| `design/originaux/` | Images sources en haute définition (non publiées). |

## Commandes

```bash
npm install        # une seule fois
npm run dev        # aperçu local sur http://localhost:4321
npm run build      # construit dist/ puis lance les contrôles (scripts/check-dist.mjs)
```

`npm run build` échoue si un fichier indispensable manque (`app-ads.txt`, pages légales...), si `app-ads.txt` est modifié en route, ou si le texte d'une page légale ne correspond plus à sa source.

## Mise en ligne

- Cloudflare Pages, projet `scanhorizon-site` : commande `npm run build`, dossier `dist`, Node indiqué par `.node-version`.
- Chaque PR reçoit un lien d'aperçu ; un merge dans `main` met le site en ligne en 1 à 2 minutes.
- Retour arrière : Cloudflare, projet `scanhorizon-site`, onglet **Deployments**, menu **…** d'un déploiement précédent, **Rollback to this deployment**.

## Anciens liens

L'app et l'e-mail de suppression de compte pointent vers `scan-horizon.com/#privacy`, `#terms`, `#legal` et `#delete`. Ces ancres redirigent vers les pages légales, depuis `/`, `/fr/` et `/en/`. **Ces redirections doivent rester pour toujours** : d'anciennes versions de l'app et des e-mails déjà envoyés utilisent ces liens. Les adresses sont définies dans `src/data/site.ts` (utilisé par l'accueil) et répétées dans `public/index.html` : les garder synchronisées.

## Accueil

Sept sections, dans l'ordre où un visiteur sur téléphone les voit :

1. **Compteur en direct** (`FlapBoard`) : lit `/api/stats/scans-count` du service Railway `diffusion` (cache serveur de 5 minutes). Le chiffre en direct a 1,2 s pour arriver ; sinon les palettes tombent sur le dernier chiffre connu (cache du navigateur ou valeur lue à la mise en ligne), pour ne pas montrer un ancien chiffre qui saute ensuite. Il essaie d'abord Railway en direct, puis des relais publics si le navigateur refuse l'appel. Pour supprimer les relais : ajouter `https://scan-horizon.com` à la variable `CORS_ALLOWED_ORIGINS` du service `diffusion`. Plus fin sur téléphone.
2. **Héros** : titre, bouton du store, note App Store, et la **vraie page scan** de l'app (`PhoneShot`, voir « Captures de l'app »).
3. **Essaie le scan** (`SkyScope`) : le ciel dessiné comme un instrument, traversé par des avions vus du dessous. Un clic ou un toucher scanne l'avion : les animations de l'app se jouent (`load.webp` puis `caught.webp`) et sa carte apparaît (A320 Commun, 747 Fréquent, A300 Rare, Super Puma Épique, Rafale Légendaire, raretés du catalogue du backend). Les étapes Vise, Scanne, Collectionne s'allument au fil de la démo.
4. **Collection**, seule section pleine largeur : carrousel 3D (`CardCarousel`, cartes dans `src/data/home.ts`, une par rareté plus une carte Événement en silhouette, sans aucun indice) et le vrai Hangar. Chiffres tirés de `ScanHorizon_Backend/data` (998 cartes, 1 757 compagnies, le 17/12/2026) : « près de 1 000 modèles », « plus de 1 700 compagnies ».
5. **Joue avec ton aéroport** : missions, niveaux qui débloquent un outil, clans et globe (`Globe`, comme l'onglet Explorer, illustration et non données en direct), avec la vraie Tour.
6. **Avis** : 3 vrais avis App Store recopiés tels quels (auteur, date), traduits sur la page anglaise, et le mot des fondateurs.
7. **Business Class** (`BusinessCard`, la carte de l'app refaite en HTML) puis **Télécharger** (QR code sur ordinateur seulement).

Sur téléphone, un seul badge de store s'affiche, celui du téléphone, avec un lien discret vers l'autre (`StoreBadges`, classe `data-os` posée sur `<html>` par `BaseLayout`).

- **Vision nocturne** : un filtre CSS sur toute la page (`src/styles/global.css`), mémorisé dans le navigateur.
- **Animations** : si le système demande moins d'animations, la démo passe directement à la carte, le globe ne tourne plus tout seul et le carrousel reste immobile.
- **Lien à partager** : `scan-horizon.com/fr/telecharger/` (ou `/en/download/`) ouvre directement le bon store sur téléphone. C'est aussi la cible des QR codes, que l'app reconnaît (easter eggs « Bravo » et « Défi Airbus ») : ne pas changer leur contenu.

## Mesure

- **Visites** : Cloudflare Web Analytics, activé dans Cloudflare (projet `scanhorizon-site`, onglet Metrics), sans cookie.
- **Installations par bouton** : chaque lien de store porte un code de campagne (`storeLink` dans `src/data/site.ts`) : `utm_campaign=<emplacement>` pour Google Play (Play Console, rapports de fiche, source UTM), `ct=site_<emplacement>` pour l'App Store (App Store Connect, Acquisition, Campaigns) dès que `APP_STORE_PROVIDER_TOKEN` est rempli. Emplacements : `hero`, `cta`, `footer`, `download`. Ne jamais les renommer.

## Captures de l'app

Les écrans de l'app du site (`public/img/app/<nom>-<langue>-<largeur>.webp`) ne sont ni des maquettes ni des photos : ils sont rendus avec le code de l'app, par le test `test/site_captures/site_captures_test.dart` du dépôt `ScanHorizon_Frontend` (workflow « Site captures », qui remet les PNG sur la branche de sa PR). Seule l'image de la caméra est une photo. Pour les refaire après un changement de l'app : relancer ce workflow, puis `python3 scripts/import-app-captures.py <dossier des PNG>`.

## Règles

- Travailler sur une branche, ouvrir une PR vers `main`, ne jamais pousser directement sur `main`.
- Ne jamais modifier `app-ads.txt` sans vérifier dans AdMob.
- Pas de tiret cadratin dans les textes, le moins d'emoji possible.
