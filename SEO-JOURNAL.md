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
> ⚠️ Les DEUX INDEX du bas gonflent de 2 à 4 lignes par jour : les compacter par
> thème à l'archivage du lundi 14/12 (sinon le fichier repasse au-dessus de 400).

---

## TOP 10 BACKLOG (priorisé, mis à jour le 2026-12-13)

**Hors-site d'abord** (c'est là que Markus perd : 0/10 sur les questions posées aux
IA, 11 runs GEO de suite — voir `GEO-SUIVI.md`). Ces actions viennent de Tony ou
Yanis ; la tâche SEO ne peut que préparer le site. Fiche d'actions prête :
liens, temps, messages WhatsApp → document `markus-actions-tony.md` remis à Yanis
le 07/12.

1. **Fiche Google Business Profile** (Tony) — la fiche EXISTE (5,0 ★, 17 avis).
   ✅ Site câblé le 09/12 (`sameAs` + `hasMap` + bouton « Laisser un avis Google »
   en pied de page, `lib/google-business.ts`). Reste côté Tony : **horaires de
   l'après-midi lun–ven 14h–19h** (Maps n'affiche que 9h–12h → « Fermé » l'après-midi),
   catégories gestion locative + syndic, services, photos.
2. **Avis Google réels** (Tony) — demander un avis à chaque client des 9 ventes
   de la galerie ; répondre en citant type de bien + quartier (modèles c2 dans
   `GEO-SUIVI.md`). Aucun faux avis, jamais.
3. **Bing** (Yanis) — Bing Webmaster Tools : importer depuis Google Search
   Console OU coller le code `msvalidate.01` dans la variable Vercel
   `BING_SITE_VERIFICATION` (emplacement codé le 07/12, `218a6de`, vide). Puis Bing Places
   (import depuis la fiche Google). **IndexNow est en place** (clé `e5df73433b0070e7fd2cd864572922db`,
   fichier `public/<clé>.txt`, commande dans `lib/indexnow.ts`) : après chaque
   déploiement, pinger les SEULES URL modifiées (réponse 200/202 = reçu).
4. **Annuaires qui sortent dans les réponses IA** (Tony) — PagesJaunes (alimente
   Mappy), Leboncoin boutique pro (Decultieux sort sur 6/10 questions), RealAdvisor
   (vitrine + ventes déclarées), Bien'ici vitrine, Meilleurs Agents, Apple
   Business, OpenStreetMap, LinkedIn page entreprise. Détail : `GEO-SUIVI.md`
   § Micro-actions.
5. **Accueil servi par l'éditeur SANS « Qui sommes-nous »** depuis le 30/10
   (perte des chiffres validés 7 ans / 250+ / 40 M€ / 300+). Page de Tony :
   on ne touche pas. Textes prêts à coller pour Tony dans le document du 07/12.
6. **Cannibalisation** — traitée le 07/12 (`9ce4c55`, voir entrée). À surveiller dans la
   Search Console (tâche hebdo du lundi) : `/gestion-locative`, `/faire-gerer`,
   `/acheter`, `/estimation` ne doivent plus partager leurs requêtes. « frais d'agence
   Villeurbanne » → `/honoraires` depuis le 10/12 (title + H1).
7. **Titles / H1 bloqués par la règle des 90 jours** (ne pas toucher avant) :
   `/vendre` H1 slogan « Vendre, et savoir ce qu'il reste. » → libre le
   **07/02/2027** ; `/estimation` H1 ✅ fait le 13/12 (prochaine retouche ≥ 13/03/2027) ; `/agence-immobiliere-charpennes` title 70 car. → libre le
   **02/01/2027** ; `/agence-immobiliere-gratte-ciel` title 64 car. → libre le
   **04/02/2027** ; `/equipe` H1 ✅ fait le 12/12.
8. **Loyer de référence mal libellé** (chantier n°1 du site depuis le 03/12) —
   la carte des loyers est charges comprises, n'est pas une médiane, 14,6 ne
   correspond à aucun millésime. **Bloqué** : `lib/loyers.ts` alimente l'outil
   d'estimation (interdit). Notification envoyée le 03/12, sans réponse. Ne pas
   patcher un chiffre isolé.
9. **Pages minces** — `/equipe`, `/contact`, `/estimation` (~424 mots hors outil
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
  Google, `/honoraires`), 11/12 = CONTENU, 12/12 et 13/12 = NON-CONTENU (`/equipe`, `/estimation` H1) → le 14/12 = lundi (mesure + email).
  Veille du lundi faite le 07/12 → prochaine le 14/12.
