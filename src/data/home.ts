// Textes de l'accueil, en francais (tutoiement, comme l'app) et en anglais.
// Regle : n'ecrire que ce que l'app fait vraiment. Aucun chiffre qui depend de
// Remote Config (portee en km, nombre de boosts...), aucun indice sur les cartes
// Evenement (decision produit).
import type { Lang } from './site';

export interface CardData {
  key: 'common' | 'frequent' | 'rare' | 'epic' | 'legendary';
  aircraft: string;
  color: string;
}

/**
 * Image de la fiche d'une carte, rendue avec le code de l'app dans la langue de la
 * page (voir README « Captures de l'app ») : 560 x 770 px.
 */
export const cardImg = (key: CardData['key'], lang: Lang) => `/img/cards/${key}-${lang}.webp`;

export const CARDS: CardData[] = [
  { key: 'common', aircraft: 'Airbus A320', color: 'var(--c-rarity-common)' },
  { key: 'frequent', aircraft: 'Boeing 747-400', color: 'var(--c-rarity-frequent)' },
  { key: 'rare', aircraft: 'Airbus A300-600', color: 'var(--c-rarity-rare)' },
  { key: 'epic', aircraft: 'Aérospatiale AS332 Super Puma', color: 'var(--c-rarity-epic)' },
  { key: 'legendary', aircraft: 'Dassault Rafale', color: 'var(--c-rarity-legendary)' },
];

