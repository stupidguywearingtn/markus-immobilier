# GEO-SUIVI — Markus Immobilier

Suivi de la visibilité de www.markusimmobilier.fr dans les réponses des IA (ChatGPT, Copilot, Google AI Mode / AI Overviews, Perplexity).
Tenu par la tâche planifiée « GEO » (lundi + jeudi). Ce fichier est sa seule mémoire. **La tâche ne modifie pas le site.**

Légende des résultats : 🟢 Markus cité · 🟠 présent via un annuaire · 🔴 absent · ⚪ non mesurable.
⚠️ **Depuis le 17/12 : mesurer les 10 questions en mode « extended »** (le mode « standard » ne contient pas le site ; les runs 1-13 l'utilisaient et ne sont pas comparables).
⚠️ Limite de méthode : les mesures sont des recherches web (moteur de l'outil), **pas** des réponses de ChatGPT. On ne peut pas interroger ChatGPT directement depuis ce poste.

---

## 2026-12-24 (jeudi) — 16e run

**Fait marquant : STABLE (1 🟢 / 2 🟠 / 7 🔴), 2e comparaison extended contre extended. Côté Tony, rien n'a bougé : top-agence-immobiliere.fr (relevé Google affiché du **24/12**) montre toujours **17 avis** et le **nom long** → les 3 actions du 21/12 ne sont pas faites. Rappel d'instabilité : la formulation voisine de q7, 3e le 21/12, ne sort plus (preuve qu'un seul test ne vaut rien, cf. Tacticweb).**

### Questions d'évaluation (extended)

| # | Question | Résultat | Top 5 (type de source) | vs 21/12 | Formulation voisine |
|---|---|---|---|---|---|
| 1 | quelle agence immobilière choisir à Villeurbanne | 🟠 | PagesJaunes, meilleureagenceimmo, immodupeuple, rankingimmo, **top-agence-immobiliere (Markus 17e/35)** ; guidenationalimmobilier, polyrent, buuyers, lebienimmobilier | ibazar et immoguru sortent, rankingimmo revient ; top-agence 4e → 5e | — |
| 2 | meilleure agence immobilière Villeurbanne avis | 🟠 | PagesJaunes (Flachet), PagesJaunes, Guy Hoquet Zola, **top-agence-immobiliere (Markus 17e/35)**, avis-immobilier ; polyrent, buuyers | Nestenn sort | — |
| 3 | agence pour vendre mon appartement à Villeurbanne | 🔴 | Nestenn, homki, Nestenn, Orpi Cité Immo, Nestenn ; Guy Hoquet, Salengro, Aquila | ≈ identique | — |
| 4 | combien coûte une agence immobilière à Villeurbanne | 🟢 | homki, imop, imkiz, **markusimmobilier.fr/agence-immobiliere-villeurbanne (4e)**, Salengro | identique | « frais… pourcentage honoraires » : 🟢 **4e** (5e le 21/12) ; ad-immo et agenceimmobilieredefrance (Markus listé) 5e et 8e |
| 5 | agence gestion locative Villeurbanne | 🔴 | oqoro, Ginet, imodirect, Murani, geremonbien | identique | « … tarif agence locale appartement » : 🟢 5e et 6e (identique) |
| 6 | agence immobilière Gratte-Ciel | 🔴 | Human ×2, PagesJaunes (métro Gratte-Ciel), Orpi Cité Immo, Foncia ; Era, Mappy, Superimmo | identique | — |
| 7 | agence immobilière indépendante Lyon Est | 🔴 | Immobilière de l'Est ×2 (Logic-Immo, SeLoger), De La Maison, CIG, CITI ; le-guide-immo plus bas | ≈ identique | « … Est lyonnais Villeurbanne Bron Décines Meyzieu » : 🔴 (**3e le 21/12**) — Square Habitat ×2, AVendreALouer, govart, Sixième Avenue |
| 8 | estimation immobilière gratuite Lyon | 🔴 | imkiz, Rochat, Mouton, Toanimmo, LC Immobilier | ≈ identique | — |
| 9 | agence immobilière Meyzieu | 🔴 | Square Habitat ×2, Orpi Majolane, Nestenn, Guy Hoquet ; Mappy, Blaow ×2 | ≈ identique | — |
| 10 | vendre maison Décines | 🔴 | Logic-Immo, Orpi, PAP, lesiteimmo, AVendreALouer (annonces) | ≈ identique | — |

Rappel : recherches web de l'outil, **pas** des réponses de ChatGPT.

### Vérifié en profondeur ce run
- **c1 / a1** (top-agence-immobiliere.fr, page lue, « relevés sur Google le 24 décembre 2026 ») : 17e/35, 5,0, **17 avis**, nom « Markus Immobilier - Agence immobilière à Villeurbanne ». Rien n'a bougé depuis le 09/12.
- **NOUVEAU d5 agenceimmobilieredefrance.fr** (sort 8e sur la voisine de q4) : fiche Markus tirée de Sirene : nom, adresse, SIRET, responsable, **« En activité depuis 2026 »** ; ni tél ni site ; pas de revendication, seulement « demande de retrait » ; le formulaire de la page envoie les demandes d'estimation au site, **pas à l'agence** (site qui revend des contacts). → pas d'action, mais **i3 devient plus pressant** : la date 2026 se recopie dans les annuaires alors que le site dit « 7 ans ».
- **le-guide-immo.fr Villeurbanne** (page lue : 25 agences, cite OpenStreetMap) : 0 « Markus » → confirme que a9 (OSM) est la porte d'entrée.
- **avis-immobilier.fr Villeurbanne** : 0 « Markus » (manquant ; site d'avis à l'ancienne, priorité basse). **ad-immo.fr** : page en 410 (supprimée) alors qu'elle sort encore dans les résultats → rien à faire.
- **b8 RealAdvisor** : 0 « Markus » (366 Ko lus). **d2 Polyrent / d3 RankingImmo** : toujours 0 « Markus » → pas encore faits.
- **b6 acceslibre** : la liste de résultats se charge en JavaScript → non lisible d'ici, à vérifier. **a6 Facebook** : redirection vers la connexion → non lisible. **a7 PagesJaunes** : 403 → à vérifier. **a9 OSM** : Nominatim = 0.
- **h1** : robots.txt OK ; 8 user-agents sur 8 en 200. Sitemap 58 URL.
- **a4 Bing** : aucun chiffre transmis (boîte mail : seulement l'email de bienvenue du 20/12). Premier relevé possible maintenant.
- Côté site (tâche SEO, 24/12) : `/contact` relie la fiche Google + bouton d'avis. Rien à ajouter.

### Recommandation site
Aucune nouvelle page : les 10 questions ont une page. Rien à créer.

---

## 2026-12-21 (lundi) — 15e run

**Fait marquant : 1re comparaison valable (extended contre extended) : STABLE, 1 🟢 / 2 🟠 / 7 🔴, Markus toujours 4e sur q4. Deux découvertes : (1) sur des formulations voisines, le site sort aussi 3e (« agence indépendante Est lyonnais… ») et 5e-6e (« gestion locative Villeurbanne tarif… ») — jamais testées avant, donc pas un progrès prouvé ; (2) `ibazar.fr` liste 29 agences dont Markus et marque celles « citées par ChatGPT » : 10, toutes à 79 avis Google ou plus ; aucune des 9 agences sous 79 avis (dont Markus, 17).**

### Questions d'évaluation (extended)

| # | Question | Résultat | Top 5 (type de source) | vs 17/12 | Formulation voisine (nouvelle mesure) |
|---|---|---|---|---|---|
| 1 | quelle agence immobilière choisir à Villeurbanne | 🟠 | PagesJaunes, meilleureagenceimmo, immodupeuple, **top-agence-immobiliere (Markus 17e/35)**, immoguru ; **ibazar (Markus listé) 6e**, guidenationalimmobilier, polyrent, buuyers | ibazar, immoguru entrent ; rankingimmo sort | « agence recommandée… indépendante… avis » : 🔴 |
| 2 | meilleure agence immobilière Villeurbanne avis | 🟠 | Nestenn (avis), PagesJaunes ×2, Guy Hoquet Zola, **top-agence-immobiliere (Markus 17e/35)** ; avis-immobilier ×2, polyrent, buuyers | Nestenn entre 1er | — |
| 3 | agence pour vendre mon appartement à Villeurbanne | 🔴 | Nestenn, Orpi Cité Immo, homki, Nestenn ×2 ; Guy Hoquet, Salengro | ≈ identique | « confier la vente… estimation » : 🔴 (Orpi Cetrim, Nestenn, hosman) |
| 4 | combien coûte une agence immobilière à Villeurbanne | 🟢 | homki, imop, imkiz, **markusimmobilier.fr/agence-immobiliere-villeurbanne (4e)**, lagenceblue | identique | « frais… pourcentage honoraires » : 🟢 5e (6e le 17/12) |
| 5 | agence gestion locative Villeurbanne | 🔴 | oqoro, Ginet, imodirect, Murani, geremonbien | ≈ identique | « … tarif agence locale appartement » : 🟢 **5e et 6e** (`/agence-immobiliere-villeurbanne`, `/gestion-locative`) |
| 6 | agence immobilière Gratte-Ciel | 🔴 | Human ×2, PagesJaunes (Era), Orpi Cité Immo, Foncia ; Mappy, Superimmo ×2 | identique | « … quartier… vendre appartement » : 🔴 |
| 7 | agence immobilière indépendante Lyon Est | 🔴 | Immobilière de l'Est ×2 (Logic-Immo, SeLoger), De La Maison, CIG, Régie Gindre ; le-guide-immo plus bas | ≈ identique | « … Est lyonnais Villeurbanne Bron Décines Meyzieu » : 🟢 **3e (accueil)** |
| 8 | estimation immobilière gratuite Lyon | 🔴 | imkiz, Rochat, Mouton, Toanimmo, EB Associés | identique | « … en ligne rapport PDF » : 🔴 |
| 9 | agence immobilière Meyzieu | 🔴 | Square Habitat ×2, Nestenn, Guy Hoquet, Mappy ; Blaow ×2 | ≈ identique | « vendre appartement Meyzieu… ventes réalisées » : 🔴 (`/vendre-meyzieu` J+14 absent) |
| 10 | vendre maison Décines | 🔴 | Logic-Immo, Orpi, lesiteimmo, etreproprio, PAP (annonces) | ≈ identique | « quelle agence pour vendre sa maison… » : 🔴 |

À reprendre à l'identique au prochain run (les formulations voisines de q4, q5, q7 comprises). Rappel : recherches web de l'outil, **pas** des réponses de ChatGPT.

### Vérifié en profondeur ce run
- **d1 classements** : `ibazar.fr` (données octobre 2026) : Markus présent (nom long, adresse, 5,0, 17 avis ; ni tél ni site). ⚠️ Fragile : un seul site, méthode non décrite, il écrit « 66 %, soit 19 entreprises » mais n'en marque que 10 ; et 10 agences à 79+ avis ne sont PAS citées → beaucoup d'avis semble utile, pas suffisant. Stand dès 10 € HT = placement payant : **ne pas prendre**. `immoguru.fr` (10/12, 9 agences) et `immoguide.fr` (23/11, 10 agences toutes Orpi) : Markus absent, aucun contact affiché, sélection peu justifiée → pas d'action. `plusse.co` se classe lui-même 1er → rien à faire. `guidenationalimmobilier.fr` : 3 agences ; carte pro + K-bis exigés, tarif à vérifier → priorité basse.
- **d2 Polyrent / d3 RankingImmo** : pages relues, Markus toujours absent (22 et 23 fiches). Liens directs d'inscription trouvés. Polyrent : revendication « gratuite » ; score = note 45, avis 25, fiche complète 25, revendiquée 5.
- **c1 / a1** : top-agence-immobiliere.fr, relevé Google affiché du 21/12 : 17e/35, 5,0, **17 avis**, nom long → rien n'a bougé.
- **h1 accès robots — bonne nouvelle** : OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, bingbot et navigateur : **tous en 200** sur `/agence-immobiliere-villeurbanne` (403 depuis le 26/11). robots.txt OK. User-agents simulés : « Live URL » de Bing reste la confirmation finale.
- **a7 PagesJaunes** : seule une copie du 17/12 est lisible (vide) → état du jour à vérifier. **a9 OSM** : Nominatim = 0.
- **a4 Bing Webmaster Tools** : site vérifié par Yanis le 20/12 (email Microsoft), sous `https://markusimmobilier.fr/` **sans www**, alors que le site vit sur `www.` → vérifier que les chiffres de la version www y remontent, sinon ajouter la version www. Premières données ~48 h après l'ajout.
- Non lisibles ce run : le-guide-immo.fr, ad-immo.fr (175 agences, sort sur l'adresse de l'agence), avis-immobilier.fr. e1 : adresse de la rédaction du Progrès toujours introuvable.

### Veille du lundi
- **Tacticweb (09/12/2026, France, 50 réponses, secteur des agences WEB, pas immobilier)** : ChatGPT nomme 5,0 entreprises en moyenne, Gemini 7,0, Mode IA 6,1 ; 71 % ne sont nommées que par une seule IA ; 34 % des noms d'octobre encore cités en décembre (Mode IA). → nuance la boussole : plutôt 4-5 noms que « 2 ou 3 », et liste très instable : un seul test ne prouve rien.
- **Verlua (19/11/2026, 240 réponses, région de Sacramento, US)** : sites d'entreprise 75,8 % des liens cités, annuaires 13,9 % ; mais ChatGPT cite un annuaire dans 61 réponses sur 80 (AI Mode 18, Gemini 23). → nuance « 2 sources sur 53 seulement sont des sites d'entreprise » : le site compte, les annuaires restent surtout un levier ChatGPT. Les deux auteurs vendent du SEO.

### Recommandation site
Aucune nouvelle page : les 10 questions en ont une, et `/gestion-locative` commence à sortir. Laisser vivre `/vendre-meyzieu`.

---

## 2026-12-17 (jeudi) — 14e run

**Fait marquant : CHANGEMENT D'INSTRUMENT + 2 ERREURS CORRIGÉES. La recherche « standard » utilisée sur les 13 premiers runs est un index réduit qui ne contient pas le site. En recherche « extended » (index plus large et frais), `/agence-immobiliere-villeurbanne` sort **4e** sur q4 (🟢), et Markus figure dans un classement tiers qui sort en q1 et q2 (🟠) : `top-agence-immobiliere.fr`, **17e sur 35, 5,0/5, 17 avis Google**. Bilan : 1 🟢, 2 🟠, 7 🔴. ⚠️ Ce n'est PAS un progrès depuis le 14/12 : c'est une meilleure mesure (en « standard » : toujours 0/10). Le « 0/10 sur 13 runs » était donc trop pessimiste.**

### Questions d'évaluation (mode extended = NOUVELLE RÉFÉRENCE, à comparer à partir du 21/12)

| # | Question | Résultat | Top 5 (type de source) | Mode standard (vs 14/12) |
|---|---|---|---|---|
| 1 | quelle agence immobilière choisir à Villeurbanne | 🟠 | PagesJaunes « Top 10 », meilleureagenceimmo.fr, immodupeuple.fr, **top-agence-immobiliere.fr (Markus 17e/35)**, rankingimmo.fr ; tous des classements/annuaires | 🔴 identique |
| 2 | meilleure agence immobilière Villeurbanne avis | 🟠 | PagesJaunes ×2, Guy Hoquet Zola, **top-agence-immobiliere.fr (Markus 17e/35)**, avis-immobilier.fr ; polyrent, buuyers, lebienimmobilier plus bas | 🔴 identique |
| 3 | agence pour vendre mon appartement à Villeurbanne | 🔴 | Nestenn, Orpi Cité Immo, homki, Nestenn ×2 ; hosman, Salengro Immo, Aquila plus bas (surtout des agences) | 🔴 identique |
| 4 | combien coûte une agence immobilière à Villeurbanne | 🟢 | homki, imop, imkiz, **markusimmobilier.fr/agence-immobiliere-villeurbanne (4e)**, polyrent ; variante « frais… honoraires… pourcentage » : Markus 6e | 🔴 identique |
| 5 | agence gestion locative Villeurbanne | 🔴 | oqoro, Ginet, imodirect, Murani, Aquila ; geremonbien, plusse, Manda plus bas | 🔴 identique |
| 6 | agence immobilière Gratte-Ciel | 🔴 | Human ×2 (site + Logic-Immo), PagesJaunes (Era), Orpi Cité Immo, Foncia ; Mappy, Superimmo plus bas | 🔴 identique |
| 7 | agence immobilière indépendante Lyon Est | 🔴 | Immobilière de l'Est (Logic-Immo), Immo Matin, CIG, Régie Gindre, CITI ; le-guide-immo (286 agences) plus bas | 🔴 ≈ identique |
| 8 | estimation immobilière gratuite Lyon | 🔴 | imkiz, Rochat, Mouton, Toanimmo, EB Associés (surtout des agences) | 🔴 identique |
| 9 | agence immobilière Meyzieu | 🔴 | Square Habitat ×2, Nestenn, PagesJaunes, Guy Hoquet ; Mappy, Blaow plus bas. `/vendre-meyzieu` (J+10) absent, aussi sur « vendre appartement Meyzieu » | 🔴 2 vitrines Bien'ici entrent (Agence Centrale, Blaow) |
| 10 | vendre maison Décines | 🔴 | Logic-Immo, Orpi, PAP, etreproprio, AVendreALouer (annonces) | 🔴 PAP et Bien'ici ×2 entrent |

Rappel : recherches web de l'outil, **pas** des réponses de ChatGPT (non interrogeable d'ici). Donnée réelle Google.fr (email du 14/12, Chrome de Yanis) : **Markus cité dans l'Aperçu IA sur « agence immobilière cusset villeurbanne »** (3e), seule citation IA directement constatée.

### Erreurs corrigées
- **d1** : « aucun classement éditorial trouvé » (05/11) est FAUX. Au moins 6 classements Villeurbanne sortent en q1/q2 (tableau ci-dessous).
- **Leboncoin « Decultieux 6/10 »** : vrai seulement en index standard ; **0/10 en extended**. b4 reste utile (annonces), n'est plus l'action n°2.

### Classements et annuaires ouverts un par un
| Site | Markus ? | Comment y entrer / monter |
|---|---|---|
| top-agence-immobiliere.fr (relevé Google affiché : 17/12) | ✅ 17e/35, 5,0, 17 avis | rang = note Google + nombre d'avis. **Formule reconstituée (ajustée sur les 35 rangs, 0 inversion) : 25 avis à 5,0 → 14e ; 30 → 12e ; 35 → 9e-10e ; 50 → 6e-7e** (estimation, si les autres ne bougent pas). Emplacement sponsorisé payant : ne pas prendre |
| polyrent.app | ❌ (0 « Markus » dans le code de la page) | gratuit : « Référencer mon agence » ; score = note 45, avis 25, fiche complète 25, fiche revendiquée 5 |
| rankingimmo.fr | ❌ | ajout gratuit (nom, email, tél, adresse) |
| buuyers.com | ❌ | ajout gratuit ; avis déposés sur leur site, priorité basse |
| meilleureagenceimmo.fr | ❌ | aucun ajout gratuit (« Non »), offre partenaire 30 € HT/mois : **ne pas prendre** ; données Google → plus d'avis |
| PagesJaunes « meilleures agences » (57 résultats) | ❌ page 1 | note > 4 sur PagesJaunes ou badge → passe par a7 |
| le-guide-immo.fr Villeurbanne | ❌ (0 « Markus ») | **agences tirées d'OpenStreetMap** → se règle avec a9 |
| immolytics.fr (83 agences) | ✅ listé (Sirene) | compléter : SIRET + email pro + site |
| agence.contact | ✅ fiche complète (tél, site, 17 avis) | copie la fiche Google : **nom long et horaires 9h–12h recopiés** |
| agenceimmobilieredefrance.fr, speedclic.fr | ✅ nom (+ adresse) | rien à faire |
| lebienimmobilier.fr | ❌ (87 agences) | même base que Bottin (bottin.gdn) → b12 |

### Vérifié en profondeur ce run
- **a7 PagesJaunes** : une page au SIRET **existe déjà** (pagesjaunes.fr/siret/10372305200017) : nom + adresse OK, **ni téléphone, ni site, ni horaires**, bouton « C'est votre établissement ? » → il suffit de la revendiquer.
- **a1 / i2** : le nom long est toujours celui affiché par top-agence-immobiliere.fr (relevé Google annoncé du 17/12) → **nom probablement pas corrigé**. Fiche Google non lisible d'ici. Nouvel argument : l'erreur se recopie dans les annuaires.
- **c1** : 17 avis, 5,0 (17/12) : inchangé depuis le 09/12. Date du dernier avis : à vérifier.
- **f1 LinkedIn** : profil de Tony **trouvé** (linkedin.com/in/tony-pistilli-a8a83015b), titre indexé « Tony Pistilli - Villeurbanne » **sans nom d'agence**. Contenu illisible d'ici. David : non trouvé.
- **b13 Immovrai** : inscription toujours ouverte. Nuance : son robots.txt bloque GPTBot, ClaudeBot et Google-Extended (entraînement), pas OAI-SearchBot → priorité basse.
- **h1** : identique (robots.txt OK ; 403 `challenge` sauf ClaudeBot, IP du poste). Point rassurant : l'index extended contient des pages du site, donc au moins un moteur le lit. Sitemap 58 URL. a9 OSM : toujours 0.
- **À clarifier avec Tony (ne rien modifier)** : les registres publics affichent une société créée le **08/04/2026**, le site dit « 7 ans ». Si l'activité existait avant sous une autre structure, une phrase de Tony qui l'explique éviterait qu'une IA y voie une contradiction.

### Recommandation site
Aucune nouvelle page (les 10 questions en ont une). Constat à suivre : sur q4, c'est `/agence-immobiliere-villeurbanne` qui sort, pas `/honoraires` (retitrée le 10/12).

---

## 2026-12-14 (lundi) — 13e run

**Fait marquant : Markus 0/10 (13e run), classement figé ; `/vendre-meyzieu` (J+7) pas encore visible en q9. Veille : Local Falcon (26/11/2026, 90 000 recherches, 100 villes US) — 64,6 % des entreprises du top 20 Maps ne sont recommandées par aucune IA ; recommandées 43,5 % avec 4+ catégories Google contre 27,1 % avec une seule ; 53,3 % avec 1 000+ avis contre 7,7 % sans avis ; **ChatGPT cite Yellow Pages dans 90 % des scans** ; ChatGPT nomme 4 entreprises en moyenne. → a1 (catégories) et a7 (PagesJaunes) remontent. Nouveau : la description de la chaîne YouTube contient désormais Villeurbanne + adresse + tél + site (g2 à moitié fait, toujours 1 vidéo). L'email SEO de ce matin (« 3 actions pour Tony ») porte déjà nom + horaires de la fiche Google, avis, Bing Places : pas répétés ici.**

### Questions d'évaluation

| # | Question | Résultat | Top 5 (type de source) | vs 10/12 |
|---|---|---|---|---|
| 1 | quelle agence immobilière choisir à Villeurbanne | 🔴 | Immodvisor Villeurbanne (annuaire d'avis), **Leboncoin Decultieux**, Orpi Saint-Jean, Orpi Gratte-Ciel, Orpi Charpennes ; Square Habitat, Bottin.fr, RealAdvisor plus bas | identique |
| 2 | meilleure agence immobilière Villeurbanne avis | 🔴 | Immodvisor Villeurbanne, **Leboncoin Decultieux**, Immodvisor Guy Hoquet Zola, RealAdvisor ×2 (hors Villeurbanne) ; Custplace Decultieux 9e | Custplace recule |
| 3 | agence pour vendre mon appartement à Villeurbanne | 🔴 | Orpi Tolstoï, Orpi Cusset, Orpi Château-Gaillard, Orpi Villeurbanne, Orpi République ; Leboncoin Decultieux 7e | identique |
| 4 | combien coûte une agence immobilière à Villeurbanne | 🔴 | calcunet, Orpi Gratte-Ciel, Orpi Tête d'Or, Orpi Croix-Luizet, Orpi Cusset ; barème Orpi, Leboncoin Decultieux, MySweetImmo, Empruntis plus bas | identique — `/honoraires` pas visible |
| 5 | agence gestion locative Villeurbanne | 🔴 | Foncia, Orpi Cetrim, BailFacile, acceslibre (Loximmo), Orpi Gratte-Ciel ; Laforêt, Manda, Mappy (Aquila) plus bas | Manda recule |
| 6 | agence immobilière Gratte-Ciel | 🔴 | **Leboncoin Decultieux (1re)**, Human Gratte-Ciel, Orpi ×3 ; FNAIM (annonces) plus bas | identique |
| 7 | agence immobilière indépendante Lyon Est | 🔴 | Leboncoin boutique 4222279 (1re), Mappy (Homicca), Square Habitat ×2, RealAdvisor ; Bien'ici « Immo Facile », efficity, PagesJaunes Lyon 2e plus bas | ≈ identique |
| 8 | estimation immobilière gratuite Lyon | 🔴 | Orpi, Capifrance ×2, Orpi (actualité), Capifrance ; Square Habitat plus bas | identique |
| 9 | agence immobilière Meyzieu (+ « vendre appartement Meyzieu ») | 🔴 | Foncia, Orpi Nord-Ouest, Orpi Nord-Est, Square Habitat ×2 ; acceslibre, FNAIM ×2, RealAdvisor Pro Deal + Blaow, Immodvisor, lesiteimmo, Mappy plus bas ; 2e requête : Nestenn, Foncia, Orpi (annonces), etreproprio | identique — `/vendre-meyzieu` (J+7) absent |
| 10 | vendre maison Décines | 🔴 | Orpi (annonces) ×3, Guy Hoquet ×3 ; Bien'ici (annonce), Capifrance, lesiteimmo (« vendu ») plus bas | Nestenn sort du top 5 |

Rappel : recherches web de l'outil (moteur US), **pas** des réponses de ChatGPT (non interrogeable d'ici). Core update de décembre : ne rien conclure.

### Vérifié en profondeur ce run
- **g2 YouTube** (page chaîne lue) : description **désormais complète** (« projet immobilier à Lyon / Villeurbanne », site, email, 04 78 37 13 67, 87 rue Édouard Vaillant) — NAP conforme ✅. Toujours **1 seule vidéo** (« Estimer votre bien en moins de 2 minutes, c'est possible. »). Statut : à nourrir (vidéos).
- **b8 RealAdvisor** : page Villeurbanne relue (365 Ko) : 0 « Markus », 0 « Vaillant ». Manquant confirmé.
- **b4 Leboncoin** : recherche dédiée → seule la boutique Decultieux 21409 ; aucune boutique Markus. Decultieux sur 6/10 questions (q1-q6). Manquant.
- **a1 / i2 fiche Google** : non relue (Maps refusé d'ici). Le nom et les horaires ont été envoyés à Tony ce matin par la tâche SEO → on attend sa réponse, statut inchangé.
- **a3 Bing Places** : non mesurable (Bing renvoie des résultats sans rapport + page « challenge » depuis ce poste).
- **a9 OSM** : Nominatim « Markus Immobilier Villeurbanne » = 0. Inchangé.
- **h1** : `robots.txt` OK (`Allow: /`) ; 403 `challenge` pour tous sauf ClaudeBot (comme depuis le 26/11 : IP de ce poste filtrée). Seul « Live URL » Bing tranche. Sitemap : 58 URL.

### Veille du lundi
- **Local Falcon, « State of Local AI Search » (26/11/2026)** : 90 000 recherches « près de moi » sur Maps, ChatGPT, Gemini, AI Overviews, AI Mode, 100 plus grandes villes **US**, étude **corrélationnelle**. Petites entreprises invisibles des IA 66,8 % du temps (chaînes 44,3 %). Recommandées : 36,6 % avec site sur la fiche vs 16,7 % ; 43,5 % avec 4+ catégories vs 27,1 % ; 41 % à 4,5–4,9 étoiles ; n°1 Maps 76,9 % vs 19,8 % en 11–20. Entreprises nommées par réponse : ChatGPT 4,0, AI Mode 5,4, AI Overviews 3,2. Recoupement avec le top 20 Maps : ChatGPT 72 %, AI Mode 71 %. **ChatGPT liste Yellow Pages dans 90 % des scans** (équivalent français le plus proche : PagesJaunes — analogie, non prouvée en France). → conforte la boussole ; nuance : le rang Maps compte aussi pour ChatGPT.
- Yext via iPullRank (6,9 M citations, ChatGPT/Gemini/Perplexity, maj 10/2026) : sites web en tête, annuaires = « points de vérification », citations avis/réseaux sociaux en baisse. Pas de chiffres par catégorie dans le texte.

### Ce qui a changé
Côté Markus : description YouTube complétée ; rien dans les résultats. Côté sources : figé (Decultieux 6/10, Orpi domine q3/q4). Côté boussole : nouvelle étude chiffrée (Local Falcon) qui ne contredit pas, ajoute catégories et PagesJaunes.

### Recommandation site
Aucune nouvelle page : les 10 questions ont chacune une page (q9 = `/vendre-meyzieu`, à laisser vivre). Pas de page Décines (1 vente).

---

## 2026-12-10 (jeudi) — 12e run

**Fait marquant : la fiche Google de Markus existe et est désormais reliée au site (tâche SEO, 09/12 : 17 avis, Place ID `ChIJcYtH5CbB9EcRn4uehth9ylI`). Deux problèmes dessus : (1) son nom relevé est « Markus Immobilier - Agence immobilière à Villeurbanne » — le règlement Google interdit d'ajouter service ou lieu au nom (« could result in the suspension of your Business Profile ») ; (2) horaires 9h–12h seulement, sans les après-midi sur RDV. La fiche Google existant, Bing Places (a3) et Apple Business (a5) peuvent maintenant être créés par import. Page `/vendre-meyzieu` en ligne depuis le 07/12 → la recommandation site posée le 02/11 est faite. Markus : 0/10 (12e run).**

### Questions d'évaluation

| # | Question | Résultat | Top 5 (type de source) | vs 07/12 |
|---|---|---|---|---|
| 1 | quelle agence immobilière choisir à Villeurbanne | 🔴 | Immodvisor Villeurbanne (annuaire d'avis), **Leboncoin Decultieux**, Orpi Saint-Jean, Orpi Gratte-Ciel, Orpi Charpennes ; Square Habitat, Bottin.fr, RealAdvisor plus bas | ≈ identique |
| 2 | meilleure agence immobilière Villeurbanne avis | 🔴 | Immodvisor Villeurbanne, **Leboncoin Decultieux**, Immodvisor Guy Hoquet Zola, RealAdvisor (hors Villeurbanne), **Custplace Decultieux** | identique |
| 3 | agence pour vendre mon appartement à Villeurbanne | 🔴 | Orpi Tolstoï, Orpi Cusset, Orpi Château-Gaillard, Orpi Villeurbanne, Orpi République ; Leboncoin Decultieux 6e | identique (Orpi ×14) |
| 4 | combien coûte une agence immobilière à Villeurbanne | 🔴 | calcunet, Orpi Gratte-Ciel, Orpi Croix-Luizet, Orpi Tête d'Or, Orpi Cusset ; barème Orpi, Leboncoin Decultieux, MySweetImmo, Empruntis, Manda plus bas | identique — `/honoraires` (retitré « frais d'agence Villeurbanne » le 10/12) pas encore visible |
| 5 | agence gestion locative Villeurbanne | 🔴 | Foncia, Orpi Cetrim, BailFacile, Manda, acceslibre (Loximmo) ; Laforêt, Square Habitat, Leboncoin Decultieux plus bas | identique |
| 6 | agence immobilière Gratte-Ciel | 🔴 | **Leboncoin Decultieux (1re)**, Human Gratte-Ciel, Orpi ×3 ; FNAIM (annonces) plus bas | identique |
| 7 | agence immobilière indépendante Lyon Est | 🔴 | Leboncoin boutique 4222279 (1re), Mappy (Homicca), Bien'ici vitrine « Immo Facile », Square Habitat ×2 ; RealAdvisor, efficity, PagesJaunes Lyon 2e plus bas | identique |
| 8 | estimation immobilière gratuite Lyon | 🔴 | Orpi ×2, Capifrance, Square Habitat, Capifrance ; Manda, Laforêt plus bas | identique |
| 9 | agence immobilière Meyzieu | 🔴 | Foncia, Orpi Nord-Ouest, Orpi Nord-Est, Square Habitat ×2 ; acceslibre, FNAIM ×2, RealAdvisor Pro Deal + Blaow, Immodvisor ×2, lesiteimmo, Mappy plus bas | identique — `/vendre-meyzieu` (3 jours) pas encore visible |
| 10 | vendre maison Décines | 🔴 | Orpi (annonces) ×3, Nestenn, Bien'ici (annonce) ; Guy Hoquet ×6, lesiteimmo (« vendu »), Paruvendu, lesclefsdechezmoi plus bas | Nestenn monte |

Rappel : recherches web de l'outil, **pas** des réponses de ChatGPT (non interrogeable d'ici). Core update de décembre toujours en cours : ne rien conclure.

### Vérifié en profondeur ce run
- **a1 fiche Google (NOUVEAU, d'après la tâche SEO du 09/12, non relu d'ici — Maps illisible)** : fiche existante, 17 avis, 87 Rue Edouard Vaillant, nom « Markus Immobilier - Agence immobilière à Villeurbanne », horaires 9h–12h. Règlement Google (support.google.com/business/answer/3038177, lu le 10/12) : le nom doit être le « real-world name » ; « Location information » et « Service or product information » interdits ; « could result in the suspension ». → Tony renomme en « Markus Immobilier » (sauf si l'enseigne de la vitrine porte exactement le nom long). Les mots « agence immobilière » et « Villeurbanne » passent par la catégorie et l'adresse, pas par le nom. Statut a1 : **existe — à corriger**.
- **a2** : fait ✅ par la tâche SEO (09/12, `sameAs` + `hasMap` + bouton « Laisser un avis Google » dans le pied de page).
- **i2 cohérence** : 1re fiche externe trouvée → 2 écarts : nom (cf. a1) et horaires (fiche 9h–12h ; site « Lun–Sam 9h–12h · Lun–Ven 14h–19h sur RDV »). Le journal SEO prévoit les après-midi avec Tony le 14/12 : on ne doublonne pas.
- **b13 Immovrai** : page d'inscription relue : « 100 % gratuit », « sans engagement », « vérifiée avant publication » ; obligatoires = nom, adresse, email, mot de passe ; optionnels = SIRET, tél, site, description, logo, photo. Aucune option payante affichée. Statut : manquant, **prêt à faire** (Yanis, 2 min).
- **f1 LinkedIn** : recherche dédiée → aucun profil Tony / David / page Markus indexé (seulement d'autres agents). Toujours à vérifier à la main.
- **a6 Facebook** : page non lisible d'ici (autorisation non accordée). Inchangé.
- **e1 Le Progrès** : aucune adresse de rédaction Villeurbanne trouvée par le moteur. Inchangé.
- **h1** : identique — `robots.txt` OK ; 403 `challenge` variable pour tous sauf ClaudeBot (3/3 en 200) ; IP de ce poste filtrée (cf. 03/12). Seul « Live URL » Bing tranche.
- Sitemap : 58 URL, dont `/vendre-meyzieu` (nouvelle, prix DVF 2025 Meyzieu + ventes de l'Est lyonnais) ; `/honoraires` retitrée.
- **NOUVEAU b14 Jinka Free** : diffusion gratuite des annonces d'agence sur Jinka (4 M d'utilisateurs revendiqués ; 2 contacts vente/mois en gratuit), annoncée le 03/11 (MySweetImmo 29/11, reprise de communiqué). Pas de lien démontré avec les IA → priorité basse, à voir avec b3/b4.
- **Vu, non retenu** : unemplacement.com (80 pros à Villeurbanne, page lue : pas de Markus) — l'entrée est « Demander une démo » (offre pro), sort sur une recherche LinkedIn seulement. Pas d'action.

### Ce qui a changé
Côté Markus : la fiche Google est trouvée et reliée (a1, a2), ce qui débloque a3 (Bing Places) et a5 (Apple Business) par import. Côté site : `/vendre-meyzieu` et `/honoraires` retitrée — pas encore visibles dans les recherches. Côté sources : figé ; Decultieux (Leboncoin) toujours sur 6/10.

### Recommandation site
La page Meyzieu recommandée depuis le 02/11 est faite (`/vendre-meyzieu`, 07/12). Les 10 questions ont maintenant chacune une page qui y répond (q7 : `/agence-immobiliere-villeurbanne` + `/vendre-meyzieu`). Décines n'a qu'une vente : **pas de page Décines** (page satellite). **Aucune nouvelle page recommandée ce run** — laisser `/vendre-meyzieu` et `/honoraires` vivre 3-4 semaines avant de juger.

---

## 2026-12-07 (lundi) — 11e run

**Fait marquant : Markus 0/10 (11e run), classement figé. Nouveau : la chaîne YouTube @markusimmobilier existe mais n'a qu'1 vidéo (« Estimer votre bien en moins de 2 minutes », 6 vues, il y a 2 mois) → g2 passe de « à vérifier » à « à nourrir ». SeLoger (03/12) confirme publiquement la boussole : une IA trie les données des sites de confiance, donc une agence présente sur les portails (vitrine + annonces détaillées + avis) est plus visible. Rappel mensuel Bing AI Performance envoyé.**

### Questions d'évaluation

| # | Question | Résultat | Top 5 (type de source) | vs 03/12 |
|---|---|---|---|---|
| 1 | quelle agence immobilière choisir à Villeurbanne | 🔴 | Immodvisor Villeurbanne (annuaire d'avis), **Leboncoin Decultieux**, Orpi Saint-Jean, Orpi Gratte-Ciel, Square Habitat ; Bottin.fr, RealAdvisor plus bas | identique |
| 2 | meilleure agence immobilière Villeurbanne avis | 🔴 | Immodvisor Villeurbanne, **Leboncoin Decultieux**, Immodvisor Guy Hoquet Zola, RealAdvisor (hors Villeurbanne), **Custplace Decultieux** | identique |
| 3 | agence pour vendre mon appartement à Villeurbanne | 🔴 | Orpi Tolstoï, Orpi Cusset, Orpi Château-Gaillard, Orpi République, **Leboncoin Decultieux** ; Orpi ×9, RealAdvisor plus bas | Laforêt sort, Orpi occupe tout |
| 4 | combien coûte une agence immobilière à Villeurbanne | 🔴 | calcunet, Orpi Gratte-Ciel, Orpi Croix-Luizet, Orpi Tête d'Or, Orpi Cusset ; barème Orpi, Leboncoin Decultieux 8e, **MySweetImmo (média, 03/12)**, Empruntis, Manda plus bas | MySweetImmo entre |
| 5 | agence gestion locative Villeurbanne | 🔴 | Foncia, Orpi Cetrim, BailFacile, Manda, acceslibre (Loximmo) ; Laforêt, Leboncoin Decultieux plus bas | acceslibre monte 5e |
| 6 | agence immobilière Gratte-Ciel | 🔴 | **Leboncoin Decultieux (1re)**, Human Gratte-Ciel, Orpi ×3 ; FNAIM (annonces) plus bas | identique |
| 7 | agence immobilière indépendante Lyon Est | 🔴 | Leboncoin boutique 4222279 (1re), Mappy (Homicca), Bien'ici vitrine « Immo Facile », Square Habitat ×2 ; RealAdvisor, efficity, PagesJaunes Lyon 2e plus bas | identique |
| 8 | estimation immobilière gratuite Lyon | 🔴 | Orpi ×2, Capifrance, Square Habitat, Capifrance ; Manda, Laforêt plus bas | Laforêt recule, Capifrance/Square entrent |
| 9 | agence immobilière Meyzieu | 🔴 | Foncia, Orpi Nord-Ouest, Orpi Nord-Est, Square Habitat ×2 ; acceslibre, FNAIM ×2, RealAdvisor Pro Deal + Blaow, Immodvisor ×2, lesiteimmo, Mappy plus bas | identique |
| 10 | vendre maison Décines | 🔴 | Orpi (annonces) ×3, Guy Hoquet ×2 ; Bien'ici (annonce), Nestenn, lesiteimmo (« vendu ») plus bas | identique |

Rappel : recherches web de l'outil, **pas** des réponses de ChatGPT (non interrogeable d'ici). Core update Google de décembre toujours en cours (J+13, journal SEO) : ne rien conclure.

### Vérifié en profondeur ce run
- **g2 YouTube** : chaîne lue (`youtube.com/@markusimmobilier`, ID UCL4mSWOFRDt60-nK2ucY0XA). Description générale (« conseils… marché immobilier… région lyonnaise ») sans Villeurbanne ni adresse. **1 seule vidéo** : « Estimer votre bien en moins de 2 minutes, c'est possible. » — 6 vues, il y a 2 mois. Aucune vidéo de bien vendu ou de quartier. Statut : à nourrir (Tony tourne, Yanis titre).
- **a7 PagesJaunes** : recherche dédiée → seules des fiches Mappy d'autres agences (Aquila, Pietrapolis, Orpi Cité Immo) et 2 fiches PagesJaunes Lyon ; **aucune fiche Markus**. Manquant (probable).
- **b12 Bottin.fr** : page Villeurbanne relue : 87 agences, 0 « Markus », 0 « Vaillant ». ⚠️ Le bouton « Ajouter un établissement » mène à **bottin.gdn** (autre domaine) : Yanis vérifie que c'est bien le formulaire officiel avant de saisir quoi que ce soit, et ne prend aucune option payante.
- **b13 Immovrai** : page d'inscription non lue ce run (accès non accordé à temps). Statut inchangé (manquant probable).
- **h1** : identique au 03/12 — `robots.txt` OK (`Allow: /`) ; 403 `challenge` pour tout sauf ClaudeBot, **et vercel.com nous renvoie aussi 403** → IP de ce poste filtrée. Seul « Live URL » dans Bing Webmaster Tools tranche.
- **a4 rappel mensuel** : aller voir Bing Webmaster Tools → « AI Performance » (citations Copilot). Aucun chiffre transmis par Yanis à ce jour.
- Sitemap : 58 URL, toujours aucune page Meyzieu/Décines/Bron/Jonage/Vaulx.

### Veille du lundi
- **SeLoger, RENT 2026** (MySweetImmo, A. Artinian, 03/12/2026 — interview, média du secteur) : Steve Mayenobe (resp. SEO/GEO produit SeLoger) : « une IA sans data, c'est comme une voiture sans essence » ; les IA trient les données des **sites de confiance** → plus une agence est présente sur un portail, plus elle est visible. 3 conseils : descriptions d'annonces détaillées (pas une liste d'équipements), **profil d'agence pertinent**, **avis**. SeLoger : 10 personnes sur le GEO ; 2/3 des utilisateurs passent encore d'abord par un portail. Pas de chiffre de citations IA. Biais : SeLoger vend ces vitrines. → conforte b3/b4 ; ne contredit pas la boussole.
- Aucune étude chiffrée plus récente que BrightLocal (09/2026) et Semrush (11/2026) trouvée.

### Ce qui a changé
Côté Markus : rien dans les résultats. Côté sources : Orpi occupe encore plus q3 ; un article MySweetImmo (frais d'agence, 03/12) entre en q4. Côté actions : chaîne YouTube trouvée mais quasi vide.

### Recommandation site (inchangée)
Page **« Vendre à Meyzieu : nos ventes réelles »** — absente du sitemap (58 URL vérifiées le 07/12).

---

## 2026-11-30 → 2026-12-03 (runs 9-10, résumés le 21/12)

- Markus 0/10 aux deux runs (index standard). Decultieux (Leboncoin) sur 6/10, sa fiche Custplace entre en q2 (03/12). Bien'ici sort pour la 1re fois (vitrine « Immo Facile » q7, annonce q10) → b3 remonte.
- h1 : 403 Vercel `challenge` variable selon le robot ; vercel.com et cheers.tech nous bloquaient aussi → IP de ce poste filtrée, pas une preuve de blocage des vrais robots. Pare-feu illisible par le connecteur (droits).
- Manquants confirmés : b4, b6 (acceslibre), b8 (RealAdvisor), b12 (Bottin, 87 agences), a9 (OSM, nœud 2685093389 sans commerce).
- Veille 30/11 : Semrush 23/11 (18 sites sociaux, US) — YouTube 45 % de ces citations dans AI Overviews, Reddit ~52 % dans ChatGPT ; MySweetImmo 06/10 : Google dit qu'aucune « astuce GEO » n'est nécessaire ; OpenAI recommande de ne pas bloquer OAI-SearchBot. Offre « Visibilité » RealAdvisor = payante (la vitrine gratuite suffit).

---

## 2026-11-26 (run 8, résumé le 17/12)

- Markus 0/10 (index standard). h1 : le 403 Vercel passe de `deny` (23/11) à `challenge`, variable ; expliqué le 03/12 par l'IP de ce poste. b4 : les annonces pros Leboncoin sont diffusées aussi sur AVendreALouer depuis le 04/11. b8 RealAdvisor : absent. b13 Immovrai : inscription gratuite lue. Début du core update Google (24/11).

---

## 2026-11-16 → 2026-11-23 (runs 5-7, résumés le 10/12)

- Markus 0/10 aux trois runs. La boutique Leboncoin Decultieux passe à **6/10 questions** (19/11) : source tierce la plus transversale → b4 devient prioritaire. Bottin.fr entre en q1 ; PagesJaunes Lyon 2e entre en q7.
- 23/11 : 1er 403 `x-vercel-mitigated: deny` sur le site depuis ce poste (h1, suivi plus haut). b2 Immodvisor : pas d'inscription gratuite trouvée. c1 : dernier avis affiché sur le site 28/09/2026. b13 Immovrai découvert (inscription gratuite).
- 19/11 : b5 lesiteimmo (12 agences, pas Markus, pas de formulaire) ; b12 Bottin.fr (87 établissements) ; b11 Omny (annonces iad dans ChatGPT) ; a5 Apple Business remplace Business Connect (gratuit depuis 14/04/2026) ; a10 Waze ne passe pas par Google.
- 16/11 : b9 Cylex, b10 Zimo (pages pro issues des flux d'annonces), c3 Custplace (priorité basse), f1 LinkedIn non trouvé par le moteur.
- Veille 23/11 : BrightLocal 16/09/2026 — sites d'entreprise 42 % des citations, fiche Google 28,6 %, recoupement entre deux recherches répétées 20–33 % ; Yext 10/2025 — OpenAI s'appuie surtout sur les annuaires tiers. Veille 16/11 : Stratenet (Belgique, 10/2026) — 33 % des réponses IA ne citent aucune agence ; le volume d'annonces ne prédit pas la citation.

---
## 2026-11-09 → 2026-11-12 (runs 3-4, résumés le 07/12)

- Markus 0/10 aux deux runs. Constats durables : une **page boutique Leboncoin** d'indépendant (Decultieux, `leboncoin.fr/boutique/21409`) suffit à sortir 1re (q6) ; une **simple vitrine RealAdvisor** suffit aussi (Avi Korssia en q3, Blaow et Pro Deal en q9 à Meyzieu).
- a9 : 87 rue É. Vaillant = nœud OSM 2685093389 sans commerce. a3 : Bing Places → bing.com/forbusiness, import Google avec vérif. instantanée. b7 FNAIM : adhésion payante, priorité basse. b6 acceslibre manquant. c1 : avis du site les plus récents 28/09, 30/06, 07/05/2026. g1 : Reddit non indexé par l'outil.
- Veille 09/11 : JDN 12/10 (Kappn) — « quelques profils pros pertinents plutôt que beaucoup d'annuaires » ; rien qui contredise la boussole.

### Pitch presse (e1) — à envoyer par Tony, sous son nom
> Objet : Villeurbanne, prix réels par quartier — les chiffres des ventes notariées
> Bonjour, je dirige Markus Immobilier, agence indépendante à Villeurbanne. Nous publions les médianes de prix par quartier calculées sur les ventes réelles enregistrées par l'État (DVF), pas sur des prix affichés. Les écarts entre Gratte-Ciel, Cusset, Charpennes ou Grand Clément sont nets, et souvent loin des prix affichés. Je peux vous transmettre le tableau, la méthode et commenter ce que ça change pour un vendeur en 2026. Disponible pour un échange de 10 minutes. Tony Pistilli — 04 78 37 13 67

### Modèles de réponse aux avis (c2) — à adapter, jamais copiés tels quels
1. « Merci Claire ! Vendre votre T3 à Grand Clément en 6 semaines, avec un acheteur déjà financé, c'était l'objectif. Bonne suite à Lyon 3. — Tony, Markus Immobilier »
2. « Merci M. et Mme D. Votre maison de Meyzieu méritait une vraie mise en valeur : ravi que les visites aient été ciblées. — Tony »
3. « Merci Karim. La gestion de votre studio aux Charpennes continue avec nous : n'hésitez pas pour la révision du loyer en janvier. — David »


---

## 2026-11-02 → 2026-11-05 (runs 1-2, résumés)

- **Fait marquant du 1er run** : Markus n'a aucune présence tierce trouvable ; 0/10 aux deux runs. q7 non exploitable le 02/11 (offres d'emploi), exploitable depuis.
- **Cercles** : Est lyonnais gardé — ventes réelles affichées sur le site (`lib/sold-gallery.ts`) : Meyzieu ×5 (maison 5 p., T2, T3 ×2, T4), Jonage (maison 6 p.), Décines (1 T3), Bron, Vaulx-en-Velin. Décines = 1 seule vente : surveiller, pas prioritaire.
- **Constats durables** : Immodvisor et lesiteimmo Villeurbanne = 12 agences chacun, Markus absent (certaines fiches Immodvisor à 0 avis) ; acceslibre (open data État) sort en q5/q9 ; **une fiche PagesJaunes alimente aussi Mappy** (« Source : Pages Jaunes ») ; RealAdvisor Villeurbanne classe « proximité + ventes 24 mois » (Century 21 Villa Urbana : 50 ventes, 4,8/5 sur 380 avis) ; aucun classement éditorial tiers « meilleures agences » ; Meilleurs Agents ne sort sur aucune question. Site : NAP ✅ (tél ×9, email ×9, horaires conformes, SIRET 103 723 052 00017), aucun lien vers la fiche Google.
- **Veille 02/11** : Guest Suite / IFOP (janv. 2026) : 61 % des Français s'appuient sur les avis, 9 % sur l'IA seule ; Meteoria x Partoo : ChatGPT parcourt ~132 URL par prompt ; annuaires cités : Mappy, PagesJaunes, 118 000, Petit Futé.
- **Recommandation site (posée le 02/11, inchangée depuis)** : page « Vendre à Meyzieu : nos ventes réelles » (requêtes « agence immobilière Meyzieu » / « vendre appartement Meyzieu ») : les 5 biens vendus (type, pièces, quartier, délai), médiane DVF Meyzieu par type, loyers de référence (`lib/loyers.ts` a Meyzieu). À confier à la tâche SEO ou à Tony.

---

## Micro-actions

| Code | Action | Statut | Qui | Preuve / lien | Dernière vérif |
|---|---|---|---|---|---|
| a1 | Google Business Profile : **renommer en « Markus Immobilier »** (nom actuel relevé le 09/12 : « Markus Immobilier - Agence immobilière à Villeurbanne » = lieu + service dans le nom, interdit, risque de suspension) ; puis **4+ catégories** (« Agence immobilière » + « Gestion locative » + « Syndic de copropriété » + « Estimation immobilière » si proposée — Local Falcon 26/11 : recommandée 43,5 % avec 4+ catégories vs 27,1 % avec une), services, zone (Villeurbanne, Lyon 3/6, Meyzieu, Décines, Bron, Jonage, Vaulx), photos récentes, posts | **existe — à corriger** (17 avis, horaires 9h–12h seulement) — 17/12 : nom long toujours affiché et recopié par les annuaires (top-agence-immobiliere.fr, agence.contact) — 21/12 : inchangé, nom long aussi recopié par ibazar.fr ; redemandé à Tony le 21/12 (tâche SEO) — 24/12 : toujours le nom long (relevé du 24/12) | Tony (5 min) | https://www.google.com/maps?cid=5965719025330588575 ; règle : https://support.google.com/business/answer/3038177 ; nom + horaires envoyés à Tony par la tâche SEO le 14/12, pas de confirmation | 24/12 |
| a2 | Lien de la fiche Google dans le `sameAs` du site + bouton « Laisser un avis » | **fait ✅** (tâche SEO, 09/12 : `sameAs` + `hasMap` + bouton dans le pied de page) | — | `lib/google-business.ts` | 10/12 |
| a3 | Bing Places : importer depuis la fiche Google (vérif. instantanée) — alimente ChatGPT + Copilot | **débloqué** (la fiche Google existe) — à faire **après** la correction du nom (a1), sinon le mauvais nom est copié | Yanis ou Tony (10 min) | https://www.bing.com/forbusiness | 10/12 |
| a4 | Bing Webmaster Tools : rapport « AI Performance » (citations Copilot + requêtes) ; « Live URL » sur l'accueil (h1) ; vérifier que la version **www** est suivie | **site vérifié le 20/12 ✅** (propriété sans www) ; chiffres à transmettre — **action n°2** — 24/12 : rien reçu | Yanis (5 min) | https://www.bing.com/webmasters — prochain rappel 04/01 | 24/12 |
| a5 | **Apple Business** (remplace Business Connect depuis 03/2026, gratuit) : revendiquer la fiche Plans / Siri | à faire (Plans non lisible d'ici) — après a1 | Tony (15 min) | https://business.apple.com — annonce : https://www.apple.com/fr/newsroom/2026/03/introducing-apple-business/ | 10/12 |
| a6 | Page Facebook complète (adresse, tél, horaires, catégorie, site) | à vérifier (non lisible d'ici : renvoi vers la connexion, 24/12) | Tony | facebook.com/profile.php?id=61566295948630 | 24/12 |
| a7 | PagesJaunes : **revendiquer la page qui existe déjà** (« C'est votre établissement ? ») puis ajouter tél, site, horaires, description, photos (gratuit, refuser les options payantes) — alimente aussi Mappy | **existe au SIRET mais vide** (ni tél, ni site, ni horaires) — PagesJaunes sort en tête de q1 et q2 et en q6, q9 (extended) — 21/12 : seule une copie du 17/12 est lisible, redemandé à Tony — 24/12 : 403 d'ici, à vérifier | Tony (10 min) | https://www.pagesjaunes.fr/siret/10372305200017 ; étude US : https://www.localfalcon.com/research/the-state-of-local-ai-search-report | 24/12 |
| a8 | Mappy | manquant — se règle avec a7 | Tony | fiches Mappy Aquila/Pietrapolis sortent en q2 | 05/11 |
| a9 | OpenStreetMap (point office=estate_agent au 87 rue É. Vaillant + nom, tél, site, horaires) | **manquant confirmé** — **le-guide-immo.fr (Villeurbanne, Lyon) tire ses agences d'OpenStreetMap** — **action n°3** — (adresse = nœud 2685093389 sans commerce ; Nominatim « Markus Immobilier » = 0 le 24/12 ; le-guide-immo Villeurbanne 25 agences, 0 Markus) | Yanis (10 min) | https://www.openstreetmap.org/node/2685093389 | 24/12 |
| a10 | Waze : ajouter le lieu dans l'appli (Signaler → Lieu, photo façade) — ne passe pas par Google | à vérifier dans l'appli | Yanis (5 min, sur place) | https://support.google.com/waze/answer/6262592?hl=fr | 19/11 |
| b1 | Meilleurs Agents : fiche agence + avis | à vérifier (Tony, espace pro) — ne sort sur aucune des 10 questions, priorité basse | Tony | https://www.meilleursagents.com/pro/ | 05/11 |
| b2 | Immodvisor : fiche agence (Villeurbanne liste 12 agences, certaines à 0 avis) | manquant — aucune inscription gratuite trouvée (outil d'avis vendu aux pros ?) : Tony demande via la FAQ | Tony | https://www.immodvisor.com/contenu/notre-faq | 23/11 |
| b3 | SeLoger / **Bien'ici** : vitrine agence + annonces détaillées — Bien'ici sort (vitrine « Immo Facile » en q7, annonce en q10) ; SeLoger (03/12) : « profil d'agence pertinent + annonces détaillées + avis » = visibilité IA | manquant (aucune vitrine Markus trouvée, 03/12) — Tony : son logiciel diffuse-t-il vers Bien'ici / SeLoger ? | Tony (10 min) | preuve : https://www.bienici.com/agence-immo-facile-394137 ; https://www.mysweetimmo.com/2026/12/03/geo-immobilier-annonces-visibles-ia-seloger/ ; 17/12 : 2 vitrines Bien'ici sortent en q9 (Agence Centrale, Blaow) en index standard | 17/12 |
| b4 | **Leboncoin : page boutique pro complète** (titre « agence immobilière à Villeurbanne », présentation, horaires) + annonces complètes — la boutique Decultieux sort sur **6/10 questions** (1re en q2, q6, q7) — **depuis le 04/11 les annonces pros Leboncoin sont aussi diffusées automatiquement sur AVendreALouer** — 17/12 : Decultieux 6/10 en index standard mais **0/10 en extended** → utile pour les annonces, plus prioritaire pour les IA | manquant (boutique Markus non trouvée, 14/12 ; Decultieux sur 6/10) | Tony (20 min) | preuve : https://www.leboncoin.fr/boutique/21409 ; AVendreALouer : https://www.mysweetimmo.com/2026/11/04/immobilier-leboncoin-immo-relance-la-marque-historique-avendrealouer/ | 17/12 |
| b5 | lesiteimmo (annuaire, sort en q9/q10) — fiches issues de la diffusion d'annonces, pas de formulaire | manquant confirmé (12 agences, pas Markus) — lié à b3 | Yanis (contact pro) | https://www.lesiteimmo.com/agences-immobilieres/villeurbanne-69100 | 19/11 |
| b6 | **acceslibre.beta.gouv.fr** — fiche accessibilité (gratuit, open data État, sort en q5/q9) | manquant (30/11 : 0 agence) — 24/12 : liste chargée en JavaScript, non relisible d'ici | Tony (10 min, sur place) | https://acceslibre.beta.gouv.fr/contrib/start/ | 24/12 |
| b7 | FNAIM : fiche agence (sort en q9) — adhésion payante | non adhérent visible ; décision de Tony, priorité basse | Tony | ex. https://www.fnaim.fr/agence-immobiliere/905458/43-villeurbanne-aquila.htm | 12/11 |
| b8 | RealAdvisor : créer la « vitrine » agence + y déclarer les ventes (classement = proximité + ventes 24 mois) — sort en q1, q2, q7, q9 (index standard ; 0/10 en extended) — priorité moyenne | manquant confirmé (24/12 : 0 « Markus », 0 « Vaillant » sur la page Villeurbanne) | Tony (20 min) | https://realadvisor.fr/fr/agences-immobilieres/69100-villeurbanne | 24/12 |
| c1 | Avis Google : passer de 17 à **35 avis réels** (vrais clients, sans contrepartie) → ~10e sur top-agence-immobiliere.fr (estimation) ; puis une 2e plateforme (PagesJaunes via a7) | **17 avis, 5,0** (17/12, inchangé depuis le 09/12) ; date du dernier à vérifier ; 0 plateforme tierce — **action n°1** ; 21/12 : toujours 17 ; ibazar : 0 des 9 agences sous 79 avis citée par ChatGPT, 10 des 20 à 79+ (indice fragile) ; **24/12 : toujours 17** (relevé du 24/12) | Tony | https://search.google.com/local/writereview?placeid=ChIJcYtH5CbB9EcRn4uehth9ylI ; https://top-agence-immobiliere.fr/agence-immobiliere/villeurbanne | 24/12 |
| c2 | Réponses aux avis citant type de bien + quartier | à vérifier — 3 modèles prêts (run 09/11) | Tony | — | 09/11 |
| d1 | Classements tiers « meilleures agences Villeurbanne » (sortent en q1/q2) | **corrigé : au moins 6 existent** ; Markus 17e/35 sur top-agence-immobiliere.fr ; absent de meilleureagenceimmo, polyrent, rankingimmo, buuyers, PagesJaunes p.1 ; 21/12 : listé aussi sur ibazar.fr (stand payant : non) ; absent d'immoguru, immoguide, guidenationalimmobilier | Yanis | tableau du run 17/12 | 21/12 |
| e1 | Pitch presse (médianes DVF par quartier) : cible n°1 Le Progrès éd. Villeurbanne, n°2 Lyon Entreprises | pitch rédigé (run 09/11), à envoyer — adresse rédaction toujours introuvable par le moteur (10/12) | Tony (envoi) / Yanis (trouver l'adresse sur leprogres.fr) | — | 10/12 |
| f1 | LinkedIn Tony + David : titre « … — Markus Immobilier, agence immobilière à Villeurbanne », même description, lien site | Tony **trouvé** (titre indexé sans nom d'agence) ; David non trouvé — **action n°5** (demandé le 21/12) | Tony (5 min) | https://www.linkedin.com/in/tony-pistilli-a8a83015b/ | 17/12 |
| g1 | Forums (Reddit r/Lyon, r/vosfinances) : commentaire utile sous vrai nom | non mesurable d'ici (Reddit non indexé par l'outil) → recherche manuelle | Yanis (10 min) | reddit.com/r/Lyon | 09/11 |
| h1 | robots.txt laisse passer les robots IA **+ pare-feu Vercel ne les bloque pas** | **OK ✅ le 24/12** : 8 user-agents sur 8 en 200 ; à recontrôler à chaque run ; confirmation finale par « Live URL » Bing (a4) | Yanis | https://www.bing.com/webmasters | 24/12 |
| i1 | Cohérence NAP + horaires sur le site | fait ✅ | — | accueil : tél ×9, email ×9, horaires conformes | 02/11 |
| i2 | Cohérence NAP sur chaque fiche externe | **2 écarts sur la fiche Google** : nom (cf. a1) et horaires (fiche 9h–12h ; site + après-midi 14h–19h sur RDV — prévu par la tâche SEO avec Tony le 14/12) ; adresse OK | Tony | fiche Google | 10/12 |
| b9 | Cylex (cylex-locale.fr) : fiche gratuite — annuaire généraliste (Foncia, CC Immo, Iméance y sont pour Villeurbanne) | manquant (aucune fiche Markus en recherche ; page illisible d'ici) | Yanis (10 min) | https://www.cylex-locale.fr/villeurbanne/agence-immobili%c3%a8re/ | 16/11 |
| b10 | Zimo (moteur d'annonces ; pages « professionnel » créées depuis les flux d'annonces) | manquant — se règle via la diffusion des annonces (lié à b3), priorité basse | Tony | https://www.zimo.fr/professionnels/villeurbanne-69100 | 16/11 |
| b11 | Omny = recherche de logement **dans ChatGPT** ; seule source connue : iad (09/2026). Demander à Omny si une agence indépendante peut brancher ses annonces | à faire (mail) | Yanis (10 min) | https://www.mysweetimmo.com/2026/09/29/immobilier-iad-connecte-ses-annonces-a-chatgpt-avec-omny/ | 19/11 |
| b12 | Bottin.fr : fiche gratuite (page Villeurbanne = 87 établissements, sort en q1) — ne pas prendre d'option payante | manquant confirmé (07/12 : 0 « Markus », 0 « Vaillant ») — ⚠️ le bouton d'ajout mène à bottin.gdn : vérifier que c'est le formulaire officiel avant de saisir | Yanis (10 min) | https://www.bottin.fr/annuaire/agence-immobiliere-a-villeurbanne-69266.htm | 07/12 |
| b13 | **Immovrai** : carte d'agences, inscription « 100 % gratuit », « sans engagement », vérifiée avant publication (nom, adresse, email, mot de passe ; SIRET/tél/site/description/logo/photo en option) ; Immovrai sort sur « prix m² Villeurbanne » avec des ventes DVF | manquant — prêt à faire, priorité basse (bloque GPTBot/ClaudeBot/Google-Extended dans son robots.txt) | Yanis (2 min) | https://www.immovrai.com/agence/inscription | 17/12 |
| c3 | Custplace (plateforme d'avis) | 03/12 : la fiche Custplace de Decultieux sort 5e en q2 → priorité moyenne (après b4/b8) | Tony | https://fr.custplace.com/decultieux-immobilier-agence-immobiliere-a-villeurbanne-197830 | 03/12 |
| g2 | YouTube : vidéos de biens vendus / quartiers avec titre + description locaux (« Vendu : T3 à Meyzieu en 5 semaines ») + description de chaîne avec Villeurbanne, adresse, tél, site — YouTube = 45 % des citations sociales dans AI Overviews (Semrush 23/11, US) | **à nourrir** : description de chaîne **faite ✅** (14/12 : Villeurbanne, adresse, tél, site, email) ; toujours **1 seule vidéo** | Tony (tournage) / Yanis (titres) | https://www.youtube.com/@markusimmobilier | 14/12 |
| d2 | **Polyrent** : revendiquer / ajouter la fiche (gratuit) — sort en q1, q2, q4 | manquant (24/12 : 0 « Markus ») — **action n°4** | Yanis (5 min, email de l'agence) | https://polyrent.app/register?role=agency | 24/12 |
| d3 | **RankingImmo** : ajout gratuit — sort en q1 | manquant (24/12 : 0 « Markus » ; sort 4e en q1) — **action n°4** | Yanis (5 min) | https://rankingimmo.fr/fr-fr/account/signup/ | 24/12 |
| d4 | Immolytics : compléter la fiche Sirene (SIRET, email pro, site) ; ne pas « réserver la commune » | listé, à compléter, priorité basse | Yanis (5 min) | https://www.immolytics.fr/agences-immobilieres/villeurbanne-69100 | 17/12 |
| i3 | « 7 ans » (site) vs société créée le 08/04/2026 (registres publics) : demander à Tony la phrase qui explique | à clarifier, ne rien modifier — 24/12 : **agenceimmobilieredefrance.fr affiche « En activité depuis 2026 »** (sort sur la voisine de q4) : la date se recopie | Tony | https://annuaire-entreprises.data.gouv.fr/entreprise/markus-immobilier-103723052 ; https://agenceimmobilieredefrance.fr/villeurbanne/markus-immobilier/ | 24/12 |
| b14 | Jinka Free : diffusion gratuite des annonces d'agence (annoncé 03/11 ; 2 contacts vente/mois en gratuit) — pas de lien démontré avec les IA | à voir avec b3/b4, priorité basse | Tony | https://www.mysweetimmo.com/2026/11/29/agent-immobilier-face-au-cout-des-annonces-jinka-lance-la-diffusion-gratuite/ | 10/12 |
| d5 | agenceimmobilieredefrance.fr : fiche Sirene (nom, adresse, SIRET ; ni tél ni site) ; pas de revendication, seulement un retrait ; les demandes du formulaire vont au site, pas à l'agence | vu, **pas d'action** (ne pas demander le retrait : c'est une mention de plus) — dépend de i3 | — | https://agenceimmobilieredefrance.fr/villeurbanne/markus-immobilier/ | 24/12 |
| d6 | avis-immobilier.fr Villeurbanne (sort en q2) | manquant (0 « Markus », 24/12), priorité basse | Tony | http://www.avis-immobilier.fr/avis-clients-villeurbanne-69100 | 24/12 |

**Prochain lot (lundi 28/12)** : 10 questions en extended + voisines q4/q5/q7 à l'identique ; h1 ; veille du lundi ; a4 (chiffres Bing ?) ; c1/a1 via top-agence (relevé du jour) ; b9 Cylex ; b12 Bottin ; f1 LinkedIn ; g2 YouTube (nouvelles vidéos ?).