- **Pièges de contrôle à ne pas refaire** (les 3 plus coûteux) : compter avec
  `grep -o motif | wc -l` (le HTML est minifié, `grep -c` rend 1) ; suivre les
  redirections (`curl -sL`, l'apex répond 308) ; React insère `<!-- -->` entre
  un texte littéral et une expression JSX (ne jamais chercher une chaîne qui
  chevauche les deux).

---

## Chantiers faits (14 derniers jours)

- **2026-12-13 (dimanche)** — NON-CONTENU, priorité 2. Client : rien (58 URL, aucune page de l'éditeur, accueil = `DEFAULT_TITLE`).
  GEO-SUIVI du 10/12 : aucune page recommandée. **`/estimation` : H1 aligné sur son title** (90 jours atteints ce jour, arbitrage
  29/10 « estimation en ligne gratuite » → `/estimation`) : H1 « Estimez votre bien en moins de 2 minutes. » → « Estimation
  immobilière en ligne gratuite. » ; le slogan passe en `subtitle` (« Votre bien estimé en moins de 2 minutes. », motif `/equipe`).
  Rien retiré, lead, title, JSON-LD et outil (formulaire, `lib/dvf.ts`, `lib/estimation.ts`) **intacts**. Aucune autre page n'a ce H1
  (`/estimation-immobiliere-lyon` = « … à Lyon »). 390 px : pas de défilement horizontal. **NON fait** : email à Yanis (lundi 14/12 :
  horaires d'après-midi + nom de la fiche Google + positions + archivage du journal et compactage des 2 index).
- **2026-12-12 (samedi)** — NON-CONTENU, priorité 2. Client : rien (58 URL, aucune page de l'éditeur, accueil = `DEFAULT_TITLE`).
  GEO-SUIVI du 10/12 : aucune page recommandée. **`/equipe` : H1 aligné sur son title** (90 jours atteints ce jour) :
  H1 « Notre équipe. » → « Vos conseillers immobiliers à Villeurbanne. », « Notre équipe. » passe en `subtitle` (motif
  `/recrutement`). Lead slogan (« Une équipe locale, joignable… », aucune information) **retiré** et remplacé par une
  réponse directe construite depuis `getTeam()` (noms à jour si Tony modifie l'équipe) + chiffres validés (7 ans,
  87 rue Édouard Vaillant, 250+ biens). JSON-LD `teamLd` inchangé. Ne vise pas « agence immobilière Villeurbanne »
  (arbitrage du 07/12). 390 px : pas de défilement horizontal. **NON fait** : GEO-SUIVI signale que le NOM de la fiche
  Google (« … - Agence immobilière à Villeurbanne ») enfreint le règlement Google (risque de suspension) → à mettre dans
  l'email du lundi 14/12 avec les horaires d'après-midi, pas d'email séparé un samedi.
- **2026-12-11 (vendredi)** — CONTENU, priorité 2. Client : rien (58 URL, aucune page de l'éditeur, accueil = `DEFAULT_TITLE`).
  GEO-SUIVI du 10/12 : aucune page recommandée → rien à exécuter. **`/estimation-immobiliere-villeurbanne`** (requête suivie
  « estimation Villeurbanne », 90 jours atteints ce jour) répondait « combien vaut un appartement aujourd'hui » avec 2025 seul
  et laissait lire une reprise (+1,5 %), contre l'article prix qui publie −1,4 % au S1 2026 depuis le 06/11. Réponse directe,
  lead, 3 réponses FAQ, description, `llms.txt` passés au S1 2026 (3 500 €/m², 940 ventes, T2 165 000 €, T3 222 550 €), chiffres
  repris de l'article (DGFiP brut du 12/10). Repères par quartier gardés en 2025 (un semestre trop mince). Rien retiré.
  `159f6c0`, servi en ligne, sitemap `lastmod` 11/12, IndexNow 200. **NON fait** : title/H1 (déjà conformes) ; aucune autre page
  ne cite « +1,5 % » comme tendance (`grep` sur `app/`). Prochain run = NON-CONTENU ; `/equipe` H1 libre le 12/12.
- **2026-12-10 (jeudi)** — NON-CONTENU, priorité 2. Client : rien (58 URL, aucune page de l'éditeur, accueil = `DEFAULT_TITLE`).
  **`/honoraires` prend « frais d'agence Villeurbanne »** (requête suivie, aucune page ne la portait) : title
  « Nos honoraires — Barème complet » (31 car., sans requête) → « Frais d'agence à Villeurbanne : notre barème
  d'honoraires » (57) ; H1 « Nos honoraires. » → « Frais d'agence : nos honoraires. » ; lead slogan (« Aucune zone
  grise ») remplacé par une réponse directe tirée du barème (2 000–9 000 € au forfait, puis 6 → 3 %, rien sans vente) ;
  description, `WebPage.name`, ligne `llms.txt`. Title et H1 inchangés depuis mai (règle 90 j OK). `lastmod` NON avancé :
  la page l'affiche comme « barème mis à jour », ce serait faux. Annuaires : Markus toujours absent (Leboncoin 21409 = Decultieux).
- **2026-12-09 (mercredi)** — NON-CONTENU, priorité 1. Client : rien (58 URL, accueil = `DEFAULT_TITLE`).
  **Fiche Google reliée** : Place ID `ChIJcYtH5CbB9EcRn4uehth9ylI` / CID `5965719025330588575`
  (réponse Maps : 17 avis, 87 Rue Edouard Vaillant, 9h–12h seulement) → `lib/google-business.ts`,
  JSON-LD `sameAs` + `hasMap`, pied de page : adresse → fiche + bouton « Laisser un avis Google ».
  Rien retiré. **NON fait** : `aggregateRating` (avis non affichés sur le site) ; bouton dans
  l'accueil / `components/home/reviews.tsx` (page de Tony). Reste : horaires d'après-midi (Tony, lundi 14/12).
- **2026-12-08 (mardi)** — CONTENU. **`capacite-emprunt-immobilier` : 285 →
  3 818 mots**, dernier article squelettique du corpus (2ᵉ = 2 070) et dernier
  sans `FAQPage`. **Angle** : lire les textes primaires que toute la SERP
  paraphrase sans les ouvrir. Faits qu'aucun concurrent ne publie : les 35 %
  s'imposent à la PRODUCTION de la banque, pas à l'emprunteur (marge 20 %/
  trimestre) et **16,2 % des prêts de 2025 dépassaient 35 %** ; dénominateur =
  revenu net **avant impôt**, numérateur = charge **maximale sur toute la période
  d'amortissement** ; les 27 ans exigent travaux ≥ 25 % du coût total ET
  amortissement ≤ 25 ans ; **crédits relais HORS CHAMP** (art. 3) ; quota hors
  résidence principale = 6 %, utilisé à 3,2 % seulement. Sources : Légifrance
  (D-HCSF-2021-7, D-HCSF-2023-2) + ACPR n° 183 (15/07/2026). Ajouts : `HowTo` (5),
  `FAQPage` (8), 2 tableaux, 7 liens internes ; title et H1 **inchangés**
  (prudence 90 jours), `excerpt` réécrit donc `llms.txt` suit seul.
  **NON fait** : (1) le gabarit `min-w-[480px]` des tableaux n'est PAS touché —
  tous les tableaux du site scrollent à 390 px, c'est un chantier de gabarit
  partagé ; libellés raccourcis et une colonne retirée à la place ; (2) pas de
  remesure de `taxe-fonciere-vente-qui-paie` — 3 152 mots, FAQ et `HowTo` déjà
  là : **le backlog se trompait de candidat**.
  ✅ Contrôlé le 09/12 en production : 200, `Question` 8 = `<summary` 8, `HowToStep` 5.
- **2026-12-07 (session Yanis, après le run principal ; `bd5fdab` → `d6b4a30`)** —
  8 commits, tous servis en production (vérifié par `curl -sL`) :
  `bd5fdab` journal compacté (35 681 → < 400 lignes, archive intégrale) ·
  `9ce4c55` cannibalisation (article déléguer-ou-non fusionné dans
  `/gestion-locative` + 301 ; H2 coût retiré de `/agence-immobiliere-villeurbanne` ;
  `cout-gestion-locative` → angle barème ; `/acheter` ↔ calendrier séparés) ·
  `ccd2d0a` titles ≤ 60 car. + H1 avec requête (`/gestion-locative`,
  `/faire-gerer`, `/acheter`, `/contact`, `/equipe` title, `/recrutement` H1 ;
  prop `subtitle` sur `PageHero`/`SeoLanding`) · `07331a5` Discord retiré ·
  `31a0a35` + `faf850d` perf accueil (affiche WebP, vidéo au 1er geste, Lenis
  différé, séquence estimation chargée à l'approche, formulaire de contact en
  import dynamique, pas de prefetch sur les 4 boutons du hero) · `218a6de`
  IndexNow + emplacement `msvalidate.01` · `d6b4a30` `/vendre-meyzieu` (DVF 2025
  recalculé, `lib/est-lyonnais.ts`, contrôle Villeurbanne identique).
  IndexNow pingé (14 URL, réponse 202). **Non fait (règle des 90 jours)** : H1 de
  `/vendre` et `/estimation`, titles Charpennes / Gratte-Ciel (dates en backlog n°7).
  ⛔ **Ne pas refaire, ne pas défaire.** Contrôles d'usage verts le 08/12.
- **2026-12-07 (run principal, `2729688`)** — NON-CONTENU. `/recrutement` reçoit son
  `BreadcrumbList` (seule route sur 21 sans) et sa ligne `llms.txt` ; 2 liens
  contextuels vers `/equipe` depuis `estimation-en-ligne-ou-agence` et
  `ou-acheter-villeurbanne-quartiers`. Aucun `JobPosting` (pas de dates fournies).
- **2026-12-06 (`748a889`)** — CONTENU. `mandat-simple-ou-exclusif` reçoit les
  médianes DVF par quartier (7 médianes + 7 `n`) et une FAQ de 7 questions.
Antérieur au 06/12 : `docs/seo-journal-archive.md`.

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

## Techniques apprises (index — détail dans l'archive)

*Nouvelle technique = une entrée courte ici (5 lignes max, source + date).*

- 2026-12-08 — **Légifrance n'est plus muré : il répond à WebFetch quand `curl`
  reçoit 403.** Six semaines de journal écrivent « Légifrance 403 » sur le seul
  témoignage de `curl`. Idem pour les PDF de l'ACPR, que WebFetch dépose sur
  disque (`pdftotext -layout` ensuite). Vraiment fermés : `economie.gouv.fr`,
  `hcsf.fr`. **Essayer les DEUX outils avant de déclarer une source fermée.**
- 2026-12-08 — **ACPR « Le financement de l'habitat » : la meilleure source de
  chiffres de crédit, citée par personne.** Millésime 2025 = n° 183, PDF sous
  `acpr.banque-france.fr/system/files/<AAAA-MM>/…`, tableau « Chiffres clés »
  p. 3 (deux millésimes côte à côte : rien à recalculer), glossaire en annexe 2
  pour les définitions exactes. Numéro suivant vers juillet.
- 2026-11-28 — Compter les liens entrants ne détecte pas un îlot : c'est le degré entrant de chaque SOURCE qu'il faut regarder
- 2026-11-24 — Trouver les paires de pages qui traitent le même moment sans se citer : grouper les H2 par FORMULE, pas par sujet
- 2026-11-24 — Le sixième instrument fautif : un contrôle de rendu qui cherche une apostrophe ne trouve rien, parce que le HTML écrit `&#x27;`
- 2026-11-24 — Comparer un corpus de production à un corpus local de taille différente : la vérification qui rend le delta honnête
- 2026-11-20 — Reconstruire le graphe de liens internes en six lignes, et les deux colonnes qu'il faut lire ensemble
- 2026-11-19 — Les trois seules formes de balisage que le rendu d'article comprend
- 2026-11-19 — Un tableau n'est pas toujours le bon véhicule : le critère mobile et le critère LLM vont dans le même sens
- 2026-11-19 — Mesurer la SERP avant d'écrire ne sert pas qu'à choisir le sujet : ici, cela a changé le titre
- 2026-11-19 — Un contrôle qui ne peut pas échouer quand le changement est absent ne contrôle rien
- 2026-11-17 — Méthode : mesurer un graphe de liens internes, et la seule découpe qui rend le chiffre lisible
- 2026-11-16 — Veille du lundi : un core update tourne pendant qu'on mesure, et le tableau de bord de Google dit lequel n'est pas fini
- 2026-11-16 — Deux chiffres officiels qui se contredisent sont souvent deux années du même tableau, et seul le texte primaire le montre
- 2026-11-16 — Une FAQ officielle en PDF est la source la plus rentable du mois, et elle se trouve par le nom de fichier
- 2026-11-15 — `npm run build` échoue par intermittence sur `next/font/google`, et le signe qui le distingue d'une vraie régression
- 2026-11-15 — Donner à un hub de liste le balisage de ses propres fiches, sans jamais baliser un bien fictif
- 2026-11-14 — Méthode : quand le chiffre de référence d'un sujet est insourçable, c'est le SUJET de la page, et c'est ce qui la rend citable
- 2026-11-13 — Méthode : sourcer un chiffre de marché en remontant au texte qui encadre son AFFICHAGE, et non à une autorité qu'on lui prête
- 2026-11-12 — Méthode : lire un renvoi de texte légal, et ne pas diagnostiquer la typographie sur un texte dé-balisé
- 2026-11-11 — Savoir si un texte servi vient de l'éditeur ou du code, et prouver la parité d'un JSON-LD sur une page dynamique
- 2026-11-10 — Lire une décision de justice quand Légifrance est fermé, et deux pièges de convention sur un décompte de jours
- 2026-11-09 — VEILLE (lundi, elle avait une semaine de retard) : la fetchabilité par les agents d'IA devient un facteur mesurable, et une réponse de FAQ n'interprète PA…
- 2026-11-08 — Le schéma qui a produit trois chantiers de suite : chercher l'affirmation que tout le monde publie et que le texte primaire dément
- 2026-11-07 — La règle SWC qui mange un espace sur deux, et le détecteur qui la rattrape en dix secondes
- 2026-11-06 — La recette DVF brute est reproductible : dix valeurs recalculées un autre jour par un autre code, zéro écart — et deux pièges opérationnels à connaître
- 2026-11-04 — DVF est distribué sous DEUX formes, et interroger la plus pratique des deux fait conclure à tort que la donnée n'existe pas
- 2026-11-03 — Quand deux sources sérieuses se contredisent, elles répondent presque toujours à deux questions différentes : la méthode qui le prouve
- 2026-11-03 — BOFiP sert ses PDF à `curl` là où Légifrance rend 403, et chaque PDF se date lui-même
- 2026-11-03 — Une fiche service-public à questionnaire n'annonce pas toujours son nombre de cas, et il faut alors compter les branches à la main
- 2026-11-02 — Veille du lundi : le facteur de citation le mieux étayé est technique, et `llms.txt` ne mesure rien
- 2026-11-01 — Une fiche service-public qui annonce « 3 cas de figure » n'en montre que deux à la lecture linéaire
- 2026-11-01 — Un acte administratif daté vaut mieux qu'une page institutionnelle, et il dit ce que la page ne dit pas
- 2026-11-01 — Une recherche qui ne trouve « rien de local » est un résultat, pas un échec
- 2026-10-31 — Un lien mort ne se voit pas dans son code HTTP : il faut un détecteur à DEUX temps, et trois familles de faux verdicts à connaître avant de l'écrire
- 2026-10-30 — Le « zéro occurrence » cesse d'être un hasard quand on le cherche par FAMILLE de mots : un balayage de 18 termes a trouvé le trou que six runs de backlog…
- 2026-10-30 — Un candidat de backlog se CLÔT par la mesure de ce que le site publie déjà, pas par la mesure de la SERP — le candidat n°1 était vide côté SERP et saturé…
- 2026-10-30 — Les « actualités » A… de service-public.gouv.fr sont une source citable que le corpus n'utilisait pas, et elles portent les textes de loi que les fiches r…
- 2026-10-30 — Le détecteur « la fiche comprime-t-elle un calendrier ? » (27/10) a resservi sur une fiche vérifiée huit jours plus tôt, et le marqueur est une formulatio…
- 2026-10-29 — L'absence de « Vérifié le » est le marqueur qu'un numéro de fiche désigne un ONGLET et non une fiche : un détecteur à deux signaux qui en a attrapé un sur 29
- 2026-10-29 — Le piège du 27/10 a un SYMÉTRIQUE, et il est plus dangereux : la date de vérification bouge et c'est du CONTENU QUI A ÉTÉ RETIRÉ
- 2026-10-29 — Trois constats d'outillage : Wayback inatteignable, Legifrance toujours 403, et une place vide se mesure aussi sur les réserves du moteur
- 2026-10-28 — Une SERP peut être unanime ET fausse : c'est une place vide, et elle ne ressemble pas à un trou de contenu
- 2026-10-28 — Deux pages officielles du même site peuvent citer des textes différents comme « le dernier en vigueur » : vérifier la RÉFÉRENCE, pas la date
- 2026-10-28 — Une FAQ dont les réponses sont rendues en texte brut doit être écrite sans markdown : la parité devient structurelle
- 2026-10-27 — La date « Vérifié le … » d'une fiche officielle NE BOUGE PAS quand la fiche annonce un changement futur : c'est l'encadré d'évolutions qu'il faut lire
- 2026-10-27 — Deux instruments à corriger : grep sans la casse, et l'apex du domaine qui rend 308
- 2026-10-27 — Croiser deux calendriers officiels produit un fait que personne ne publie, et c'est le meilleur matériau GEO disponible sans nouvelle donnée
- 2026-10-26 — La recette de parité corrigée, la parité garantie par construction, le témoin de fraîcheur, et la veille du lundi (dépréciation FAQ confirmée chez Google)
- 2026-10-24 — Le contrôle « quel TEXTE LOCAL fixe le prix de ce que la page vend ? », la préfecture comme source plus fraîche que la fiche officielle, et la métadonnée…
- 2026-10-23 — Le contrôle « que la page ne dit PAS », la redirection de service-public.fr, et l'ANIL comme source d'histoire législative quand Légifrance est muré
- 2026-10-22 — Le contrôle « la fiche officielle comprime-t-elle un calendrier ? », et comment établir la version d'un BOI quand BOFiP ne répond pas
- 2026-10-21 — Le contrôle « une AUTRE de nos pages dit-elle déjà le contraire ? », et pourquoi il faut grepper la formule plutôt que la phrase
- 2026-10-20 — Le contrôle « cette règle est-elle encore en vigueur ? », et l'ANIL comme substitut à Légifrance (403 dans ce conteneur)
- 2026-10-19 — Relire la source que la page cite, trouver la version EN VIGUEUR d'un BOI, et la brochure DGFiP comme source de première main sur les changements de l'année
- 2026-10-18 — Le push qui déploie vraiment, le balayage d'une valeur corrigée, et l'audit « llms.txt vs pages rendues »
- 2026-10-17 — Trouver la dernière version d'un PDF officiel sans page d'index, lire le BOFiP quand Légifrance bloque, et le détecteur de « sommes écrites ailleurs »
- 2026-10-16 — Pourquoi un détecteur de seuils rate la borne basse d'un intervalle écrit en mots, et la recette qui la rattrape
- 2026-10-15 — Le registre des copropriétés s'interroge sans télécharger 409 Mo, et la jurisprudence récente est la matière la plus citable qu'on puisse publier
- 2026-10-14 — Deux détecteurs de contradiction rejouables, et la règle « les médianes ne se multiplient pas »
- 2026-10-13 — DVF publie la surface Carrez des ventes, et le site l'ignorait depuis cinq semaines
- 2026-10-12 — VEILLE (lundi, elle avait une semaine de retard) : le découplage entre le classement Google et la citation par les IA est mesuré, et il valide la méthode…
- 2026-10-11 — Outillage : la base DPE de l'ADEME est la première source de données locales nouvelle depuis DVF, et elle s'interroge en comptages purs
- 2026-10-08 — Méthode interne : auditer les COMPARAISONS, parce que l'asymétrie des pourcentages est invisible à tous les contrôles de forme
- 2026-10-07 — Outillage : Géorisques est fermé (6ᵉ domaine), une fiche service-public se trouve par sondage de `<title>`, et un domaine joignable peut avoir des chemins…
- 2026-10-06 — Méthode interne (pas de la veille) : compter les liens ENTRANTS par page, pas la profondeur de clic
- 2026-10-05 — Veille hebdomadaire : Google documente enfin le GEO, et il démolit trois « techniques » au passage
- 2026-10-04 — Un nœud de texte JSX qui commence par une espace et se poursuit à la ligne suivante perd cette espace au rendu
- 2026-10-02 — GEO : une SERP imprenable n'est pas une question fermée — lire ce que le résumé du moteur AVOUE ne pas savoir
- 2026-10-02 — Méthode : ne jamais republier un chiffre déjà publié en le recalculant — le reprendre tel quel, et n'ajouter que l'opération qui ne peut pas diverger
- 2026-10-01 — Méthode : la cannibalisation ne se cherche pas page par page, elle se calcule sur toutes les paires — et le coupable s'avoue souvent lui-même
- 2026-09-30 — Méthode : un audit qui revient sain est un résultat, et le refuser coûte plus cher que de l'accepter
- 2026-09-30 — Outillage : `service-public.fr` est la meilleure source de droit accessible depuis ce conteneur, et la liste des domaines fermés s'allonge
- 2026-09-29 — Extraire un tableau d'un PDF officiel quand aucune bibliothèque PDF ne marche, et pourquoi c'est devenu la technique la plus rentable de ce journal
- 2026-09-28 — Veille hebdomadaire (en retard de 7 jours) : Google publie noir sur blanc ce qui NE sert à rien pour ses réponses d'IA, et deux pratiques de ce journal so…
- 2026-09-27 — Méthode : la meilleure façon de contrôler ses propres chiffres n'est pas de les recalculer, c'est de trouver qui les calcule autrement
- 2026-09-27 — Méthode : télécharger la page d'un concurrent ne sert pas qu'à vérifier ce qu'il dit, ça sert à voir où il se contredit
- 2026-09-24 — Outillage : sur ce conteneur, `curl` sans `--cacert` rend « HTTP 000 », ce qui ressemble à un site hors-ligne
- 2026-09-24 — Méthode : une donnée recopiée à la main à trois endroits a déjà divergé, la seule question est laquelle est fausse
- 2026-09-24 — Méthode : un candidat de backlog se remesure avant de s'exécuter, même quand c'est soi-même qui l'a inscrit la veille
- 2026-09-23 — Méthode : le résumé du moteur attribue aux pages des chiffres qu'elles ne publient pas, et j'ai failli les citer
- 2026-09-22 — L'instrument de mesure de ce journal ne sait pas faire de recherche exacte, et un protocole entier reposait dessus
- 2026-09-22 — Méthode : un défaut de maillage ne se voit que dans l'agrégat, jamais page par page
- 2026-09-21 — Veille hebdomadaire : la thèse « on peut être cité sans classer » n'est plus une hypothèse, elle est mesurée
- 2026-09-21 — Méthode : le détecteur de collages du 18/09 a un angle mort, et la relecture humaine reste obligatoire
- 2026-09-20 — Méthode : un commentaire de code n'est pas une mesure, et un audit ne vaut que par la liste des signaux qu'il regarde
- 2026-09-18 — Méthode : un contenu publié n'est vérifié que dans le HTML **rendu**, jamais dans le source
- 2026-09-07 → 09-17 — Méthodes de base (titre complet par date dans l'archive) : auditer par ce que le site déclare ; lien justifié par la phrase ; baliser une entité sans dépasser le visible ; publier la réponse qu'on possède déjà ; chiffrer ce que les concurrents affirment ; gabarit partagé prouvé inoffensif ; donnée neuve sans nouveau calcul ; JSON-LD = visible ; veille GEO du 07/09 et du 15/09.
- Méthode réutilisable — recalculer un prix au m² local

---

## Erreurs commises et corrigées (index — détail dans l'archive)

*Nouvelle erreur = une entrée courte ici (5 lignes max : erreur, contrôle qui l'attrape).*

- 2026-12-08 — **« L'apport reste la norme et il progresse », écrit juste SOUS
  mon propre tableau qui montrait la LTV passer de 77,7 % à 79,9 %** — donc
  l'apport relatif en BAISSE. Aucun contrôle de forme ne voit ça. Le contrôle :
  relire chaque phrase d'interprétation **contre le tableau qu'elle commente**,
  dans le sens de la variation. Corrigé avant le commit.
- 2026-12-08 — **Deux chiffres 2024 reconstitués à la main (183 316 €, 15,6 %)
  alors que la source les publiait une page plus loin** ; le montant était faux
  de 38 €. Le contrôle : avant de dériver une valeur d'un % de variation,
  chercher le tableau de synthèse — un rapport annuel donne les deux millésimes.
- 2026-11-27 — `git checkout <fichier>` pour défaire une insertion a effacé tout le chantier du jour, et deux insertions par programme avant lui étaient déjà tombées à côté
- 2026-11-27 — La leçon du 19/11 sur les tableaux à 390 px s'est représentée une troisième fois, et aucun contrôle automatique ne l'a vue
- 2026-11-25 — J'ai réécrit la leçon du 19/11 au lieu de l'appliquer : deux tableaux de prose, et je ne l'ai vu que sur la capture
- 2026-11-25 — Cinq phrases que tous les contrôles de forme laissaient passer, et qui affirmaient plus que ce que je pouvais prouver
- 2026-11-20 — « Hors header/footer » est le bon cadre pour juger un signal éditorial, et le mauvais pour conclure qu'une page est mal liée
- 2026-11-19 — Le serveur local m'a servi une version périmée avec un `200` parfait, et `pkill` ne l'avait pas tué
- 2026-11-19 — J'ai écrit en italique dans un rendu qui n'a pas d'italique, et les astérisques sont sorties à l'écran
- 2026-11-17 — J'ai compté une page orpheline par `grep` alors qu'elle recevait 13 liens, et j'allais bâtir le chantier du jour sur ce comptage
- 2026-11-16 — J'ai calculé un écart d'imposition entre deux régimes en appliquant le même taux de prélèvements sociaux aux deux, et c'est notre propre corpus qui m'a ar…
- 2026-11-14 — J'ai écrit un lien interne vers un slug qui n'existe pas, et seul un contrôle automatique des slugs l'a arrêté avant publication
- 2026-11-14 — J'ai commencé par écrire la prose de l'article dans un heredoc shell, exactement ce que la règle du 05/11 interdit
- 2026-11-13 — J'ai mesuré une parité JSON-LD sur une page servie par l'ANCIEN build, et c'est `EADDRINUSE` qui me l'a appris
- 2026-11-12 — J'ai écrit une « correction » de notre propre texte avant de l'avoir vérifiée, et c'est un balayage multiligne qui l'a arrêtée avant le commit
- 2026-11-11 — La règle des 90 jours protégeait, sans le vouloir, deux chiffres faux : elle visait la composition de l'accueil, elle s'appliquait de fait à son code
- 2026-11-10 — L'hypothèse que le backlog portait depuis deux jours était fausse, et l'article visé était déjà juste
- 2026-11-10 — Première version du calcul publiée en jours inclusifs : elle ne reproduisait pas l'exemple officiel, et aurait publié 48,2 % au lieu de 47,9 %
- 2026-11-10 — Premier jet du contenu français écrit SANS ACCENTS, et rien dans la chaîne de contrôle ne l'aurait vu
- 2026-11-09 — Le backlog surestimait un défaut d'un facteur 3, et la cause est qu'il avait été écrit avant la méthode de mesure qui le corrige
- 2026-11-08 — Une affirmation de performance sans source que NOUS servions, et une mesure du journal lue de travers depuis des semaines
- 2026-11-07 — Trois erreurs du journal lui-même, dont deux qui ont servi de prémisse à des runs entiers
- 2026-11-06 — Le backlog décrivait comme « la plus étoffée du site » une page qui était la 11ᵉ sur 30, et c'est ce qui a failli faire écrire un doublon
- 2026-11-04 — Un compte annoncé qui contredisait sa propre énumération, et deux pourcentages mal arrondis : trois fois la même relecture qui sauve
- 2026-11-03 — Le hook de fin de session reclame de pousser deux commits deja pousses, et il ne faut PAS lui obeir
- 2026-11-03 — J'ai réécrit un premier jet de 35 000 caractères entièrement désaccentué, quatre jours après que ce journal ait documenté exactement cette erreur
- 2026-11-03 — J'ai deviné trois identifiants Légifrance, et les trois ont rendu un article réel mais sans aucun rapport
- 2026-11-02 — Huit entrées de ce journal affirment que `origin/main` retardait, et c'est ma commande de `fetch` qui échouait en silence
- 2026-11-01 — J'ai écrit « deux cas » là où la fiche officielle annonce « 3 cas de figure », et seule la relecture du compte annoncé l'a rattrapé
- 2026-10-30 — Mon détecteur de parité FAQ a crié au défaut sur `/vendre` à cause d'une espace fine insécable, et c'est le détecteur qui avait tort
- 2026-10-30 — J'ai écrit un premier jet de 36 000 caractères SANS AUCUN ACCENT, et rien dans la chaîne de contrôle ne l'aurait vu
- 2026-10-30 — Le journal n'est plus la seule mémoire du dépôt : une session interactive a modifié le ciblage et je ne l'ai su qu'en lisant `git log`
- 2026-10-29 — La liste de fiches du backlog était incomplète d'un tiers parce qu'elle avait été bâtie sur les URL, et c'est une des fiches manquantes qui portait le déf…
- 2026-10-29 — Trois défauts de ma propre plume, attrapés avant le push, dont une généralité locale que rien ne démontre (récidive du 27/10)
- 2026-10-28 — J'ai refait l'erreur de grep du 27/10, le jour même où elle était consignée, et en cherchant exactement la même chose
- 2026-10-27 — Un candidat du backlog était faux depuis sept jours à cause d'une majuscule, et j'ai refait exactement la même erreur ce matin
- 2026-10-27 — J'ai failli écrire une généralité locale que rien ne démontre
- 2026-10-26 — Ma recette de parité FAQ était aveugle depuis le 23/10, mon compteur de mots ignorait le bloc neuf, et sept fautes de ma propre plume attrapées avant le push
- 2026-10-24 — J'ai relevé `origin/main` après le fetch, pas avant, et je me suis donc privé de la seule mesure que ce fetch servait à produire
- 2026-10-23 — Deux inférences de ma propre plume, attrapées à la relecture adversariale avant le push, et un détecteur de mots collés qui remonte 20 faux positifs si on…
- 2026-10-22 — Mon `grep` de vérification a matché mes propres corrections, et j'ai failli déclarer une contradiction entre deux formulations équivalentes
- 2026-10-21 — J'ai écrit une contradiction interne à la page que je venais d'écrire, et j'ai mélangé deux compteurs de mots alors que le piège était consigné la veille
- 2026-10-20 — J'ai failli publier l'exclusion exactement à l'envers, et c'est le § de la source qui m'a arrêté
- 2026-10-19 — Mes deux fautes du jour sont dans le texte que J'AI écrit, et l'une violait une règle posée la veille
- 2026-10-18 — Une correction juste a laissé un défaut derrière elle (7ᵉ famille), et un push techniquement réussi n'a rien déployé pendant 4 minutes
- 2026-10-17 — Une correction d'arrondi a cassé un total écrit à la main dans `llms.txt` (6ᵉ famille de défaut invisible), et deux défauts de rédaction attrapés dans mon…
- 2026-10-16 — Une page affirmait « toutes les copropriétés » là où la loi en exclut une partie, et le journal a failli publier une résolution qu'aucune source ne donne
- 2026-10-15 — Une note de méthode de CE JOURNAL était fausse et rendait un détecteur aveugle ; et une page taisait un plafond légal, laissant croire au vendeur qu'il n'…
- 2026-10-14 — La même phrase cumulait les deux familles de défaut déjà identifiées, et une surface médiane fausse a traversé deux pages voisines qui, elles, publiaient…
- 2026-10-13 — Une page se contredisait elle-même sur un seuil de droit depuis neuf mois, et j'ai publié trois montants qu'un lecteur ne pouvait pas recalculer
- 2026-10-12 — Six affirmations de droit fausses ou incomplètes vivaient en production depuis cinq mois sur une seule page ; et j'ai moi-même gonflé `<title>` et `metaDe…
- 2026-10-11 — Un chiffre national jamais sourçable vivait en production depuis cinq mois, l'audit énergétique était annoncé à des propriétaires qui n'y sont pas soumis,…
- 2026-10-08 — Deux erreurs de fait vivaient en production dans des phrases, pas dans des nombres ; et j'ai failli « corriger » un arrondi qui était déjà expliqué
- 2026-10-07 — J'ai écrit un tableau entier avant de découvrir que le site le publiait déjà, et le journal m'avait prévenu
- 2026-10-06 — « 1,93 points » : une faute d'accord qu'aucun contrôle structurel n'attrape
- 2026-10-05 — `llms.txt` : une consigne du brief que Google déclare sans effet (et ce qu'il faut en faire exactement)
- 2026-10-05 — Un article qui publie ses entrées ET son résultat doit être calculable sur ses chiffres affichés (défaut introduit et corrigé avant le push)
- 2026-10-04 — L'audit des 53 pages du 01/10 ne pouvait pas voir la page 404, et le défaut qu'il corrigeait y était resté
- 2026-10-01 — J'ai écrit « 53 pages, 53 `<h1>` uniques » le 30/09, et deux pages servaient le même
- 2026-09-28 — J'ai conclu « la home ne sert pas cette image » sur un `grep` qui ne pouvait pas la trouver, et j'ai failli réduire le défaut de moitié
- 2026-09-27 — Deux détecteurs mécaniques au vert, et le texte servi affichait encore des astérisques et des accents graves : le rendu des articles ne gère ni l'italique…
- 2026-09-22 — J'ai publié cinq liens qui s'affichaient en markdown brut, et je ne l'ai vu qu'en relisant le HTML **rendu**
- 2026-09-21 — J'ai corrompu 73 lignes du journal avec un script, en croyant n'en toucher que 20