export const HOME = {
  fr: {
    title: 'Scanne le ciel, capture chaque avion',
    description:
      "ScanHorizon identifie les avions que tu vises avec ton téléphone grâce aux données de vol en direct, puis ajoute leur carte à ton hangar. Gratuit sur iPhone et Android.",
    nav: { collection: 'Collection', clans: 'Clans', business: 'Business Class', help: 'Aide', download: 'Télécharger' },
    hero: {
      h1: 'Scanne le ciel, capture chaque avion.',
      lead: "Vise un avion avec ton téléphone, en vol ou au sol. L'app le reconnaît grâce à ta position, ta boussole et le trafic aérien en direct, puis ajoute sa carte à ton Hangar.",
      counterLabel: 'avions scannés par les joueurs',
      board: { live: 'En direct' },
      rating: "4,9 sur l'App Store",
      ratingCount: '44 notes',
      shotAlt:
        "La page scan de l'app : le viseur au centre de l'image de la caméra, le mini-radar en bas à gauche, le sélecteur de distance et le bouton Scanner la cible.",
      demo: {
        label:
          "Démo du scanner : le ciel au-dessus de toi, avec les avions qui passent. Touche un avion, ou le bouton Scan, pour le scanner.",
        scan: "Scanner l'avion le plus proche du viseur",
        again: 'Scanner un autre avion',
        hint: 'Vise un avion et touche-le',
        result: 'Carte {rarity} : {aircraft}',
        caption: 'Démo : les avions qui passent au-dessus de toi.',
        compass: { n: 'N', e: 'E', s: 'S', w: 'O' },
      },
    },
    tryIt: {
      h2: 'Essaie le scan ici.',
      text: "Touche un avion dans le ciel ci-dessous. Dans l'app, c'est ta caméra qui vise : ta position, ta boussole et le trafic aérien en direct font le reste.",
    },
    steps: {
      h2: 'Comment ça marche',
      items: [
        { title: 'Vise', text: "Lève ton téléphone vers l'avion : le viseur s'affiche sur l'image de la caméra." },
        { title: 'Scanne', text: "L'app compare ta position, ton cap et les vols autour de toi pour trouver l'avion que tu vises." },
        { title: 'Collectionne', text: 'Sa carte arrive dans ton Hangar. Chaque nouveau scan du même modèle la fait progresser.' },
      ],
    },
    collection: {
      h2: "Près de 1 000 modèles d'avions à collectionner.",
      text: [
        "Chaque modèle a sa carte et sa fiche technique. Au dos, les compagnies avec lesquelles tu l'as scanné : plus de 1 700 compagnies au catalogue.",
        'Cinq raretés : un A320 est Commun, un Rafale est Légendaire.',
      ],
      shotCaption: 'Ton Hangar : chaque nouveau scan du même modèle fait monter sa carte de niveau.',
      shotAlt: "Le Hangar de l'app : une grille de cartes d'avions, de la légendaire à la commune.",
      hint: 'Glisse pour faire tourner la carte, touche-la pour la retourner.',
      rarities: { common: 'Commun', frequent: 'Fréquent', rare: 'Rare', epic: 'Épique', legendary: 'Légendaire', event: 'Événement' },
      backTitle: 'Opérateurs',
      eventBack: 'Carte Événement',
      prev: 'Carte précédente',
      next: 'Carte suivante',
      flip: 'Retourner',
      regionLabel: 'Cartes avion en 3D. Flèches gauche et droite pour changer de carte, Entrée pour la retourner.',
    },
    progression: {
      h2: 'Joue avec ton aéroport.',
      text: "Trois missions par niveau te font chercher des avions précis : un Airbus, une compagnie donnée, plusieurs scans dans la même journée. Termine-les pour passer au niveau suivant et débloquer un nouvel outil.",
      shotCaption: 'La Tour : tes missions du niveau en cours.',
      shotAlt: "La Tour de l'app : la barre de niveau et les trois missions en cours.",
      unlocks: [
        { level: 2, label: 'Le Hangar' },
        { level: 3, label: 'Le choix de la distance' },
        { level: 4, label: 'Les Boosts' },
        { level: 5, label: 'Le HUD personnalisable' },
      ],
      levelWord: 'Niveau',
      weekly: 'Chaque semaine, un défi se joue en équipes.',
    },
    clans: {
      h2: 'Un clan par aéroport.',
      text: "Chaque aéroport a son clan. Les scans de ses membres lui rapportent des points, et les clans sont classés entre eux. Un chat permet de discuter avec les autres membres.",
      globeLabel: "Globe des aéroports, comme dans l'app : des pastilles d'aéroports et des avions sur leurs routes. Flèches gauche et droite pour le faire tourner.",
      globeHint: 'Fais tourner le globe, touche un aéroport pour voir son nom.',
    },
    features: {
      h2: "Aussi dans l'app",
      items: [
        { title: 'Vision nocturne', text: 'Le viseur passe en vert, comme des jumelles de nuit, pour scanner une fois le soleil couché.' },
        { title: 'Historique et séries', text: "Tous tes scans restent dans ton historique, avec le nombre de jours d'affilée où tu as scanné." },
        { title: 'Bilan mensuel', text: 'À la fin du mois, un résumé de tes scans, à partager.' },
        { title: 'Profil', text: "Le nombre d'avions, de compagnies et de pays que tu as scannés, et ton record sur une journée." },
        { title: 'Parrainage', text: 'Invite des amis avec ton code : chaque parrainage complété te rapporte un cadeau.' },
        { title: 'Cinq langues', text: 'Français, anglais, espagnol, portugais et allemand.' },
      ],
    },
    reviews: {
      h2: 'Ce que disent les joueurs',
      items: [
        {
          quote:
            "Durant des années j’ai cherché un moyen de noter les modèles d’aéronefs que j’aperçois et ScanHorizon est extrêmement proche de la vision que j’avais, sous une optique épurée et design.",
          author: 'ENES INC.',
          date: 'mai 2026',
        },
        {
          quote:
            "Une appli pour les amateurs d’avion mais pas que, un plaisir de collectionner les cartes, et quelle joie de scanner une légendaire !!",
          author: 'ibdo99',
          date: 'sept. 2026',
        },
        {
          quote:
            "Une appli vraiment cool que ce soit pour decouvrir le monde des avions ou meme juste s’amuser a regarder ce qui nous survole, prise en main vraiment simple et intuitive et les defis sont vraiment bien avec une difficulté croissante",
          author: 'eln1_filtration',
          date: 'nov. 2026',
        },
      ],
      source: 'avis App Store',
      founders: {
        quote:
          "ScanHorizon, c'est nous deux : Melen et Paulin, passionnés d'aviation. Au départ, on voulait juste savoir quel avion passait au-dessus de nous ; on en a fait un jeu. On lit tous vos avis, on répond à chacun, et l'app s'améliore presque chaque semaine. Une idée, un bug ? Écris-nous.",
        sign: 'Melen et Paulin, fondateurs de ScanHorizon',
      },
    },
    business: {
      h2: 'Business Class',
      lead: "L'abonnement de l'app, pour ceux qui scannent souvent.",
      items: [
        'Scans illimités, sans publicité',
        'Portée de scan doublée',
        'Boosts de portée offerts chaque jour',
        'Lentilles Rareté offertes chaque semaine',
        'Avatar exclusif et récompenses de série premium',
      ],
      note: "Prix affiché dans l'app, selon ton pays.",
      card: {
        flip: 'Carte Business Class : touche-la pour la retourner',
        memberLabel: 'NOM MEMBRE',
        memberName: 'TON PSEUDO',
        statusLabel: 'STATUT',
        benefitsTitle: 'AVANTAGES BUSINESS CLASS',
        hint: 'Touche la carte pour la retourner.',
      },
    },
    cta: {
      h2: 'Télécharge ScanHorizon.',
      text: 'Gratuit, avec achats intégrés, sur iPhone et Android. En français, anglais, espagnol, portugais et allemand.',
      qr: 'Scanne ce code avec ton téléphone pour ouvrir le bon store.',
    },
  },
  en: {
    title: 'Scan the sky, unlock every aircraft',
    description:
      'ScanHorizon identifies the aircraft you point your phone at using live flight data, then adds its card to your hangar. Free on iPhone and Android.',
    nav: { collection: 'Collection', clans: 'Clans', business: 'Business Class', help: 'Help', download: 'Download' },
    hero: {
      h1: 'Scan the sky, unlock every aircraft.',
      lead: 'Aim your phone at an aircraft, in the air or on the ground. The app recognises it from your position, your compass and live air traffic, then adds its card to your Hangar.',
      counterLabel: 'aircraft scanned by players',
      board: { live: 'Live' },
      rating: '4.9 on the App Store',
      ratingCount: '44 ratings',
      shotAlt:
        "The app's scan page: the reticle in the middle of the camera image, the mini radar bottom left, the distance selector and the Scan target button.",
      demo: {
        label: 'Scanner demo: the sky above you, with aircraft passing over. Tap an aircraft, or the Scan button, to scan it.',
        scan: 'Scan the aircraft closest to the reticle',
        again: 'Scan another aircraft',
        hint: 'Aim at an aircraft and tap it',
        result: '{rarity} card: {aircraft}',
        caption: 'Demo: the aircraft flying over you.',
        compass: { n: 'N', e: 'E', s: 'S', w: 'W' },
      },
    },
    tryIt: {
      h2: 'Try the scan here.',
      text: 'Tap an aircraft in the sky below. In the app, your camera does the aiming: your position, your compass and live air traffic do the rest.',
    },
    steps: {
      h2: 'How it works',
      items: [
        { title: 'Aim', text: 'Raise your phone towards the aircraft: the viewfinder appears over the camera image.' },
        { title: 'Scan', text: 'The app compares your position, your heading and the flights around you to find the aircraft you are aiming at.' },
        { title: 'Collect', text: 'Its card lands in your Hangar. Every new scan of the same model moves it towards the next level.' },
      ],
    },
    collection: {
      h2: 'Nearly 1,000 aircraft models to collect.',
      text: [
        'Every model has its card and spec sheet. On the back, the airlines you scanned it with: more than 1,700 airlines in the catalogue.',
        'Five rarities: an A320 is Common, a Rafale is Legendary.',
      ],
      shotCaption: 'Your Hangar: every new scan of the same model levels its card up.',
      shotAlt: "The app's Hangar: a grid of aircraft cards, from legendary to common.",
      hint: 'Drag to spin the card, tap it to flip it.',
      rarities: { common: 'Common', frequent: 'Frequent', rare: 'Rare', epic: 'Epic', legendary: 'Legendary', event: 'Event' },
      backTitle: 'Operators',
      eventBack: 'Event card',
      prev: 'Previous card',
      next: 'Next card',
      flip: 'Flip',
      regionLabel: 'Aircraft cards in 3D. Left and right arrows to change card, Enter to flip it.',
    },
    progression: {
      h2: 'Play with your airport.',
      text: 'Three missions per level send you looking for specific aircraft: an Airbus, a given airline, several scans on the same day. Finish them to reach the next level and unlock a new tool.',
      shotCaption: 'The Tower: your missions for the current level.',
      shotAlt: "The app's Tower: the level bar and the three current missions.",
      unlocks: [
        { level: 2, label: 'The Hangar' },
        { level: 3, label: 'Distance selector' },
        { level: 4, label: 'Boosts' },
        { level: 5, label: 'Custom HUD' },
      ],
      levelWord: 'Level',
      weekly: 'Every week, a challenge played in teams.',
    },
    clans: {
      h2: 'One clan per airport.',
      text: "Every airport has a clan. Its members' scans earn it points, and clans are ranked against each other. A chat lets members talk to each other.",
      globeLabel: 'Airport globe, as in the app: airport pins and aircraft on their routes. Left and right arrows to spin it.',
      globeHint: 'Spin the globe, tap an airport to see its name.',
    },
    features: {
      h2: 'Also in the app',
      items: [
        { title: 'Night vision', text: 'The viewfinder turns green, like night goggles, so you can scan after sunset.' },
        { title: 'History and streaks', text: 'All your scans stay in your history, with the number of days in a row you scanned.' },
        { title: 'Monthly review', text: 'At the end of each month, a summary of your scans to share.' },
        { title: 'Profile', text: 'How many aircraft, airlines and countries you have scanned, and your best day.' },
        { title: 'Referrals', text: 'Invite friends with your code: each completed referral earns you a gift.' },
        { title: 'Five languages', text: 'English, French, Spanish, Portuguese and German.' },
      ],
    },
    reviews: {
      h2: 'What players say',
      items: [
        {
          quote:
            'For years I looked for a way to log the aircraft models I spot, and ScanHorizon is extremely close to what I had in mind, with a clean, well-designed look.',
          author: 'ENES INC.',
          date: 'May 2026',
        },
        {
          quote:
            'An app for plane fans and more: collecting the cards is a pleasure, and what a joy to scan a legendary!!',
          author: 'ibdo99',
          date: 'Sept. 2026',
        },
        {
          quote:
            'A really cool app, whether to discover the world of aircraft or just to have fun looking at what flies over us. Really simple and intuitive, and the challenges get harder step by step.',
          author: 'eln1_filtration',
          date: 'Nov. 2026',
        },
      ],
      source: 'App Store review, translated from French',
      founders: {
        quote:
          "ScanHorizon is the two of us: Melen and Paulin, aviation fans. At first we just wanted to know which aircraft was flying over us; we turned it into a game. We read every review, we answer each one, and the app gets better almost every week. An idea, a bug? Write to us.",
        sign: 'Melen and Paulin, founders of ScanHorizon',
      },
    },
    business: {
      h2: 'Business Class',
      lead: 'The app subscription, for people who scan often.',
      items: [
        'Unlimited scans, no ads',
        'Double scan range',
        'Free range boosts every day',
        'Free Rarity Lenses every week',
        'Exclusive avatar and premium streak rewards',
      ],
      note: 'Price shown in the app, depending on your country.',
      card: {
        flip: 'Business Class card: tap it to flip it',
        memberLabel: 'MEMBER NAME',
        memberName: 'YOUR NAME',
        statusLabel: 'STATUS',
        benefitsTitle: 'BUSINESS CLASS BENEFITS',
        hint: 'Tap the card to flip it.',
      },
    },
    cta: {
      h2: 'Download ScanHorizon.',
      text: 'Free, with in-app purchases, on iPhone and Android. In English, French, Spanish, Portuguese and German.',
      qr: 'Scan this code with your phone to open the right store.',
    },
  },
} satisfies Record<Lang, unknown>;
