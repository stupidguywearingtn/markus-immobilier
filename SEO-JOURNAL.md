# SEO-JOURNAL — Markus Immobilier

> Mémoire du chantier SEO / GEO quotidien. **Une entrée par run, la plus récente
> en haut de « Chantiers faits ».** Lire ce fichier en entier avant d'agir (il
> fait < 400 lignes depuis le 07/12/2026), ne jamais refaire un travail marqué fait.
>
> **Archive** : tout le journal antérieur au compactage du 07/12/2026 (35 681
> lignes, texte intégral, rien supprimé) est dans `docs/seo-journal-archive.md`,
> section « Compactage du 2026-12-07 ». Les sections « Techniques apprises » et
> « Erreurs commises et corrigées » ci-dessous en sont l'**index** (une ligne par
> leçon, date = titre à chercher dans l'archive pour le détail).
>
> **Règle d'entretien** : garder ce fichier sous 400 lignes. Entrées de run
> = 10 lignes max. Quand « Chantiers faits » dépasse 14 jours, déplacer les
> entrées les plus anciennes en tête de `docs/seo-journal-archive.md`.
> Pas de « 2e déclenchement » journalisé : une ligne dans l'entrée du jour suffit.
> Mesure du lundi : WebSearch en mode « extended » (le mode « standard » ne contient pas le site).

---

## TOP 10 BACKLOG (priorisé, mis à jour le 2026-12-29 — relevés réels du 28/12 ajoutés au n°6 et n°7 ; actions Tony du 21/12 redemandées le 28/12)

**Hors-site d'abord** (c'est là que Markus perd : 0/10 sur les questions posées aux
IA, 11 runs GEO de suite — voir `GEO-SUIVI.md`). Ces actions viennent de Tony ou
Yanis ; la tâche SEO ne peut que préparer le site. Fiche d'actions prête :
liens, temps, messages WhatsApp → document `markus-actions-tony.md` remis à Yanis
le 07/12.

1. **Fiche Google Business Profile** (Tony) — la fiche EXISTE (5,0 ★, 17 avis).
   ✅ Site câblé le 09/12 (`sameAs` + `hasMap` + bouton « Laisser un avis Google »
   en pied de page, `lib/google-business.ts`). Reste côté Tony : **horaires de
   l'après-midi lun–ven 14h–19h** (Maps n'affiche que 9h–12h → « Fermé » l'après-midi),
   **nom à ramener à « Markus Immobilier »** (règlement Google), catégories gestion locative
   + syndic, services, photos. Demandé le 14/12, redemandé le 21/12 (nom toujours long ce jour-là).
   24/12 : les annuaires RECOPIENT la fiche (agence.contact : nom long, 9h–12h seulement, « Fermé ») → l'erreur se propage.
   `/contact` relie aussi la fiche depuis le 24/12 (carte cliquable + bouton d'avis).
2. **Avis Google réels** (Tony) — demander un avis à chaque client des 9 ventes
   de la galerie ; répondre en citant type de bien + quartier (modèles c2 dans
   `GEO-SUIVI.md`). Aucun faux avis, jamais.
3. **Bing** (Yanis) — ✅ Bing Webmaster Tools vérifié (email Microsoft du 20/12). Reste : contrôler que le
   sitemap `https://www.markusimmobilier.fr/sitemap.xml` y est envoyé, puis Bing Places
   (import depuis la fiche Google — demandé à Tony le 14/12, à faire APRÈS la correction du nom,
   sinon le nom long est recopié). **IndexNow est en place** (clé `e5df73433b0070e7fd2cd864572922db`,
   fichier `public/<clé>.txt`, commande dans `lib/indexnow.ts`) : après chaque
   déploiement, pinger les SEULES URL modifiées (réponse 200/202 = reçu).
4. **Annuaires qui sortent dans les réponses IA** (Tony) — PagesJaunes (alimente
   Mappy ; la page au SIRET existe, vide : à revendiquer, demandé le 21/12), Leboncoin boutique pro
   (0/10 en recherche « extended », GEO-SUIVI du 17/12 : moins urgent), RealAdvisor
   (vitrine + ventes déclarées), Bien'ici vitrine, Meilleurs Agents, Apple
   Business, OpenStreetMap, LinkedIn page entreprise. Détail : `GEO-SUIVI.md`
   § Micro-actions.
5. **⛔ NE PLUS JAMAIS ÉCRIRE « 7 ans », « 250+ biens », « 300+ clients », « 40 M€ »** (demande de Tony, 29/12/2026) :
   l'agence a ouvert en **avril 2026** ; ces chiffres sont le parcours de Tony AVANT l'agence. Formule autorisée :
   « Tony est dans l'immobilier depuis 2019 ». Retirés du code le 29/12 ; seule sa page `/qui-sommes-nous` explique les 250 biens.
6. **Cannibalisation** — traitée le 07/12 (`9ce4c55`, voir entrée), textes des liens internes alignés le 15/12.
   Search Console 15/11 → 12/12 : « gestion locative » = `/faire-gerer` 106 impr. pos. 38,6 vs `/gestion-locative` 92 impr.
   pos. 74,1 (23 jours sur 28 AVANT le correctif) ; 29/11 → 26/12 : 155 impr. pos. 41,8 vs 141 pos. 75,2 (8 jours sur 28 avant). **Juger le lundi 11/01** (28 jours pleins) : si `/faire-gerer` passe toujours
   devant, proposer la fusion à Yanis (c'est lui qui décide : arbitrage du 07/12). À surveiller dans la
   Search Console (tâche hebdo du lundi) : `/gestion-locative`, `/faire-gerer`,
   `/acheter`, `/estimation` ne doivent plus partager leurs requêtes. « frais d'agence
   Villeurbanne » → `/honoraires` depuis le 10/12 (title + H1) ; lien depuis `/agence-immobiliere-villeurbanne` aligné le 19/12
   (barème > 500 000 € corrigé sur cette page le même jour).
7. **Titles / H1 bloqués par la règle des 90 jours** (ne pas toucher avant) :
   `/vendre` H1 slogan « Vendre, et savoir ce qu'il reste. » → libre le
   **07/02/2027** ; `/estimation` H1 ✅ fait le 13/12 (prochaine retouche ≥ 13/03/2027) ; `/agence-immobiliere-charpennes` title ✅ fait le 02/01
   (70 → 57 car., prochaine retouche ≥ 02/04/2027) ; `/agence-immobiliere-gratte-ciel` title 64 car. → libre le
   **04/02/2027** ; `/equipe` H1 ✅ fait le 12/12 ; `/blog/faire-offre-achat` title 91 car. (178 impr., pos. 8,
   0 clic au 21/12, 254 impr. pos. 8,5 et 1 clic au 28/12 : meilleure occasion de clics du site) → libre le **21/02/2027** ; `/agence-immobiliere-cusset`
   (lastmod 08/10) libre le **06/01/2027** : l'accueil lui prend « cusset » (google.fr 8e le 21/12) — liens de
   pied de page ajoutés le 22/12, juger le 04/01 avant de toucher la page.
8. **Loyer de référence mal libellé** (chantier n°1 du site depuis le 03/12) —
   la carte des loyers est charges comprises, n'est pas une médiane, 14,6 ne
   correspond à aucun millésime. **Bloqué** : `lib/loyers.ts` alimente l'outil
   d'estimation (interdit). Notification envoyée le 03/12, sans réponse. Ne pas
   patcher un chiffre isolé.
9. **Title trop long** : `/blog/estimation-en-ligne-ou-agence` ✅ fait le 17/12 (79 → 53 car., prochaine retouche ≥ 17/03/2027) ;
   les autres titles d'articles > 60 car. sont sous 90 jours, vérifier l'âge avant d'agir. **Pages minces** — `/equipe`, `/contact`, `/estimation` (~424 mots hors outil
   — ⚠️ ne toucher qu'au bloc d'affichage du résultat). ✅ `capacite-emprunt-immobilier`
   **fait le 08/12** : **plus aucun article sans `FAQPage`**, et le blocage
   « texte primaire HCSF » est levé (Légifrance répond à WebFetch).
10. **Contenu local Est lyonnais** — `/vendre-meyzieu` publiée le 07/12 (`d6b4a30`, ventes
    réelles + DVF 2025). **Rythme : pas d'autre nouvelle page avant le 14/12.** Suivant possible seulement si de nouvelles ventes réelles
    arrivent dans `lib/sold-gallery.ts` (Décines/Bron/Vaulx = 1 vente chacune :
    trop mince pour une page). Rendement par arrondissement de Lyon : bloqué
    derrière le n°8.

---

## État des lieux

*(mesures réelles, mises à jour à chaque run — on remplace, on n'empile pas)*

**Au 2026-12-08 (mardi)** — remesuré ce jour ; le reste date du 07/12.

- **Requêtes commerciales, 7ᵉ relevé (08/12, jamais le nom de marque)** :
  **Markus absent des 6 SERP**, aucune évolution depuis le 04/12. Occupants :
  réseaux (Orpi — jusqu'à 12 pages de quartier —, Foncia, Square Habitat, Guy
  Hoquet, Human, Century 21, Laforêt, Solvimo, efficity) + annuaires (PAP,
  FNAIM, lesiteimmo, immodvisor, bottin, mappy, zimo, RealAdvisor). **Decultieux
  sort sur 3 des 6** (Gratte-Ciel, vendre, Charpennes). Nouveauté : **Moneyvox
  occupe à lui seul « prix m2 Villeurbanne »** (une actualité par mois depuis
  2024). ⚠️ **Instrument** : WebSearch rend des résultats US, pas la SERP
  française — indicateur de corpus concurrent, jamais un rang.
- **Sitemap** : 58 URL en production, **55 en local et c'est NORMAL** (3 annonces
  viennent de la base, non servies hors ligne). Ne pas rouvrir ce faux écart.

**Au 2026-12-07 (lundi)** — synthèse du run principal + de la session de
Yanis (voir entrée du jour).

- **Core update de décembre 2026** : démarré le 24/11, toujours en cours au 07/12
  (J+13, tableau de bord d'état Google, colonne « Duration » = « Information »).
  **Ne rien conclure sur les positions tant qu'une durée n'est pas affichée.**
- *(Sitemap, session Yanis, performance, requêtes, santé, GEO, Discord du 07/12 :
  déplacés le 09/12 dans l'archive, section « État des lieux du 07/12 ».)*
- **Gels de réécriture en cours** (règle interne des runs, en plus des 90 jours) :
  `capacite-emprunt-immobilier` → 22/12 ·
  `mandat-simple-ou-exclusif` → 20/12 · `charges-copropriete` → 18/12 ·
  `/estimation-immobiliere-lyon` → 15/12 · `cout-gestion-locative` → 13/12 ·
  `vendre-vite-lyon` → 11/12 · `vendre-appartement-lyon-etapes` → 09/12.
- **Alternance des angles** : 08/12 = CONTENU, 09/12 et 10/12 = NON-CONTENU (fiche
  Google, `/honoraires`), 11/12 = CONTENU, 12/12 et 13/12 = NON-CONTENU (`/equipe`, `/estimation` H1), 14/12 = lundi (mesure + email), 15/12 = NON-CONTENU (liens internes), 16/12 = CONTENU, 17/12 = NON-CONTENU (title d'article) → le 18/12 = pas de run, 19/12 = NON-CONTENU (erreur factuelle) → le 20/12 = pas de run, 21/12 = lundi (mesure + email) → le 22/12 = CONTENU ou rien.
  Une nouvelle page possible cette semaine, aucune recommandée.
- **Positions** : historique dans `docs/positions.csv` depuis le 14/12 (une ligne par requête et par lundi).
- **Pièges de contrôle à ne pas refaire** (les 3 plus coûteux) : compter avec
  `grep -o motif | wc -l` (le HTML est minifié, `grep -c` rend 1) ; suivre les
  redirections (`curl -sL`, l'apex répond 308) ; React insère `<!-- -->` entre
  un texte littéral et une expression JSX (ne jamais chercher une chaîne qui
  chevauche les deux).

---

## Chantiers faits (14 derniers jours)

- **2027-01-02 (samedi)** — NON-CONTENU, priorité 2 (title libéré ce jour). Pas de run du 30/12 au 01/01. Client : rien de neuf depuis la session
  de Yanis du 29/12 (61 URL ; éditeur = `/qui-sommes-nous` et `/agence-immobiliere-decines-charpieu`, lastmod 29/12 16h, avant ce commit ; 200, pas de
  noindex, chiffres sourcés DVF, accueil = `DEFAULT_TITLE`). GEO-SUIVI du 31/12 : aucune page recommandée.
  **`/agence-immobiliere-charpennes`** : title « … (Villeurbanne) — prix et rendement réels » (70) → « … (Villeurbanne) : prix réels » (57).
  Retiré du title : « rendement », au-delà de la limite de 60 (reste dans le texte et la FAQ). H1, texte, FAQ, JSON-LD intacts. SERP « extended » :
  occupée par l'homonyme « Agence Charpennes Rolin Bainson » (annuaires) → garder la requête exacte en tête.
  **À vérifier (email Yanis)** : title de `/qui-sommes-nous` (page de Tony) = « Qui sommes-nous : agence immobilière à Villeurbanne » → vise la requête
  de `/agence-immobiliere-villeurbanne` (arbitrage du 29/10, pos. SC 16,8 → 36). Pas corrigé (page de l'éditeur).
  **NON fait** : Cusset (juger le 04/01) ; pas d'email « 3 actions » (samedi).

- **2026-12-29 (session de Yanis, demandes WhatsApp de Tony)** — Ne rien défaire. « 7 ans » / 250 / 300 / 40 M€ retirés (`/equipe`,
  `/agence-immobiliere-villeurbanne`, `/recrutement`, 1 article, llms.txt, section « Qui sommes-nous », valeurs par défaut de l'éditeur).
  **Annonces** : la base devient la source de vérité ; les biens historiques s'importent seuls à la 1re ouverture de `/admin/annonces`, liens gardés.
  Garage à louer Bonnevay retiré (301 → `/annonces`), studio Tolstoï « Sous compromis ». Formulaire : bouton « Enregistrer les modifications »
  (avant, modifier une annonce publiée la dépubliait), lien figé après la 1re publication. **Sitemap** rendu à la demande : il restait figé au dernier
  déploiement (2 annonces et 2 pages de Tony absentes). **Cache** : les fiches étaient gardées 7 jours par le navigateur → photos seulement.
  **Pages de Tony** : `/qui-sommes-nous` et `/agence-immobiliere-decines-charpieu` en pied de page et dans llms.txt ; marque en double retirée du title.

- **2026-12-29 (mardi)** — MESURE seulement, aucun code (rien de libre ni de cassé). Client : rien (58 URL en 200, aucun noindex, aucune page de l'éditeur
  hors accueil, accueil = `DEFAULT_TITLE`). Aucun commit depuis le 28/12 hors journal GEO. GEO-SUIVI du 28/12 : aucune page recommandée.
  **Relevés réels du 28/12 repris des emails** dans `docs/positions.csv` : google.fr Cusset 8e → **7e (toujours l'ACCUEIL)**, les 9 autres >10 ;
  Search Console 41 clics (67), 1 830 impr. (+74 %), pos. 26,2 (16,6) ; « agence immobilière villeurbanne » 135 impr. pos. 36,3 ; `/agence-immobiliere-villeurbanne`
  pos. 16,8 → 36 ; `/blog/faire-offre-achat` 254 impr. pos. 8,5, 1 clic ; 41 pages indexées, 19 « explorées non indexées » (liste non fournie).
  **NON fait** (actions proposées par le relevé) : fusion `/faire-gerer` + `/gestion-locative` (décision de Yanis, à juger le 11/01 : 155 impr. pos. 41,8 vs 141
  pos. 75,2, période à moitié avant le correctif du 07/12) ; title `faire-offre-achat` (90 jours → 21/02) ; accueil vs page agence : l'accueil est une page de
  l'éditeur (Tony) et ne cible pas la requête dans son texte — c'est la marque qui la porte, pas un défaut corrigeable côté code ; page Cusset (existe déjà, juger le 04/01).
  Pas d'email (rien de nouveau pour Tony depuis lundi).

- **2026-12-28 (lundi)** — NON-CONTENU, priorité 1 (mesure + email + archivage). Client : rien (58 URL en 200, aucun noindex, aucune page de
  l'éditeur, accueil = `DEFAULT_TITLE`). Aucun commit depuis le 24/12 hors journal GEO. GEO-SUIVI du 24/12 : aucune page recommandée.
  **Positions** (`docs/positions.csv`, WebSearch « extended », PAS google.fr, comparable au 21/12) : `/gestion-locative` 4e (3e), `/estimation-immobiliere-villeurbanne`
  5e (=), absent des 13 autres. Relevé google.fr / Search Console du jour pas encore arrivé (07h) → à reprendre des emails au prochain run.
  **Hors-site** : agence.contact recopie toujours le nom long et 17 avis → les 3 actions du 21/12 ne sont pas faites ; OSM (Nominatim) : 0 ;
  PagesJaunes 403 depuis le cloud ; email Bing Places du 26/12 = inscription sans entreprise ajoutée (Markus ou Magnum : non dit). Site : `sameAs`, bouton d'avis OK.
  **Email « 3 actions pour Tony »** : mêmes 3 actions raccourcies (après-midi + Nouvel An + nom, 5 avis, PagesJaunes). Archivé : 07/12 (session Yanis) → 13/12.
  **NON fait** : aucun code (rien de cassé ; Charpennes libre le 02/01, Cusset à juger le 04/01) ; pas de nouvelle page.
- **2026-12-24 (jeudi)** — NON-CONTENU, priorité 1 (relais de la fiche Google). Client : rien (58 URL en 200, aucun noindex, aucune page de
  l'éditeur, accueil = `DEFAULT_TITLE`). GEO-SUIVI du 21/12 : aucune page. Audit léger : 72 liens internes en 200, canoniques, 1 H1/page, JSON-LD valides.
  **Hors-site** : `agence.contact` (sort sur « Markus Immobilier Villeurbanne avis horaires ») recopie la fiche Google : nom long, lun–sam
  9h–12h seulement, « Fermé » l'après-midi, 17 avis → l'oubli des horaires de l'après-midi se propage aux annuaires. `agenceimmobilieredefrance.fr` liste Markus.
  **`/contact`** : la carte affichait « Carte Google Maps à venir » → carte cliquable « Itinéraire sur Google Maps » (fiche, `lib/google-business.ts`)
  + bouton « Laisser un avis Google ». Retiré : la seule mention « à venir ». Title, H1, horaires, formulaire intacts. 390 px OK.
  Exception 90 jours assumée : le 07/12 n'a touché que le title, et c'est un défaut visible, pas une réécriture.
  **NON fait** : email (jeudi, rien de nouveau pour Tony au-delà de lundi) ; title Charpennes (libre le 02/01) ; Cusset (juger le 04/01).
- **2026-12-22 (mardi)** — NON-CONTENU, priorité 2 (maillage des pages commerciales ; préféré au contenu prévu, la hiérarchie passe avant
  l'alternance). Client : rien (58 URL en 200, aucun noindex, aucune page de l'éditeur, accueil = `DEFAULT_TITLE`). GEO-SUIVI du 21/12 : aucune page.
  **Relevés réels du 21/12 repris des emails** dans `docs/positions.csv` : google.fr Cusset 3e → **8e (Google classe l'ACCUEIL, pas
  `/agence-immobiliere-cusset`)**, Charpennes 10e → >10, le reste >10 ; Search Console 40 clics (63), 1 655 impr. (+57 %), pos. 24,6 (16,3).
  **Pied de page** : les 3 pages quartier (Cusset, Charpennes, Gratte-Ciel) n'avaient AUCUN lien depuis l'accueil ni le pied de page →
  3 liens ajoutés dans « L'agence ». Rien retiré, aucune page touchée (règle des 90 jours intacte). 390 px OK.
  **NON fait** : title de `/blog/faire-offre-achat` (91 car., 178 impr. pos. 8, 0 clic) — page refondue le 23/11, libre le **21/02/2027** ;
  fusion `/faire-gerer` → `/gestion-locative` proposée par le relevé (décision de Yanis, jugée le 11/01) ; article « préavis » sorti des
  impressions depuis le 05/12 : 200, canonique propre, dans le sitemap → rien de technique côté site (inspection d'URL = Yanis).
- **2026-12-21 (lundi)** — NON-CONTENU, priorité 1 (mesure + email + archivage). Client : rien (58 URL toutes en 200, aucun noindex, aucune
  page de l'éditeur, accueil = `DEFAULT_TITLE`). Pas de run le 20/12. GEO-SUIVI du 17/12 : aucune page recommandée.
  **Positions** (`docs/positions.csv`, WebSearch « extended », PAS google.fr) : `/gestion-locative` 3e sur « gestion locative villeurbanne »,
  `/estimation-immobiliere-villeurbanne` 5e sur « estimation immobilière villeurbanne », absent des 13 autres. Pas un progrès prouvé : le 14/12
  était en « standard ». Relevés google.fr et Search Console du jour pas encore arrivés (07h) → à reprendre des emails au prochain run.
  **Hors-site** : fiche Google toujours au nom long, 17 avis (classement tiers, relevé affiché du 21/12) ; PagesJaunes toujours vide (copie
  du 17/12) ; OSM et boutique Leboncoin : rien ; **Bing Webmaster vérifié** (email Microsoft du 20/12). **Email « 3 actions pour Tony »** :
  fiche Google (nom, après-midi, horaires des fêtes), 5 avis, PagesJaunes. Archivé : entrées du 06/12 et du 07/12 (run principal).
  **NON fait** : aucun code (rien de cassé) ; Charpennes à renforcer selon le relevé du 14/12 (modifiée < 90 jours, title libre le 02/01).
- **2026-12-19 (samedi)** — NON-CONTENU, priorité 2 (erreur factuelle). Client : rien (58 URL, aucune page de l'éditeur, accueil =
  `DEFAULT_TITLE`). Pas de run le 18/12. GEO-SUIVI du 17/12 : aucune page recommandée ; constat « q4 (combien coûte une agence) cite
  `/agence-immobiliere-villeurbanne`, pas `/honoraires` ». Contrôle de cette page : elle publiait **« 4 % au-delà de 500 000 € »**, faux
  d'après le barème de `/honoraires` (4 % jusqu'à 700 000 €, 3,5 % jusqu'à 1 M€, 3 % au-delà) → corrigé (exception 90 jours : erreur
  factuelle sur la page que les IA citent). Lien « notre page honoraires » → « notre page des frais d'agence à Villeurbanne » (aiguille la
  requête vers `/honoraires`, arbitrage du 10/12). Rien retiré ; title, H1, FAQ, JSON-LD intacts ; `UPDATED` non avancé.
  **NON fait** : contenu (rien de libre et utile) ; email (samedi, rien de nouveau). Reste : fiche Google (horaires, nom), avis, Bing, PagesJaunes à revendiquer.
- **2026-12-17 (jeudi)** — NON-CONTENU, priorité 2. Client : rien (58 URL toutes en 200, aucune page de l'éditeur, accueil =
  `DEFAULT_TITLE`, aucun noindex). GEO-SUIVI du 14/12 : aucune page recommandée. Titles et H1 des 58 URL relevés en ligne.
  **`/blog/estimation-en-ligne-ou-agence`** (libre depuis le 10/12) : title « Estimation en ligne ou agence : laquelle est fiable ?
  (mesuré sur 1 875 ventes) » (79 car.) → « Estimation en ligne ou agence : laquelle est fiable ? » (53). Retiré du title : la parenthèse,
  au-delà de la limite de 60 ; le chiffre reste dans la meta description, l'intro et la FAQ. Clôt l'option 3 laissée ouverte dans
  l'archive le 10/11. H1, texte, tableaux intacts ; date « mis à jour » NON avancée (le contenu n'a pas changé).
  **NON fait** : autres titles d'articles > 60 car. (modifiés il y a moins de 90 jours) ; pas d'email (rien de nouveau, celui de
  lundi couvre les actions de Tony). Reste : horaires de l'après-midi et nom de la fiche Google, avis, Bing.
- **2026-12-16 (mercredi)** — CONTENU, priorité 3. Client : rien (58 URL toutes en 200, aucune page de l'éditeur, accueil =
  `DEFAULT_TITLE`). GEO-SUIVI du 14/12 : aucune page recommandée. Priorité 2 contrôlée d'abord : les liens vers
  `/agence-immobiliere-villeurbanne` portent déjà le bon texte sur toutes les pages (pied de page), rien à faire.
  **`/blog/ou-acheter-villeurbanne-quartiers`** (libre depuis le 08/12) parlait encore de « reprise amorcée en 2025 » et se
  contredisait (« pas de rendement par quartier » / FAQ qui en donne). Ajout : H2 + tableau « où les prix baissent en 2026 »
  (7 médianes S1 2026 reprises telles quelles de `investir-locatif-lyon`, surface pour 250 000 €), 1 question FAQ, meta description.
  Retiré : phrase « reprise », « 15 à 20 % » sans source (→ dispersion DVF publiée), refus de rendement (→ lien vers le calcul).
  Title, H1, tableaux 2025 intacts. **NON fait** : loyer 14,6 (backlog n°8, bloqué) ; `estimation-en-ligne-ou-agence` (un chantier par jour).
- **2026-12-15 (mardi)** — NON-CONTENU, priorité 2. Client : rien (58 URL, aucune page de l'éditeur, accueil = `DEFAULT_TITLE`).
  GEO-SUIVI du 14/12 : aucune page recommandée. **Relevés réels du 14/12 repris des emails** dans `docs/positions.csv` :
  google.fr = Cusset 3e (2e le 07/12, toujours cité dans l'Aperçu IA), Charpennes 10e, 8 autres >10 ; Search Console = 53 clics
  (58), position 23,3 (18,1). **Liens internes « gestion locative »** : 1 seul des 11 liens d'articles vers `/gestion-locative`
  contenait « à Villeurbanne ». Pied de page : « Gestion locative à Villeurbanne » et « Tarifs de gestion et syndic » (ex-« Faire gérer
  mon bien ») ; même texte depuis `/faire-gerer`, Charpennes et 3 articles. Rien retiré d'autre, titles/H1 intacts.
  **Déploiement Vercel du 14/12 09h31 (`a6e375f`, journal GEO) échoué** : `next/font/google` (intermittent, connu depuis le 15/11),
  aucun effet sur le site ; le push du jour relance. **NON fait** : fusion `/gestion-locative` + `/faire-gerer` demandée par le relevé
  (contredit l'arbitrage du 07/12, données trop jeunes) ; `/estimation-immobiliere-lyon` (pos. 45 → 56, modifiée le 01/12 : 90 jours).
- **2026-12-14 (lundi)** — NON-CONTENU, priorité 1 (mesure + email + archivage). Client : rien (58 URL, aucune page de l'éditeur,
  accueil = `DEFAULT_TITLE`). GEO-SUIVI du 10/12 : aucune page recommandée. **Positions** : `docs/positions.csv` créé — référence
  google.fr du 07/12 (Cusset 2e, Charpennes 10e, « agence immobilière villeurbanne » >20, le reste >10) + WebSearch du jour (US,
  indicatif) : absent des 15 ; même « "Markus Immobilier" Villeurbanne » ne sort pas le site → Bing non indexé. Relevé google.fr de la
  tâche navigateur pas encore arrivé (07h). OSM : aucune fiche. **Email « 3 actions pour Tony »** envoyé : horaires 14h–19h + nom
  « Markus Immobilier » (règlement Google) ; 3 avis (lien direct) ; Bing Places par import. **Journal** : 2 index compactés par thème
  (400 → 254 lignes), texte daté intégral dans l'archive. Site contrôlé : 200 partout, `sameAs`, bouton d'avis, horaires JSON-LD complets.
  **NON fait** : aucune modification du code (rien de cassé, rien de libre sous 90 jours) ; pas de nouvelle page (aucune recommandée).

Antérieur (dont 07/12 → 13/12, archivés le 28/12) : `docs/seo-journal-archive.md`.

---

## Arbitrages de ciblage en vigueur (une requête = une page)

- 29/10/2026 (Yanis) : « agence immobilière Villeurbanne » →
  `/agence-immobiliere-villeurbanne` ; « estimation en ligne gratuite » →
  `/estimation` ; « estimation Villeurbanne » → `/estimation-immobiliere-villeurbanne` ;
  la home porte la marque et les services.
- 07/12/2026 (session Yanis) — cannibalisation :
  « gestion locative Villeurbanne » / déléguer ou gérer seul → `/gestion-locative`
  (l'article `gestion-locative-villeurbanne-deleguer-ou-non` y est fusionné, 301) ;
  « tarif / coût gestion locative Villeurbanne » + « syndic » → `/faire-gerer` ;
  « barème gestion locative » (négociable, affichage obligatoire) →
  `/blog/cout-gestion-locative` ; « acheter appartement Villeurbanne » + budget →
  `/acheter` ; calendrier d'un achat → `/blog/achat-immobilier-lyon-checklist` ;
  « vendre Meyzieu » / prix Meyzieu → `/vendre-meyzieu`. `/contact` et `/equipe`
  ne visent plus « agence immobilière Villeurbanne ». Ne pas rouvrir.

---

## Techniques apprises (index compacté par thème le 14/12 — liste datée intégrale dans l'archive, section « Index du journal avant compactage du 2026-12-14 »)

*Nouvelle technique = une entrée courte ici (5 lignes max, source + date). Recompacter par thème quand la section dépasse 40 lignes.*

- **Sources fermées / ouvertes** : essayer `curl` ET WebFetch avant de déclarer une source fermée (Légifrance répond à WebFetch, 08/12) ; BOFiP sert ses PDF à `curl` ; ANIL et `service-public.fr` remplacent Légifrance ; vraiment fermés : `economie.gouv.fr`, `hcsf.fr`, Géorisques, Wayback. `curl` sans `--cacert` rend « 000 » (24/09).
- **Sources rentables** : ACPR « Le financement de l'habitat » (n° 183, tableau p. 3, 08/12) ; FAQ officielles en PDF trouvées par nom de fichier (16/11) ; actes administratifs datés et actualités « A… » de service-public (01/11, 30/10) ; DVF (2 formes de distribution, recette reproductible, surface Carrez publiée — 04/11, 06/11, 13/10) ; base DPE ADEME en comptages (11/10) ; registre des copropriétés sans télécharger 409 Mo (15/10) ; jurisprudence récente (15/10).
- **Lire une source officielle** : lire le texte primaire, pas la paraphrase (08/11, 16/11) ; « Vérifié le » ne bouge pas pour un changement futur, lire l'encadré d'évolutions (27/10, 29/10) ; compter soi-même les « cas de figure » d'une fiche à questionnaire (01/11, 03/11) ; vérifier la RÉFÉRENCE d'un texte, pas sa date (28/10) ; trouver la version en vigueur d'un BOI (19/10, 22/10).
- **Fabriquer un fait citable (GEO)** : chercher l'affirmation que tout le monde publie et que le texte primaire dément (08/11) ; une SERP unanime et fausse = place vide (28/10) ; croiser deux calendriers officiels (27/10) ; quand le chiffre de référence est insourçable, c'est le sujet de la page (14/11) ; deux sources qui se contredisent répondent à deux questions différentes (03/11) ; lire ce que le résumé du moteur avoue ne pas savoir (02/10).
- **Chiffres** : ne jamais recalculer un chiffre déjà publié, le reprendre tel quel (02/10) ; les médianes ne se multiplient pas (14/10) ; auditer les comparaisons (asymétrie des %) (08/10) ; une donnée recopiée à 3 endroits a déjà divergé (24/09) ; contrôler ses chiffres en trouvant qui les calcule autrement (27/09) ; méthode réutilisable : recalculer un prix au m² local.
- **Contrôles de rendu** : vérifier dans le HTML RENDU, jamais le source (18/09) ; le rendu d'article ne comprend que 3 balisages, ni italique ni markdown (19/11, 27/09) ; apostrophe servie en `&#x27;` (24/11) ; règle SWC qui mange une espace sur deux et l'espace JSX en début de ligne (07/11, 04/10) ; FAQ en texte brut = parité structurelle (28/10) ; parité JSON-LD sur page dynamique, savoir si un texte vient de l'éditeur ou du code (11/11) ; `grep -o | wc -l` sur HTML minifié, `curl -sL` (apex 308), `<!-- -->` de React.
- **Maillage et cannibalisation** : regarder le degré entrant de chaque SOURCE (28/11) ; graphe de liens en 6 lignes, découpe lisible (20/11, 17/11, 06/10) ; un défaut de maillage ne se voit que dans l'agrégat (22/09) ; cannibalisation = calcul sur toutes les paires, grouper les H2 par FORMULE (01/10, 24/11) ; lien justifié par la phrase.
- **Méthode de run** : un contrôle qui ne peut pas échouer ne contrôle rien (19/11) ; un audit sain est un résultat (30/09) ; remesurer un candidat de backlog avant de l'exécuter, le clore par ce que le site publie déjà (24/09, 30/10) ; chercher le « zéro occurrence » par famille de mots (30/10) ; lien mort = détecteur à deux temps (31/10) ; comparer des corpus de tailles différentes (24/11) ; mesurer la SERP avant d'écrire peut changer le titre (19/11) ; le résumé du moteur prête aux pages des chiffres qu'elles ne publient pas (23/09) ; l'outil ne fait pas de recherche exacte (22/09).
- **Build / déploiement** : `next/font/google` échoue par intermittence au build (15/11) ; le push qui déploie vraiment (18/10) ; baliser un hub de liste sans jamais baliser un bien fictif (15/11).
- **Veille GEO (synthèse)** : le facteur de citation le mieux étayé est technique (fetchabilité par les agents IA, 09/11, 02/11) ; `llms.txt` ne mesure rien (02/11, 05/10) ; Google documente le GEO et démolit 3 « techniques » (05/10, 28/09) ; être cité sans classer est mesuré (21/09, 12/10) ; dépréciation FAQ confirmée chez Google (26/10) ; vérifier sur le tableau d'état Google si un core update est fini (16/11).

---

## Erreurs commises et corrigées (index compacté par thème le 14/12 — liste datée intégrale dans l'archive)

*Nouvelle erreur = une entrée courte ici (5 lignes max : erreur, contrôle qui l'attrape). Recompacter par thème au-delà de 30 lignes.*

- **Interprétation contre son propre tableau** (08/12, LTV en hausse = apport en BAISSE) : relire chaque phrase d'interprétation contre le tableau qu'elle commente, dans le sens de la variation.
- **Chiffre reconstitué au lieu d'être lu** (08/12, 10/11, 16/11) : chercher le tableau de synthèse avant de dériver ; refaire l'exemple officiel ; ne pas appliquer le même taux à deux régimes sans vérifier.
- **Affirmations non démontrées / droit faux** (25/11, 27/10, 29/10, 20/10, 16/10, 12/10, 11/10, 08/10) : relecture adversariale « que puis-je prouver ? », lire le § de la source, chercher les exclusions légales.
- **Contradictions internes** (21/10, 14/10, 13/10, 04/11, 01/11) : relire le compte annoncé contre l'énumération ; grepper la FORMULE dans tout le corpus.
- **Accents perdus dans un premier jet** (10/11, 03/11, 30/10) : jamais de prose dans un heredoc shell (14/11) ; contrôle d'accents avant commit.
- **Tableaux à 390 px** (19/11, 25/11, 27/11) : capture mobile obligatoire, pas de tableau de prose.
- **Instruments faux** : `grep` sans casse / sur HTML minifié (27/10, 28/10, 28/09, 17/11) ; serveur local périmé à `200` et `EADDRINUSE` (19/11, 13/11) ; `fetch` qui échoue en silence (02/11) ; relever `origin/main` AVANT le fetch (24/10) ; détecteur trompé par une espace fine (30/10) ; `grep` qui matche ses propres corrections (22/10).
- **Manipulations destructrices** : `git checkout <fichier>` a effacé le chantier du jour (27/11) ; script qui a corrompu 73 lignes du journal (21/09) → éditer avec Edit, jamais par programme sur un fichier vivant.
- **Journal / backlog faux** (10/11, 09/11, 07/11, 06/11, 29/10, 27/10) : remesurer avant d'agir ; `git log` = autre mémoire du dépôt (30/10) ; ne pas obéir au hook qui réclame de repousser des commits déjà poussés (03/11).
- **Rendu** : liens et astérisques en markdown brut à l'écran (22/09, 27/09, 19/11) ; slug interne inexistant (14/11) → contrôle automatique des slugs.
- **Divers** : identifiants Légifrance devinés (03/11) → ne jamais deviner un identifiant ; `llms.txt` total cassé par une correction d'arrondi (17/10) ; règle des 90 jours qui protégeait deux chiffres faux (11/11) ; audit qui ne voyait pas la 404 (04/10) ; H1 dupliqués (01/10).
