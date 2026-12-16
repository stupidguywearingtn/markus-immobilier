/**
 * Contenu du blog Markus Immobilier — 12 articles SEO (longue traîne locale).
 * Un article = une page /blog/[slug]. Chaque article pointe (lien interne) vers
 * une page « argent » (estimation, vendre, acheter, gestion locative).
 *
 * NB chiffres : « prix-immobilier-villeurbanne-2026 » publie des prix €/m² par
 * quartier **calculés** à partir de la base DVF (data.gouv.fr / Etalab) croisée
 * avec les contours de quartiers de la Métropole de Lyon — méthode et date
 * d'extraction affichées dans l'article. Ne jamais y écrire un prix qui ne
 * vienne pas de ce calcul.
 *
 * « ou-acheter-villeurbanne-quartiers » réutilise EXACTEMENT les mêmes médianes
 * (angle acheteur : budget → surface, liquidité, résistance depuis 2022) et
 * « estimation-en-ligne-ou-agence » publie la DISPERSION autour de ces mêmes
 * médianes (quartiles, écart en euros, part des ventes estimées à moins de 10 %
 * près — extraction du 11/09/2026, médianes revérifiées identiques à celles du
 * 07/09). Si les médianes sont un jour recalculées, les trois articles — plus le
 * tableau REPERES de /estimation-immobiliere-villeurbanne — doivent être mis à
 * jour ensemble, sinon le site se contredit d'une page à l'autre.
 * Depuis le 16/12/2026, « ou-acheter-villeurbanne-quartiers » reprend aussi tel
 * quel le tableau S1 2026 par quartier de « investir-locatif-lyon ».
 *
 * Depuis le 16/09/2026, trois articles de plus CITENT (sans les recalculer) des
 * chiffres issus de ces mêmes médianes, et doivent donc suivre le même sort :
 *   - « vendre-sans-agence »        → prix médian 195 000 € et les 11 700 €
 *                                     d'honoraires qui en découlent ;
 *   - « frais-de-notaire-lyon-2026 »→ prix médian 195 000 € ;
 *   - « capacite-emprunt-immobilier » → 250 000 € = 65 m² à Gratte-Ciel /
 *                                     91 m² à Cyprian – Les Brosses.
 *
 * Depuis le 29/09/2026, « frais-de-notaire-lyon-2026 » est celui qui dépend LE
 * PLUS de lib/quartiers.ts : il reprend les 7 médianes de quartier, la surface
 * médiane (62 m²), le prix médian communal et les 4 prix médians par typologie
 * (T1 115 000, T2 170 000, T3 226 250, T4 255 000), et en DÉRIVE des montants de
 * taxes et d'émoluments à l'euro près. Si les médianes bougent, ses trois
 * tableaux et les montants cités dans le texte et dans la FAQ doivent être
 * RECALCULÉS (script de calcul consigné dans SEO-JOURNAL.md, entrée du
 * 29/09/2026), jamais patchés à la main.
 * ⚠️ Ses taux fiscaux ont leur propre péremption, indépendante de DVF : le taux
 * de 5,00 % voté par la Métropole de Lyon vient du tableau DGFiP « au 1ᵉʳ juin
 * 2026 » (impots.gouv.fr publie une nouvelle version régulièrement), et la
 * fenêtre de majoration se referme le 31/03/2028. À revérifier à chaque
 * nouvelle version du tableau, et impérativement avant avril 2028.
 * ↳ Revérifié le 17/10/2026 : dmto_2026-06.pdf est TOUJOURS la dernière version
 *   publiée (dmto_2026-09 et dmto_2026-10 répondent 404), la ligne « 69 Métropole
 *   de Lyon » porte toujours 5,00 % / 4,50 % sans abattement ni taux réduit, et
 *   les deux seules communes à réduction restent Lamentin (971) et Tsingoni (976).
 *   L'article 116 de la LF 2025 a en revanche été RÉÉCRIT par l'article 121 de la
 *   loi n° 2026-103 du 19/02/2026 (LF 2026) : la date de fin du 31/03/2028 est
 *   inchangée, seule la prise d'effet des délibérations a été échelonnée. La
 *   doctrine de référence est désormais BOI-ENR-DMTOI-10-20 § 105 à 109 (17/06/2026).
 *   Le test d'URL à rejouer : curl -sIL .../notaires/dmto/dmto_AAAA-MM.pdf
 *
 * Depuis le 27/09/2026, « investir-locatif-lyon » met les médianes DVF EN REGARD
 * des prix affichés par trois sites tiers (cpim.fr, moninvestimmo.com,
 * trackstone.fr), relevés en téléchargeant chaque page le 27/09/2026 et datés
 * dans les légendes. Il cite la médiane communale (3 567 €/m²), quatre médianes
 * de quartier (Charpennes – Tonkin 3 524, Gratte-Ciel 3 846, Buers –
 * Croix-Luizet 3 271, Cusset – Bonnevay 3 171, Perralière – Grandclément 3 375)
 * et en dérive des écarts en % et en euros sur 45 m². Il suit donc le même sort
 * que les articles ci-dessus si les médianes bougent — et les écarts doivent
 * alors être RECALCULÉS, pas patchés. ⚠️ Les chiffres tiers ne doivent jamais
 * être rafraîchis « de mémoire » : ils portent la date du relevé, et les
 * reprendre suppose de retélécharger les pages (règle du 23/09, voir
 * SEO-JOURNAL.md § « Techniques apprises »).
 *
 * Depuis le 23/09/2026, « rentabilite-locative-lyon » publie un RENDEMENT BRUT
 * par quartier : il divise le loyer annuel tiré de `LOYER_MEDIAN_HC`
 * (14,6 €/m², carte des loyers data.gouv.fr — ⚠️ ce loyer est CHARGES
 * COMPRISES et n'est pas une médiane, contrairement à ce que le site écrit :
 * contrôle à la source primaire du 2026-12-03, détail dans SEO-JOURNAL.md et
 * au-dessus de `LOYER_MEDIAN_HC` dans lib/quartiers.ts ; les rendements
 * publiés sont donc SURESTIMÉS et restent à recalculer en un seul chantier)
 * par ces mêmes médianes DVF,
 * plus les médianes par typologie (T1 4 000 €/m², T4 3 211 €/m²) et la
 * médiane 2022 (3 981 €/m²). Il suit donc le même sort que les articles
 * ci-dessus si les médianes bougent. ⚠️ Le loyer appliqué est COMMUNAL, faute
 * de loyer de référence par quartier : cette limite doit rester écrite noir
 * sur blanc dans l'article et dans la FAQ de « ou-acheter-villeurbanne-
 * quartiers », comme elle l'est déjà sur /agence-immobiliere-charpennes.
 *
 * Depuis le 13/10/2026, « loi-carrez-surface » DÉRIVE lui aussi de lib/quartiers.ts :
 * il republie les 7 médianes de quartier et la médiane communale (3 567 €/m²) pour
 * chiffrer, sur la surface médiane de 62 m², ce que valent les 3,1 m² couverts par la
 * tolérance légale de 5 % (de 8 488 € à Cyprian – Les Brosses à 12 161 € à Ferrandière
 * – Maisons-Neuves), ainsi qu'un tableau d'effet de seuil (4 %, 5 %, 5,1 %, 6 %, 10 %).
 * Si les médianes bougent, ses DEUX tableaux et sa FAQ doivent être RECALCULÉS.
 * ⚠️ Convention d'arrondi à conserver : les euros se calculent en multipliant les m²
 * AFFICHÉS (arrondis au centième) par la médiane AFFICHÉE, arrondi au supérieur à la
 * demi-unité — de sorte qu'un lecteur qui refait le calcul retrouve exactement le
 * montant publié. C'est ce contrôle qui a rattrapé 3 montants faux le 13/10/2026.
 * ⚠️ Ses statistiques Carrez (92,1 % de ventes renseignées, médiane 61,5 m², 38,2 % de
 * coïncidence avec le bâti cadastral) viennent d'une extraction DVF du 13/10/2026 du
 * fichier commune 69266 — elles ont leur propre péremption, indépendante des médianes.
 *
 * Depuis le 05/10/2026, « plus-value-immobiliere-calcul » DÉRIVE de lib/quartiers.ts
 * le seuil d'imposition de la plus-value par quartier : il reconstitue la médiane
 * 2022 de chaque quartier à partir de la médiane 2025 et de `vs2022`
 * (med2022 = med2025 / (1 + vs2022/100) — contrôle : la médiane communale ainsi
 * reconstituée donne 3 981 €/m², valeur DÉJÀ publiée par
 * « rentabilite-locative-lyon »), puis la majore du forfait de 7,5 % de frais
 * d'acquisition pour obtenir le seuil. Il cite les 7 médianes de quartier, la
 * médiane communale, la surface médiane (62 m²) et en dérive des montants à
 * l'euro près. Si les médianes bougent, son tableau, son calcul en 6 étapes et
 * sa FAQ doivent être RECALCULÉS (script consigné dans SEO-JOURNAL.md, entrée du
 * 05/10/2026), jamais patchés à la main. ⚠️ Convention d'arrondi à conserver :
 * toute la chaîne est dérivée des médianes 2022 ARRONDIES à l'euro/m² telles
 * qu'elles sont AFFICHÉES dans le tableau (3 981 × 62 = 246 822, × 1,075 =
 * 265 334, etc.), afin qu'un lecteur qui refait le calcul sur les chiffres
 * publiés retrouve exactement les montants publiés. Ne pas « réarrondir »
 * depuis les valeurs non arrondies : cela réintroduit des écarts de 1 à 6 €.
 * ⚠️ Ses taux fiscaux ont leur propre péremption, indépendante de DVF : forfaits
 * 7,5 % / 15 %, seuil des 5 ans, barème 19 % + 17,2 %, abattements 22/30 ans
 * viennent de service-public.gouv.fr F10864 « mise à jour du 15 avril 2026 », et
 * la non-imputabilité de la moins-value de BOFiP BOI-RFPI-PVI-20-20. À revérifier
 * à chaque loi de finances. ⚠️ Noter aussi que service-public.fr REDIRIGE
 * désormais (301) vers service-public.gouv.fr : c'est le domaine à citer.
 *
 * Depuis le 07/10/2026, « vendre-sans-agence » est passé de 399 à ~2 450 mots.
 * ⚠️ Il ne publie VOLONTAIREMENT AUCUN tableau d'honoraires par quartier :
 * app/vendre/page.tsx en publie déjà un, calculé sur exactement la même base
 * (médiane de quartier × 62 m², puis `honorairesVente()`), effet de seuil de
 * Cyprian – Les Brosses compris. L'article s'y RENVOIE au lieu de le recopier —
 * ne pas réintroduire ce tableau ici, ce serait deux pages sur la même donnée.
 * Les seuls chiffres dérivés qu'il porte en propre sont les 11 700 € d'honoraires
 * au prix médian communal (`COMMUNE.prixMedian` = 195 000 €, tranche 6 %) et les
 * 30 225 € d'erreur médiane (15,5 % de ce même prix) : si les médianes bougent OU
 * si le client change son barème, ces deux montants, le ratio « 2,6 fois » et les
 * 19 500 € de la liste 18/36/62 % doivent être RECALCULÉS (détail du calcul dans
 * SEO-JOURNAL.md, entrée du 07/10/2026), jamais patchés à la main. ⚠️ Il cite en
 * plus l'étude de dispersion de « estimation-en-ligne-ou-agence » (erreur
 * médiane 15,5 %, 18/36/62 %, parts par quartier 42 %…25 %) : ces chiffres
 * doivent rester identiques dans les deux articles. ⚠️ La requête « diagnostics
 * obligatoires » reste attribuée à « diagnostics-obligatoires-vente » (durées de
 * validité), vers lequel l'article renvoie : ne pas y ajouter de durées. ⚠️ Ses points de droit
 * (dossier de diagnostic technique du lot de copropriété, 7 documents dont la
 * remise déclenche le délai de rétractation, amende de 30 000 € sur l'acompte
 * anticipé, mentions obligatoires de l'annonce) viennent de service-public.gouv.fr,
 * fiche F2604 « Vente d'un logement en copropriété », vérifiée le 21 août 2025 :
 * à revérifier à chaque nouvelle version de la fiche. La fourchette
 * « 200 à 700 € » de diagnostics est un chiffre TIERS (pap.fr, page du
 * 15 avril 2025, téléchargée le 07/10/2026) — ne jamais la rafraîchir de
 * mémoire.
 *
 * Deux articles citent par ailleurs le BARÈME d'honoraires de
 * app/honoraires/page.tsx (gestion 6 %, GLI 2,5 %, frais fixes 20 €/45 €,
 * transaction 9 000 € / 6 % / 5 %) : « cout-gestion-locative » et
 * « vendre-sans-agence ». (« gestion-locative-villeurbanne-deleguer-ou-non »,
 * qui citait aussi la mise en location à 9 %, a été fusionné dans
 * /gestion-locative le 2026-12-07 et redirigé en 301 : cannibalisation.)
 * Si le client change son barème, ces textes doivent bouger avec lui.
 *
 * Depuis le 12/10/2026, « diagnostics-obligatoires-vente » est passé de 217 à
 * ~1 900 mots et PORTE ENFIN les durées de validité que l'architecture du site
 * lui réserve depuis le 07/10 (voir la note ci-dessus sur « vendre-sans-agence »,
 * et le renvoi de « charges-copropriete » : les deux pointent ici POUR les
 * durées — jusqu'à ce run, la page n'en publiait que 2 sur 8, la promesse était
 * fausse). ⚠️ Son tableau est ENTIÈREMENT dérivé de fiches service-public datées,
 * relevées le 12/10/2026 : F10798 (liste, vérifiée le 07/03/2025), F16096 (DPE,
 * 01/01/2026), F1142 (plomb, 17/08/2026), F742 (amiante, 06/12/2024), F18692
 * (électricité, 17/09/2026), F17337 (gaz, 17/09/2026), F31685 (assainissement,
 * 26/02/2025), F3150 (termites, 26/02/2026), F12239 (état des risques,
 * 28/09/2026). Chaque fiche porte une mention « Vérifié le … » : à REVÉRIFIER
 * fiche par fiche, jamais de mémoire, et la date du relevé affichée en légende
 * du tableau doit bouger avec.
 * ⚠️ Deux pièges de contenu que ce run a corrigés et qu'il ne faut pas
 * réintroduire : (1) l'électricité et le gaz valent 3 ans en VENTE mais 6 ans en
 * LOCATION — ne jamais publier la durée de location sur une page de vente ;
 * (2) la liste d'un APPARTEMENT n'est pas celle d'une MAISON (DPE dû seulement
 * à partir de 50 m² de surface de plancher pour une maison, et audit énergétique
 * E/F/G réservé aux maisons et aux immeubles en monopropriété — jamais à un
 * appartement vendu seul, règle établie le 11/10).
 * ⚠️ Ses comptages locaux viennent de la base DPE de l'ADEME (dpe03existant,
 * qs=code_insee_ban:69266 AND type_batiment:appartement, relevé du 12/10/2026) :
 * 49 717 appartements, dont 9 856 construits « avant 1948 » (plomb, MINIMUM car
 * 1948 est fondu dans la tranche 1948-1974) et 30 346 jusqu'en 1988 (amiante,
 * borne basse ; la tranche 1989-2000 de 8 134 enjambe le seuil du 01/07/1997,
 * d'où la fourchette 61,0 %-77,4 % publiée). Les deux bornes et la limite de
 * méthode (période de construction ≠ date du permis) doivent rester écrites.
 * ⚠️ La liste des risques de Villeurbanne vient de l'API Géorisques
 * (/api/v1/gaspar/risques?code_insee=69266, relevé du 12/10/2026) : six familles,
 * et AUCUN risque minier — l'ancienne version de la page écrivait « miniers ».
 *
 * ⚠️ « dpe-2026-ce-qui-change » — PIÈGE ÉTABLI LE 27/10/2026, valable pour TOUTE
 * fiche service-public citée dans ce fichier : la mention « Vérifié le … » NE
 * BOUGE PAS quand la fiche annonce un changement FUTUR. La fiche F16096 était
 * (et reste) « vérifiée le 1er janvier 2026 », alors que son encadré
 * « Évolutions du DPE » annonce deux textes applicables au 01/01/2027 (arrêtés
 * du 11/06/2026 et du 19/08/2026). Comparer les dates de vérification ne suffit
 * donc pas : il faut relire l'encadré d'évolutions de chaque fiche citée.
 * ⚠️ Deux réserves à ne jamais retirer du bloc 2027 : l'amélioration d'étiquette
 * « n'est pas systématique » (la classe finale du DPE est la PIRE des deux
 * étiquettes, et l'étiquette gaz à effet de serre ne bouge pas), et le gain d'un
 * G devenu F ne dure QU'UN AN (la classe F est exclue de la location à partir de
 * 2028). ⚠️ La fiche F16096 écrit la nouvelle classe européenne « (AO) » —
 * lettre O, probable coquille pour « A0 » : la lettre n'est PAS publiée tant
 * qu'une source ne la tranche pas.
 *
 * Depuis le 15/10/2026, « charges-copropriete » est passé de 164 à ~2 500 mots et
 * PORTE ENFIN la composition du dossier de copropriété que l'architecture du site
 * lui réserve : le renvoi de « diagnostics-obligatoires-vente » (« règlement,
 * procès-verbaux, état daté — dont la composition est détaillée dans notre fiche
 * sur les charges de copropriété ») promettait un détail que la page ne publiait
 * pas. La promesse est désormais tenue ; ne pas la revider.
 * ⚠️ Partage des rôles à respecter : les DURÉES DE VALIDITÉ des diagnostics
 * restent la propriété de « diagnostics-obligatoires-vente » (règle du 07/10) et
 * la surface privative celle de « loi-carrez-surface » — cette page les LIE, elle
 * ne les republie pas.
 * ⚠️ Ses affirmations de droit sont dérivées de fiches datées, relevées le
 * 15/10/2026 : service-public F2590 (charges, vérifiée le 18/02/2026), F37294
 * (état daté, 18/02/2026), F32920 (charges l'année de la vente, 13/02/2026),
 * F2604 (vente d'un lot, 21/08/2025) ; INC-conso fonds de travaux (11/02/2026) et
 * plan pluriannuel de travaux (26/06/2026). Chaque fiche porte une mention
 * « Vérifié le … » : à REVÉRIFIER fiche par fiche, jamais de mémoire, et la date
 * affichée en fin d'article doit bouger avec.
 * ⚠️ Deux chiffres ont leur propre péremption, indépendante des fiches :
 * (1) le plafond de 380 € TTC de l'état daté (décret n° 2020-153 du 21/02/2020),
 * confirmé par la décision n° 499299 du Conseil d'État du 17/03/2026 qui rejette
 * le recours de deux chambres FNAIM — à revérifier si un nouveau décret paraît ;
 * (2) le calendrier du plan pluriannuel de travaux (01/01/2023 / 2024 / 2025),
 * dont la suppression a été PROPOSÉE par amendement sans être adoptée : ne jamais
 * écrire l'obligation comme abrogée sans un texte publié à l'appui.
 * ⚠️ Ses données locales viennent du Registre national d'immatriculation des
 * copropriétés (RNIC, Anah / data.gouv.fr), ressource « actualisation
 * quotidienne », extraction du 15/10/2026 sur commune=69266 : 2 065 copropriétés,
 * 165 101 lots au total, 79 797 lots à usage de logement/bureau/commerce (le
 * COMPTEUR LÉGAL des seuils), 73 582 lots d'habitation, médiane 44 lots.
 * Le registre est DÉCLARATIF — le dire reste obligatoire à chaque reprise.
 * ⚠️ Trois pièges de cette source, tous rencontrés : (1) le dictionnaire de
 * données publié a ses deux colonnes DÉCALÉES d'une ligne et emploie un ancien
 * jeu de noms — lire l'en-tête réel de la ressource, jamais le dictionnaire ;
 * (2) `periode_construction` mélange DEUX encodages (« Avant 1949 » et
 * « AVANT_1949 »), avec des bornes de tranches incohérentes entre les deux et
 * 20,7 % de valeurs absentes : ce champ N'EST PAS agrégeable, aucune répartition
 * par époque ne doit en être publiée ; (3) `syndicat_principal_ou_secondaire`
 * est rendu en booléen sans que la correspondance soit documentée — inexploitable.
 * ⚠️ Et le compteur légal n'est PAS le nombre total de lots : 1 744 copropriétés
 * sur 2 065 (84,5 %) ont un compteur légal inférieur à leur total. Ne jamais
 * substituer `nombre_total_lots` à `nombre_lots_habitation_bureaux_commerces`
 * pour classer une copropriété dans un palier d'obligation.
 *
 * Depuis le 30/10/2026, « vendre-bien-indivision-succession-villeurbanne » couvre
 * la vente d'un bien hérité en indivision — sujet qui était à ZÉRO occurrence de
 * tout le corpus (« succession » et « héritiers » : 0 ; « indivision » : 3, toutes
 * dans le contexte acheteur/DMTO de « frais-de-notaire-lyon-2026 »).
 * ⚠️ Il ne DÉRIVE AUCUN chiffre de lib/quartiers.ts : il se contente de LIER
 * « prix-immobilier-villeurbanne-2026 » et /estimation. Ne pas y introduire de
 * médiane recopiée — ce serait une dépendance DVF de plus à maintenir.
 * ⚠️ Ses affirmations de droit sont dérivées de fiches datées, téléchargées le
 * 30/10/2026 : service-public F1296 (indivision entre héritiers, vérifiée le
 * 16/04/2026), F16194 (partage des biens de la succession, 22/10/2026), F10864
 * (plus-value, 15/04/2026), et l'actualité A18909 (publiée le 13/05/2026) qui
 * commente la loi n° 2026-248 du 07/04/2026. À REVÉRIFIER fiche par fiche, jamais
 * de mémoire ; la date affichée dans la section « Sources » doit bouger avec.
 * 🔴 ÉCHÉANCE PROPRE À CET ARTICLE, indépendante des fiches : le décret
 * n° 2026-964 du 18/10/2026 n'est applicable que sur requête conjointe des avocats
 * JUSQU'AU 31/12/2026, puis de plein droit À PARTIR DU 01/01/2027. La formulation
 * « jusqu'au 31 décembre 2026 / à partir du 1er janvier 2027 » devra donc être
 * réécrite au passage de 2027, et la section ET la FAQ ensemble (parité).
 * 🔴 ET UN POINT À NE PAS « CORRIGER » PAR MÉGARDE : l'article affirme que la
 * procédure notariale « un mois puis trois mois » est exposée par
 * service-public.gouv.fr dans l'encadré du RÉGIME DÉROGATOIRE CORSE, et non comme
 * la règle de droit commun. C'est ce que dit A18909 relevée le 30/10/2026, et
 * c'est le point sur lequel les pages concurrentes se trompent. Ne pas l'aligner
 * sur ce que publient les autres sites sans relire A18909.
 * ⚠️ Le TAUX du droit de partage est VOLONTAIREMENT absent : F16194 et F1296
 * écrivent « un pourcentage de la valeur de la succession » sans le chiffrer.
 * Ne pas l'ajouter de mémoire — il faudrait une source impots.gouv.fr datée.
 *
 * Depuis le 01/11/2026, « vendre-logement-loue-droit-preemption-villeurbanne »
 * traite les DEUX droits de préemption d'une vente villeurbannaise. Ses
 * affirmations de droit viennent de deux fiches datées, téléchargées le
 * 01/11/2026 : service-public.gouv.fr F929 « Préavis et formalités du congé
 * donné par le propriétaire (bailleur) », vérifiée le 01/06/2026 (congé pour
 * vendre, offre de vente, délais 2/4 mois, motifs de contestation, amende du
 * congé frauduleux 6 000 / 30 000 €, seuils du locataire protégé) et F16
 * « Vente d'un bien immobilier situé dans une zone de préemption », vérifiée le
 * 23/12/2025 (DIA, délai de 2 mois, nullité à 5 ans). À REVÉRIFIER fiche par
 * fiche, jamais de mémoire ; la date affichée dans « Sources » doit bouger avec.
 * 🔴 LES SEUILS DU LOCATAIRE PROTÉGÉ SONT CEUX DE LA COLONNE « AUTRE RÉGION »
 * (hors Île-de-France) : 23 403 / 31 254 / 37 584 / 45 374 / 53 376 / 60 156 €
 * et + 6 710 € par personne supplémentaire, les montants parisiens n'étant
 * cités qu'en regard. Ils sont RÉÉVALUÉS chaque année : ne pas les reprendre
 * sans retélécharger F929, et corriger les DEUX tableaux (corps + FAQ) ensemble.
 * ⚠️ TROIS cas de locataire protégé, pas deux : > 65 ans ; < 65 ans avec une
 * personne de plus de 65 ans à charge ; et ALLOCATION DE PRÉSENCE PARENTALE —
 * ce dernier cas ne se lève QUE par une offre de relogement à proximité, l'âge
 * et les revenus du propriétaire n'y entrant pas. Corrigé le 01/11/2026 après
 * relecture du questionnaire de F929, qui annonce « 3 cas de figure ».
 * ⚠️ Les éléments propres à Villeurbanne viennent d'actes de la Métropole de
 * Lyon relevés le 01/11/2026 : délibération n° 2019-3507 du 13/05/2019 (PLU-H,
 * institution du DPU sur les zones urbaines ou à urbaniser), PLU-H opposable au
 * 18/06/2019, délibération n° 2020-0005 du 02/07/2020 (délégation au Président)
 * et arrêté n° 2022-08-01-R-0631 du 01/08/2022, publié au recueil des actes
 * administratifs d'août 2022 — d'où sont tirés le déroulé réel (DIA reçue en
 * mairie le 30/03/2022, pièces complémentaires, arrêté le 01/08/2022 = 4 mois),
 * l'écart de prix 152 000 → 120 000 € et le rôle respectif de la Ville et de la
 * Métropole. ⚠️ AUCUN NOM DE PERSONNE N'EST REPRIS DE CET ACTE, ni le numéro de
 * rue : volontaire, et à ne pas « compléter ».
 * ⚠️ DÉPENDANCE DVF, VOLONTAIREMENT MINIMALE : l'article ne cite que
 * LOYER_MEDIAN_HC (14,60 €/m² HC) et COMMUNE.surfaceMediane (62 m²), et les 905 €
 * mensuels qui s'en déduisent, dans le seul arbitrage « vendre libre ou vendre
 * occupé ». Si les médianes bougent, c'est le SEUL passage à reprendre ici.
 * ⚠️ LE DROIT DE PRÉEMPTION DE LA LOI DU 31/12/1975 (première vente après
 * division en lots) EST MENTIONNÉ SANS SES DÉLAIS, ET C'EST VOLONTAIRE : les
 * analyses trouvées le 01/11/2026 sont antérieures aux dernières réformes.
 * Ne pas les ajouter sans une source datée — l'article dit noir sur blanc
 * pourquoi il ne les publie pas.
 *
 * Depuis le 03/11/2026, « vendre-en-viager-villeurbanne » applique le barème de
 * l'article 669, I du CGI (usufruit / nue-propriété par tranche d'âge) à DEUX
 * montants de lib/quartiers.ts : `COMMUNE.prixMedian` (195 000 €) et le prix
 * médian du T3 de `TYPOLOGIES` (226 250 €). Son tableau de valeurs fiscales en
 * euros, les 58 500 € de bouquet « en général 30 % » et la lecture chiffrée du
 * vendeur de 75 ans (67 875 € / 40 725 € / 158 375 € / 185 525 €) en DÉRIVENT
 * tous : si ces deux montants bougent, le tableau et la FAQ doivent être
 * RECALCULÉS (pourcentage × prix, aucun arrondi intermédiaire), jamais patchés.
 * Il cite en outre, SANS les recalculer, trois médianes de quartier et leurs
 * effectifs `n` (Gratte-Ciel 3 846 €/m² et 655 ventes, Charpennes – Tonkin
 * 3 524 et 200, Cyprian – Les Brosses 2 738 et 53) et le −10,4 % de la commune
 * depuis 2022 : ces valeurs servent un argument de LIQUIDITÉ, pas de prix.
 * ⚠️ PÉREMPTION PROPRE, INDÉPENDANTE DE DVF : le barème vient de l'article 669
 * du CGI via BOFiP BOI-ENR-DMTG-10-40-10-50 § 30 (version du 23/12/2013), les
 * parts imposées de la rente (70/50/40/30 %) et la répartition des charges de
 * service-public.gouv.fr F2762 « vérifiée le 18 août 2025 », et la charge de la
 * taxe foncière de la réponse ministérielle n° 78392 du 07/06/2016 (art. 608 du
 * code civil). À revérifier à chaque loi de finances.
 * ⚠️ LES 60 % DU DROIT D'USAGE ET D'HABITATION (art. 762 bis du CGI) SONT
 * PRÉSENTÉS COMME UN REPÈRE, PAS COMME UNE RÈGLE, ET C'EST VOLONTAIRE : ce
 * texte est écrit pour les mutations à titre GRATUIT, pas pour une vente. Ne
 * pas « simplifier » ce passage en règle opposable dans un viager.
 * ⚠️ LA RÈGLE DES 20 JOURS (art. 1975 du code civil) NE DOIT PAS ÊTRE PRÉSENTÉE
 * COMME PROTECTRICE : l'article est écarté par Cass. 1re civ. 02/03/1977
 * n° 75-14.556 et 16/04/1996 n° 93-19.661, qui annulent pour absence d'aléa
 * bien au-delà de ce délai dès que l'acheteur connaissait la gravité de l'état
 * de santé du vendeur. C'est l'apport propre de l'article : ne pas le raboter.
 *
 * Depuis le 19/11/2026, « questions-a-poser-visite » est passé de 70 mots (une
 * liste de 15 questions SANS AUCUNE RÉPONSE) à ~2 700 mots. Son apport propre
 * est la LECTURE de chaque réponse, pas la liste : chaque puce porte la
 * question, ce que la réponse apprend, puis ce qu'il faut en faire — c'est la
 * raison d'être de la page. Ne pas la rétrograder en check-list.
 * ⚠️ CES 15 PUCES ONT ÉTÉ UN TABLEAU À 3 COLONNES PENDANT LA RÉDACTION DU
 * 19/11, ET IL A ÉTÉ ABANDONNÉ APRÈS CAPTURE : à 390 px, 15 lignes de prose
 * dans un tableau à défilement horizontal se lisent mal, et de la prose longue
 * en cellule s'extrait mal. Ne pas reconvertir ce bloc en tableau.
 * ⚠️ PARTAGE DES RÔLES À RESPECTER — cette page LIE, elle ne republie pas :
 * la répartition vendeur/acquéreur et l'état daté restent la propriété de
 * « charges-copropriete », les sept blocs de l'art. L721-2 et l'effet sur le
 * délai de rétractation celle de « compromis-de-vente-delais », les durées de
 * validité celle de « diagnostics-obligatoires-vente », les échéances 2027
 * celle de « dpe-2026-ce-qui-change », et l'écart affiché/signé celle de
 * « estimation-en-ligne-ou-agence ». La page n'en garde que la lecture utile
 * EN VISITE.
 * ⚠️ DÉPENDANCE DVF : son tableau publie les médianes du PREMIER SEMESTRE 2026
 * par quartier (2 491 à 3 966 €/m², commune 3 500 €/m², 940 ventes) et un
 * « repère pour 60 m² » qui n'est QUE la médiane × 60 — si ces médianes sont
 * recalculées, le tableau doit être RECALCULÉ, jamais patché, en même temps que
 * « estimation-en-ligne-ou-agence » qui porte les mêmes valeurs.
 * ⚠️ L'ÉTAT DES RISQUES EN PREMIÈRE VISITE EST PRÉSENTÉ SANS SANCTION, ET C'EST
 * VOLONTAIRE : l'obligation est au I bis, 2ᵉ alinéa de l'art. L125-5 du code de
 * l'environnement (en vigueur depuis le 01/01/2025), mais le V, qui ouvre la
 * résolution ou la diminution du prix, NE VISE PAS expressément cet alinéa. Ne
 * pas « compléter » ce passage par une sanction que le texte n'attache pas à
 * cette remise.
 * ⚠️ AUCUN DÉLAI DE VENTE N'EST PUBLIÉ, et la page écrit noir sur blanc
 * pourquoi (DVF enregistre la signature, pas la mise en vente). Ne pas y
 * ajouter un délai « observé » sans donnée sourcée de l'agence.
 * ⚠️ TITRE CHANGÉ le 19/11/2026 : l'ancien (« Visite d'un bien : les 15
 * questions à poser ») était un quasi-doublon du titre de qualitel.org, qui
 * occupe la SERP. Surveiller l'effet du changement de title indexé.
 *
 * Depuis le 23/11/2026, « faire-offre-achat » est passé de ~110 à ~2 100 mots et
 * REPUBLIE les 7 médianes de quartier du PREMIER SEMESTRE 2026 — les mêmes que
 * le troisième tableau de « investir-locatif-lyon », pas celles de l'année 2025
 * close. Il en dérive une colonne « Pour 59 m² » (médiane AFFICHÉE × 59, la
 * surface médiane du semestre) et trois écarts cités dans le texte et la FAQ
 * (3 898 €/m² pour 230 000 € sur 59 m², −1,7 % vs Ferrandière, +56,5 % vs
 * Cyprian – Les Brosses). Si les médianes du semestre sont un jour recalculées,
 * son tableau, ces trois chiffres et deux réponses de sa FAQ doivent être
 * RECALCULÉS en même temps que « investir-locatif-lyon », jamais patchés.
 * ⚠️ Convention d'arrondi : les euros se calculent sur les médianes AFFICHÉES
 * (3 966 × 59 = 233 994), pour qu'un lecteur qui refait le calcul retrouve le
 * montant publié.
 * ⚠️ AUCUNE MARGE DE NÉGOCIATION N'EST PUBLIÉE, et la page écrit noir sur blanc
 * pourquoi : DVF enregistre le prix signé, jamais le prix demandé. Ne pas y
 * ajouter un pourcentage de négociation, même national, même sourcé ailleurs.
 * ⚠️ Ses points de droit viennent du code civil (art. 1113 à 1118 et 1583),
 * texte relu le 23/11/2026 sur la republication des codes officiels de
 * droit.org (payload XML « Code civil », lastup 2026-07-29) — legifrance.gouv.fr
 * rend 403 à nos deux outils. Chaque article est cité avec sa source de
 * rédaction (ordonnance n° 2016-131 du 10/02/2016 art. 2 ; loi n° 2018-287 du
 * 20/04/2018 art. 4 pour le 1117). Ne jamais reformuler ces articles sans les
 * relire : c'est l'erreur du 21/11 sur L313-41.
 * ⚠️ TITRE CHANGÉ le 23/11/2026 (« Faire une offre d'achat : montant, lettre et
 * négociation » → titre local). Surveiller l'effet du changement de title indexé.
 *
 * Depuis le 25/11/2026, « vendre-appartement-lyon-etapes » est passé de 113 à
 * ~2 100 mots de blocs `text:`. C'était le contenu le plus faible du site (une
 * liste de 7 puces sans aucune réponse). Son apport propre est la CHRONOLOGIE
 * OBLIGATOIRE d'une vente, et surtout les MENTIONS DE L'ANNONCE, que le site
 * ne publiait nulle part : art. L126-28 (DPE tenu à disposition dès la mise en
 * vente), L126-33 I (classes énergie et climat + dépenses théoriques dans
 * l'annonce), L126-33 II et III (amende administrative : 3 000 € personne
 * physique / 15 000 € personne morale pour un professionnel, 3 000 € pour un
 * NON-professionnel après mise en demeure), R126-21 à R126-24 (forme : majus-
 * cules et taille en presse écrite, « lisible et en couleur » en ligne et en
 * vitrine, libellé exact des dépenses annuelles, mention « Logement à consom-
 * mation énergétique excessive : »). Textes relus le 25/11/2026 sur la
 * republication des codes de droit.org (payload XML du CCH, lastup 2026-10-09)
 * — legifrance.gouv.fr rend toujours 403 à nos deux outils.
 * ⚠️ LE POINT LE PLUS FRAGILE, À NE PAS « SIMPLIFIER » : jusqu'au 31/12/2027,
 * le III de l'art. L173-2 fait mentionner dans l'annonce L'OBLIGATION elle-même
 * (niveau A à E exigé à compter du 01/01/2028), et c'est seulement À COMPTER du
 * 01/01/2028 que la mention porte sur son NON-RESPECT. La page écrit cette
 * bascule ; ne pas la réduire à « il faut mentionner que le logement est une
 * passoire ». À REVOIR AVANT LE 01/01/2028.
 * ⚠️ PARTAGE DES RÔLES À RESPECTER — cette page LIE, elle ne republie pas : la
 * liste et les durées de validité des diagnostics restent la propriété de
 * « diagnostics-obligatoires-vente », les étiquettes F/G et les échéances DPE
 * celle de « dpe-2026-ce-qui-change », le mandat celle de
 * « mandat-simple-ou-exclusif », l'effet des 1° et 2° de L721-2 sur le délai de
 * rétractation celle de « compromis-de-vente-delais », le calendrier de l'offre
 * aux clés celle de « achat-immobilier-lyon-checklist », l'économie réelle d'une
 * vente entre particuliers celle de « vendre-sans-agence », et l'écart
 * affiché/signé celle de « investir-locatif-lyon ».
 * ⚠️ AUCUN CHIFFRE NEUF : les quatre chiffres locaux sont REPRIS TELS QUELS de
 * pages existantes (4,9 % et 2 454/49 717 de « dpe-2026-ce-qui-change » ;
 * +25,1 % et 39 600 € sur un T2 de 45 m² de « investir-locatif-lyon » ; 2 491 à
 * 3 966 €/m² et 3 500 €/m² sur 940 ventes du S1 2026). Si ces valeurs sont un
 * jour recalculées, cette page doit l'être EN MÊME TEMPS que ses pages sources,
 * jamais patchée seule.
 * ⚠️ AUCUN DÉLAI DE VENTE N'EST PUBLIÉ, et la page écrit pourquoi (DVF
 * enregistre la signature, pas la mise en vente) — même parti pris que
 * « questions-a-poser-visite ». Ne pas y ajouter un délai « observé » sans
 * donnée sourcée de l'agence.
 * ⚠️ L'ÉTAT DES RISQUES EN PREMIÈRE VISITE EST CITÉ SANS SANCTION, comme sur
 * « questions-a-poser-visite » : le V de l'art. L125-5 du code de l'environ-
 * nement ne vise pas expressément l'alinéa qui impose cette remise. Ne pas
 * « compléter » ce passage.
 * ⚠️ TITRE CHANGÉ le 25/11/2026 (« Vendre son appartement à Lyon : les 7 étapes
 * clés (2026) » → titre local). Surveiller l'effet du changement de title
 * indexé.
 *
 * Depuis le 29/11/2026, « cout-gestion-locative » porte la SANCTION de
 * l'affichage des honoraires, qui n'était publiée nulle part sur le site, et a
 * reçu la FAQPage qui lui manquait (c'était, avec
 * « capacite-emprunt-immobilier », l'un des 2 derniers articles sans FAQ).
 * ⚠️ Provenance : code de la consommation, art. L112-1 (obligation
 * d'information sur les prix, modalités fixées par arrêté) et art. L131-5
 * (amende administrative : 3 000 € personne physique / 15 000 € personne
 * morale pour un manquement à L112-1 OU aux arrêtés pris pour son
 * application), lus le 29/11/2026 sur le payload XML de codes.droit.org
 * (lastup 2026-11-20) — legifrance.gouv.fr rend toujours 403 à nos deux
 * outils. Le chaînage arrêté du 10/01/2017 → L112-1 est attesté par l'ANIL,
 * analyse juridique n° 2017-08 (à jour au 20/03/2017), qui donne les visas de
 * l'arrêté (art. L111-1 et L112-1 du code de la consommation).
 * ⚠️ NE PAS CONFONDRE AVEC L'AUTRE AMENDE 3 000 € / 15 000 € DU CORPUS :
 * celle de « vendre-appartement-lyon-etapes » est le II de l'art. L126-33 du
 * CCH (mentions DPE de l'annonce). Même montant, base légale différente,
 * manquement différent. Ne jamais « harmoniser » les deux passages.
 * ⚠️ PARTAGE DES RÔLES À RESPECTER — l'article tient L'AFFICHAGE ET LA
 * COMPARABILITÉ du barème (obligation, négociabilité, périmètre, assiette,
 * frais fixes, sanction) et RIEN DE FISCAL : la déductibilité et l'arbitrage
 * micro-foncier / réel appartiennent à /gestion-locative (seuil 15 000 €,
 * abattement 30 %, tableau par tranche marginale, seuil ~86 m²) et la FAQ
 * « déductibles des impôts ? » à /faire-gerer. C'est pourquoi la phrase
 * d'introduction « Ces frais sont en partie déductibles de vos revenus
 * fonciers » a été CORRIGÉE le 29/11/2026 : elle contredisait la page
 * canonique, qui répond « non, pas automatiquement ». Ne pas la rétablir, et
 * ne pas développer la fiscalité ici.
 * ⚠️ La nuance TRANCHES ≠ FOURCHETTE doit rester écrite : le III de l'art. 2
 * de l'arrêté admet des tranches de prix cumulatives ; la phrase sur les
 * fourchettes est attribuée à l'ANIL, jamais à l'arrêté.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /**
   * Suite d'étapes d'une procédure. Rendue visiblement en liste numérotée
   * (titre d'étape + explication) ET reprise en JSON-LD `HowTo` par
   * `app/blog/[slug]/page.tsx`, qui lit CE bloc et lui seul.
   * La parité visible ↔ balisage est donc garantie par construction : il n'y a
   * qu'une source, contrairement à `faq` qui en duplique le contenu.
   * ⚠️ Un seul bloc `steps` par article (le premier rencontré est balisé).
   */
  | {
      type: "steps";
      /** Intitulé de la procédure, repris en `HowTo.name`. */
      name: string;
      items: { name: string; text: string }[];
    }
  /** Tableau de données. `source` = mention de provenance affichée en légende. */
  | {
      type: "table";
      caption?: string;
      source?: string;
      headers: string[];
      rows: string[][];
    };

export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  date: string; // ISO — publication
  /** ISO — dernière vraie mise à jour du contenu (≠ date de publication). */
  updated?: string;
  internalHref: string;
  internalLabel: string;
  blocks: Block[];
  /**
   * FAQ affichée en bas d'article. Rendue visiblement ET en JSON-LD FAQPage :
   * les deux doivent toujours rester identiques (sinon mismatch sanctionnable).
   */
  faq?: { q: string; a: string }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "comment-estimer-son-bien-immobilier-lyon-villeurbanne",
    title: "Comment estimer son bien immobilier à Villeurbanne et à Lyon",
    metaDescription:
      "La méthode pas à pas pour estimer votre bien sur les ventes réellement signées (base DVF) : où les trouver, jusqu'à quelle date, et les 4 pièges du prix au m².",
    h1: "Comment estimer son bien immobilier soi-même, à Villeurbanne et à Lyon",
    excerpt:
      "La méthode pas à pas pour estimer un appartement sur les ventes réellement signées, et les quatre limites officielles de la base DVF que presque personne ne publie : elle ne va pas au-delà de fin juin de l'année en cours, son prix est net vendeur (hors frais d'agence et de notaire), sa surface n'est pas la surface Carrez, et l'étage n'y figure pas.",
    date: "2026-04-07",
    updated: "2026-10-26",
    internalHref: "/estimation",
    internalLabel: "Estimer mon bien gratuitement",
    blocks: [
      { type: "p", text: "Oui, vous pouvez estimer votre bien vous-même et gratuitement : l'État publie le prix de **toutes les ventes signées des cinq dernières années**, adresse par adresse, dans la base DVF. Comptez une trentaine de minutes pour un appartement. Mais cette base a **quatre limites qu'elle documente elle-même**, et les ignorer est ce qui fait échouer la plupart des estimations maison : elle s'arrête plusieurs mois avant aujourd'hui, son prix n'est pas celui que paie l'acheteur, sa surface n'est pas celle de votre annonce, et elle ne contient ni l'étage ni l'état du logement." },
      { type: "p", text: "Cette page donne la méthode dans l'ordre, puis les quatre limites à connaître avant de conclure quoi que ce soit sur votre logement. Les prix de Villeurbanne, eux, sont déjà calculés : ils sont [publiés quartier par quartier](/blog/prix-immobilier-villeurbanne-2026)." },

      { type: "h2", text: "Peut-on estimer son bien immobilier soi-même ?" },
      { type: "p", text: "Oui, et la donnée est publique et gratuite. La Direction générale des finances publiques (DGFiP) publie les « demandes de valeurs foncières » (DVF) : le prix inscrit chez le notaire pour chaque vente des cinq dernières années, avec la date, la surface et le type de bien. C'est l'une des sources sur lesquelles travaillent les professionnels." },
      { type: "p", text: "Ce qu'une estimation maison ne remplace pas, c'est l'ajustement : la base ne contient ni l'étage, ni l'état du logement, ni la qualité de la copropriété. Elle vous donne un **point de départ chiffré et vérifiable**, pas un prix de mise en vente." },

      { type: "h2", text: "La méthode pas à pas pour estimer son appartement" },
      { type: "p", text: "Estimer son appartement à partir des ventes réellement signées (base DVF) tient en sept étapes, à mener dans cet ordre :" },
      {
        type: "steps",
        name: "Estimer son appartement à partir des ventes réellement signées (base DVF)",
        items: [
          { name: "Mesurez la bonne surface", text: "Reprenez la surface privative écrite dans votre acte de vente, dite [surface loi Carrez](/blog/loi-carrez-surface) — pas la surface au sol, et pas un chiffre de mémoire. C'est celle qui figurera dans votre annonce. Notez bien qu'elle ne répond pas à la même définition que la surface affichée par DVF — c'est l'une des quatre limites détaillées plus bas." },
          { name: "Ouvrez la base des ventes réelles", text: "Rendez-vous sur l'[application publique de consultation des valeurs foncières](https://app.dvf.etalab.gouv.fr/), gratuite et sans création de compte. Cherchez votre commune, puis zoomez sur votre rue : les parcelles vendues apparaissent, et chaque vente s'ouvre en détail." },
          { name: "Ne retenez que des ventes réellement comparables", text: "Même type de bien — un appartement se compare à un appartement, jamais à une maison —, surface proche de la vôtre, et périmètre serré : votre quartier, pas la commune entière. À Villeurbanne, l'écart entre le quartier le moins cher et le plus cher atteint **43 %** : une médiane communale ne dit rien de votre rue." },
          { name: "Calculez un prix au m² par vente, puis prenez la médiane", text: "Divisez chaque prix par la surface de la vente correspondante, puis retenez la **médiane** de vos 5 à 8 comparables — pas la moyenne. Une seule vente atypique (bien refait à neuf, vente entre proches) déplace une moyenne ; elle ne déplace pas une médiane." },
          { name: "Vérifiez la date de chaque vente retenue", text: "La base ne descend pas jusqu'au mois dernier : sa publication d'octobre s'arrête à fin juin de l'année en cours, celle d'avril à fin décembre de l'année précédente. Une vente des derniers mois **n'y est pas encore** — de quatre à dix mois selon le moment où vous consultez la base —, et vos comparables sont donc toujours antérieurs au marché dans lequel vous vendrez." },
          { name: "Ajustez ce que la base ne voit pas", text: "Reprenez votre médiane et corrigez-la à la hausse ou à la baisse selon l'étage et l'ascenseur, l'exposition et la luminosité, l'état du logement, les annexes (balcon, cave, parking), le [DPE](/blog/dpe-2026-ce-qui-change) et les [charges de copropriété](/blog/charges-copropriete). Aucune de ces données ne figure dans DVF." },
          { name: "Ne confondez pas ce prix avec un budget d'acheteur", text: "Le prix DVF est un prix **net vendeur** : il ne comprend ni honoraires d'agence ni [frais de notaire](/blog/frais-de-notaire-lyon-2026). L'acheteur, lui, décaissera le prix **plus** ces frais ; ne les ajoutez donc pas à votre estimation de valeur." },
        ],
      },

      { type: "h2", text: "Où trouver le prix réel des ventes à Villeurbanne ?" },
      { type: "p", text: "Dans la base DVF, publiée en open data par la DGFiP sur [data.gouv.fr](https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres/). Elle recense les **mutations à titre onéreux des cinq dernières années** et se consulte gratuitement, sans compte, via l'application cartographique d'Etalab. C'est une source de prix **signés** et non de prix demandés — à la différence des prix moyens publiés par les portails d'annonces." },
      { type: "p", text: "Une réserve de couverture, qui ne concerne pas Villeurbanne mais qu'il faut connaître : la DGFiP indique ne pas disposer des mutations du **Bas-Rhin, du Haut-Rhin, de la Moselle et de Mayotte**, qui relèvent d'un autre régime de publicité foncière. Le Rhône, lui, n'est pas concerné par cette exclusion." },

      { type: "h2", text: "Jusqu'à quelle date les ventes sont-elles visibles dans DVF ?" },
      { type: "p", text: "La base est mise à jour **deux fois par an, fin avril et fin octobre**, et chaque publication a sa propre borne : celle d'avril ajoute les données « allant jusqu'à fin décembre de l'année passée », celle d'octobre « jusqu'à fin juin de l'année en cours ». Autrement dit, DVF a toujours **quatre à dix mois de retard sur le marché** : quatre au lendemain d'une publication, près de dix la veille de la suivante." },
      { type: "p", text: "Concrètement, en octobre 2026, une vente signée en septembre 2026 **n'est pas dans la base** : elle n'y apparaîtra qu'à la publication d'avril 2027. C'est la limite la plus souvent ignorée des estimations faites soi-même, et la raison pour laquelle un prix au m² tiré de DVF décrit toujours un marché légèrement antérieur à celui dans lequel vous allez vendre." },
      { type: "p", text: "La DGFiP ajoute que « la remontée des données DVF peut être lente » et qu'« il manque encore une partie des données de l'année passée ». Si une vente que vous connaissez est absente, trois causes sont possibles : ce retard de remontée, un échec de rapprochement avec le plan cadastral, ou une parcelle mal renseignée ou renumérotée." },

      { type: "h2", text: "Pourquoi le prix au m² de DVF n'est pas celui d'une annonce ?" },
      { type: "p", text: "Parce que les deux chiffres ne portent ni sur le même montant, ni sur la même surface. Le prix DVF est un prix « net vendeur », c'est-à-dire, selon la documentation officielle, « ne comprenant ni frais d'agence immobilière, ni frais de notaire ». La TVA, elle, est incluse ; le mobilier vendu avec le logement, en revanche, « n'est pas compris dans le prix affiché »." },
      { type: "p", text: "Et la surface n'est pas celle de votre annonce : DVF affiche la **surface réelle bâtie** « et non la surface carrez », laquelle est bien présente dans le fichier mais « remplie sporadiquement et sans valeur légale ». Vous divisez donc un prix hors frais par une surface qui n'est pas la vôtre." },
      { type: "p", text: "Ce décalage de surface n'est pas un biais systématique, et nous l'avons mesuré sur nos propres données : sur les **1 716 ventes d'appartements villeurbannais de 2025** portant une surface Carrez unique, la surface bâtie cadastrale et la surface Carrez ne coïncident à moins de 0,5 m² près que dans **38,2 %** des cas, mais **l'écart médian entre les deux n'est que de −0,31 %**. Autrement dit : à l'échelle d'un quartier, les deux définitions donnent presque le même prix au m² ; c'est **appartement par appartement** qu'elles s'écartent, et dans les deux sens (la surface Carrez dépasse la surface bâtie de plus de 5 % dans 5,8 % des ventes, et lui est inférieure de plus de 5 % dans 7,0 %). Le détail est dans [loi Carrez : la surface et le seuil de 5 %](/blog/loi-carrez-surface)." },

      { type: "h2", text: "Que faut-il ajuster à la main après le calcul ?" },
      { type: "p", text: "Tout ce que la base ne contient pas, et la liste est courte mais lourde. Interrogée sur l'étage d'un appartement, la documentation officielle répond : « cette information n'est pas présente dans la base de données initiale ». Il faut donc y ajouter, de votre côté :" },
      { type: "ul", items: [
        "**L'étage et l'ascenseur** : absents de la base, et déterminants sur un immeuble collectif.",
        "**L'état du logement** : refait à neuf, à rafraîchir ou à reprendre entièrement.",
        "**Le DPE** : une étiquette F ou G pèse sur le prix et [restreint la mise en location](/blog/dpe-2026-ce-qui-change).",
        "**L'exposition, la luminosité, le vis-à-vis et le bruit** : rien de tout cela n'est enregistré.",
        "**Les annexes** : balcon, terrasse, cave, parking ou box.",
        "**Les charges de copropriété** : élevées, elles réduisent le budget des acheteurs.",
      ] },

      { type: "h2", text: "Quel est le prix au m² par quartier à Villeurbanne ?" },
      { type: "p", text: "Ce travail est déjà fait, et publié. Nous recalculons nous-mêmes les médianes de Villeurbanne sur les ventes d'appartements réellement signées, quartier par quartier : le détail, les volumes de ventes et l'évolution depuis 2022 sont dans [prix au m² à Villeurbanne, les chiffres réels par quartier](/blog/prix-immobilier-villeurbanne-2026). Si votre bien est villeurbannais, c'est le point de départ le plus rapide." },
      { type: "p", text: "Ces médianes portent sur la **dernière année civile complète**, et c'est un choix de méthode qui découle directement du calendrier de publication ci-dessus : comme la base s'arrête à fin juin pour l'année en cours, un « prix 2026 » ne reposerait que sur un semestre — moins de ventes par quartier, et un semestre ne se compare pas à une année entière." },

      { type: "h2", text: "Quand faut-il faire estimer son bien par une agence ?" },
      { type: "p", text: "Dès que l'enjeu dépasse la curiosité. Une estimation maison situe correctement un bien standard dans son quartier ; elle se trompe davantage sur les biens atypiques — dernier étage, rez-de-chaussée, gros travaux, surface rare, copropriété fragile — parce que ce sont précisément les caractéristiques que la base ne contient pas. Nous avons mesuré cet écart de fiabilité dans [estimation en ligne ou en agence](/blog/estimation-en-ligne-ou-agence)." },
      { type: "p", text: "Notre [outil d'estimation](/estimation) fait les étapes 2 à 5 pour vous à partir des ventes proches de votre adresse, en moins de deux minutes, et un conseiller reprend ensuite les ajustements de l'étape 6. Pour un bien villeurbannais, la page [estimation immobilière à Villeurbanne](/estimation-immobiliere-villeurbanne) donne l'ordre de grandeur par quartier avant même de remplir le formulaire." },
    ],
    faq: [
      {
        q: "Peut-on estimer son bien immobilier gratuitement et soi-même ?",
        a: "Oui. La base DVF, publiée par la Direction générale des finances publiques sur data.gouv.fr, donne gratuitement et sans compte le prix signé de toutes les ventes des cinq dernières années, avec la date, la surface et le type de bien. Elle se consulte sur une carte, rue par rue. Il faut ensuite ajuster le résultat, car la base ne contient ni l'étage, ni l'état du logement, ni le DPE.",
      },
      {
        q: "Où trouver le prix réel des ventes immobilières à Villeurbanne ?",
        a: "Dans la base DVF (demandes de valeurs foncières) de la DGFiP, consultable gratuitement et sans compte sur l'application publique app.dvf.etalab.gouv.fr. Elle recense les mutations à titre onéreux des cinq dernières années. Le Rhône n'est pas concerné par l'exclusion de couverture ; la DGFiP indique en effet ne pas disposer des mutations du Bas-Rhin, du Haut-Rhin, de la Moselle et de Mayotte.",
      },
      {
        q: "Jusqu'à quelle date les ventes sont-elles visibles dans la base DVF ?",
        a: "La base est mise à jour deux fois par an, fin avril et fin octobre. La publication d'avril ajoute les données allant jusqu'à fin décembre de l'année passée, celle d'octobre jusqu'à fin juin de l'année en cours. Une vente signée en septembre 2026 n'apparaît donc pas avant la publication d'avril 2027. La DGFiP précise par ailleurs que la remontée des données peut être lente et qu'il manque encore une partie des données de l'année passée.",
      },
      {
        q: "Le prix affiché dans DVF comprend-il les frais de notaire et d'agence ?",
        a: "Non. La documentation officielle indique qu'il s'agit d'un prix « net vendeur », c'est-à-dire ne comprenant ni frais d'agence immobilière, ni frais de notaire. La TVA est en revanche incluse, et le montant d'un mobilier vendu avec le bien n'est pas compris dans le prix affiché. Un acheteur décaisse donc le prix DVF plus les frais d'acquisition, qu'il ne faut pas ajouter à une estimation de valeur.",
      },
      {
        q: "La surface indiquée dans DVF est-elle la surface loi Carrez ?",
        a: "Non. La surface affichée correspond à la surface réelle bâtie et non à la surface Carrez. Cette dernière est bien présente dans le fichier, mais elle est remplie sporadiquement et sans valeur légale. Un prix au m² calculé sur DVF ne porte donc pas sur la même surface que celle de votre annonce de vente, qui est une surface privative loi Carrez. Sur les 1 716 ventes d'appartements villeurbannais de 2025 portant une surface Carrez unique, les deux surfaces ne coïncident à moins de 0,5 m² près que dans 38,2 % des cas, mais l'écart médian entre elles n'est que de −0,31 % : le décalage est individuel, pas systématique.",
      },
      {
        q: "Faut-il prendre la moyenne ou la médiane des ventes comparables ?",
        a: "La médiane. Sur un échantillon de cinq à huit ventes, une seule transaction atypique — un bien entièrement refait, une vente entre proches, un lot vendu avec un parking — suffit à déplacer une moyenne, alors qu'elle ne déplace pas la médiane. C'est pour la même raison que nous publions des médianes, et non des moyennes, pour les quartiers de Villeurbanne.",
      },
      {
        q: "Pourquoi les prix par quartier publiés portent-ils sur l'année précédente ?",
        a: "Parce que la base DVF s'arrête à fin juin pour l'année en cours. Un prix au m² de l'année en cours ne reposerait donc que sur un semestre de ventes : moins de transactions par quartier, et un semestre n'est pas comparable à une année civile entière. Nous calculons donc nos médianes sur la dernière année complète publiée, ce qui garantit des volumes suffisants et une comparaison d'année à année homogène.",
      },
      {
        q: "Une estimation faite soi-même suffit-elle pour mettre son bien en vente ?",
        a: "Pour un bien standard dans un quartier où les ventes sont nombreuses, elle donne un ordre de grandeur correct. Elle se dégrade sur les biens atypiques — dernier étage, rez-de-chaussée, travaux lourds, surface rare, copropriété fragile — parce que ce sont exactement les caractéristiques absentes de la base : étage, état, exposition, charges. Au-delà de l'ordre de grandeur, un passage sur place reste nécessaire pour fixer un prix de mise en vente.",
      },
    ],
  },
  {
    slug: "prix-immobilier-villeurbanne-2026",
    title:
      "Prix au m² à Villeurbanne : les chiffres réels par quartier (2025-2026)",
    metaDescription:
      "Prix au m² à Villeurbanne calculés sur les ventes réelles (DVF) : 3 567 €/m² en 2025, 3 500 €/m² au 1er semestre 2026, médiane par quartier et par type.",
    h1: "Prix au m² à Villeurbanne : les chiffres réels, quartier par quartier",
    excerpt:
      "Nous avons recalculé les prix de Villeurbanne à partir des ventes d'appartements réellement signées (données DVF) : 3 567 €/m² en médiane sur les 1 875 ventes de 2025, jusqu'à 43 % d'écart entre quartiers, et 3 500 €/m² sur les 940 ventes du premier semestre 2026 (−1,4 %).",
    date: "2026-04-14",
    updated: "2026-11-06",
    internalHref: "/estimation",
    internalLabel: "Estimer gratuitement mon bien à Villeurbanne",
    blocks: [
      { type: "p", text: "Le prix médian d'un appartement à Villeurbanne est de **3 567 €/m²**, calculé sur les **1 875 ventes d'appartements réellement signées dans la commune en 2025**. Ce n'est pas une moyenne d'annonces : ce sont les prix inscrits chez le notaire, publiés par l'État dans la base DVF. Selon le quartier, la médiane va de 2 738 à 3 923 €/m², soit **43 % d'écart** entre le secteur le moins cher et le plus cher." },
      { type: "p", text: "Nous refaisons ce calcul nous-mêmes, quartier par quartier, parce que les « prix moyens » publiés par les portails mélangent souvent prix demandés et prix signés. Voici le détail, la méthode, et ce que ces chiffres permettent — ou pas — de conclure sur votre bien." },

      { type: "h2", text: "Quel est le prix au m² à Villeurbanne en 2026 ?" },
      { type: "p", text: "Le prix médian est de **3 567 €/m² pour un appartement** et **4 186 €/m² pour une maison**, sur les ventes de l'année 2025 (dernière année complète publiée). Le prix médian d'un appartement vendu à Villeurbanne s'établit à **195 000 €**, pour une surface médiane de 62 m²." },
      { type: "p", text: "Après trois années de baisse, le marché s'est stabilisé **sur l'année 2025** : la médiane appartement remonte de **+1,5 % entre 2024 et 2025**, mais reste **10,4 % en dessous de son niveau de 2022**. Cette stabilisation n'est pas confirmée par le premier semestre 2026, qui recule de 1,4 % : nous le mesurons dans la section suivante." },
      {
        type: "table",
        caption: "Villeurbanne — appartements anciens, prix de vente signés",
        headers: ["Année", "Médiane €/m²", "Prix médian", "Ventes analysées"],
        rows: [
          ["2022", "3 981 €", "221 760 €", "2 399"],
          ["2023", "3 851 €", "207 000 €", "1 847"],
          ["2024", "3 514 €", "194 000 €", "1 648"],
          ["**2025**", "**3 567 €**", "**195 000 €**", "**1 875**"],
        ],
        source:
          "Source : base DVF (demandes de valeurs foncières), data.gouv.fr / Etalab — extraction du 7 septembre 2026. Calcul Markus Immobilier.",
      },

      { type: "h2", text: "Les prix baissent-ils encore à Villeurbanne en 2026 ?" },
      { type: "p", text: "Oui, légèrement. Sur le **premier semestre 2026**, la médiane des appartements vendus à Villeurbanne s'établit à **3 500 €/m²**, contre **3 551 €/m²** sur le premier semestre 2025 : un recul de **1,4 %**, à méthode et périmètre identiques. La stabilisation de l'année 2025 n'est donc pas confirmée sur le début de 2026 — sans que l'on retrouve pour autant le rythme de baisse de 2023 et 2024, qui se comptait en points et non en décimales." },
      { type: "p", text: "Le volume, lui, continue de progresser : **940 ventes d'appartements exploitables** sur le semestre contre **898** un an plus tôt, soit **+4,7 %**. Le prix médian passe de 190 600 à **187 900 €**, et la surface médiane de 62 à **59 m²**. Au premier semestre 2026, on a donc acheté à Villeurbanne un peu plus souvent, un peu plus petit, et un peu moins cher au mètre carré." },
      {
        type: "table",
        caption:
          "Appartements vendus à Villeurbanne : premier semestre 2025 contre premier semestre 2026",
        headers: ["Type", "€/m² S1 2025", "€/m² S1 2026", "Évolution", "Ventes S1 2026"],
        rows: [
          ["Studio / T1", "3 944 €", "3 975 €", "+0,8 %", "161"],
          ["T2", "3 784 €", "3 731 €", "−1,4 %", "247"],
          ["T3", "3 463 €", "3 434 €", "−0,8 %", "294"],
          ["T4", "3 132 €", "3 125 €", "−0,2 %", "177"],
          ["T5 et +", "3 041 €", "3 155 €", "+3,7 %", "61"],
          ["**Tous appartements**", "**3 551 €**", "**3 500 €**", "**−1,4 %**", "**940**"],
        ],
        source:
          "Source : fichier brut des valeurs foncières de la DGFiP, ressource « Valeurs foncières 2026 - Premier semestre » publiée le 12 octobre 2026 sur data.gouv.fr, comparée au même semestre du fichier 2025. Mutations reconstituées puis filtrées selon la méthode décrite plus bas ; calcul Markus Immobilier, extraction du 6 novembre 2026. Le fichier géolocalisé d'Etalab, plus répandu, s'arrête encore à l'année 2025.",
      },
      { type: "p", text: "Deux enseignements se dégagent de ce tableau. D'abord, **le recul se concentre sur les T2 et les T3**, c'est-à-dire sur les deux typologies les plus échangées de la commune (541 des 940 ventes du semestre) : −1,4 % et −0,8 % au mètre carré, −2,1 % et −1,7 % sur le prix de vente médian. Les studios tiennent (+0,8 %) et les grands appartements remontent (+3,7 %), mais sur 61 ventes seulement pour les T5 et plus." },
      { type: "p", text: "Ensuite, **la composition des ventes s'est déplacée vers les petites surfaces** : studios et T2 représentent 43,4 % des ventes du semestre contre 39,5 % un an plus tôt. Or ce sont les biens les plus chers au mètre carré. La médiane communale recule donc malgré un déplacement qui la pousse mécaniquement vers le haut : le mouvement n'est pas un effet d'optique de typologie." },
      { type: "p", text: "Trois réserves, qui comptent autant que les chiffres. **Un semestre ne fait pas une tendance** : les médianes de référence de ce site restent celles de l'année 2025 close, et les prix par quartier publiés ci-dessous n'ont pas été remplacés. **Les médianes par type reposent sur 61 à 294 ventes** — celle des T5 et plus est la plus mince, donc la plus instable d'un semestre à l'autre. Enfin, **ce relevé n'est pas comparable ligne à ligne avec le tableau annuel ci-dessus** : il est recalculé depuis le fichier brut de la DGFiP, qui conserve les ventes que le fichier géolocalisé écarte faute d'adresse exploitable. Sur l'année 2025, les deux chemins donnent 1 896 ventes contre 1 875, et 3 562 contre 3 567 €/m², soit 0,14 % d'écart sur la médiane communale." },
      { type: "p", text: "L'évolution du même semestre **quartier par quartier**, et sa confrontation aux prix affichés par les sites d'estimation en ligne, sont publiées à part : [le détail du premier semestre 2026 par quartier](/blog/investir-locatif-lyon)." },

      { type: "h2", text: "Quel est le prix au m² par quartier à Villeurbanne ?" },
      { type: "p", text: "Les trois quartiers les plus chers sont **Ferrandière – Maisons-Neuves (3 923 €/m²)**, **Gratte-Ciel – Dedieu – Charmettes (3 846 €/m²)** et **Charpennes – Tonkin (3 524 €/m²)**. Le plus abordable est **Cyprian – Les Brosses, à 2 738 €/m²**. Chaque valeur ci-dessous est la médiane des ventes d'appartements de 2025 dans le périmètre officiel du quartier." },
      {
        type: "table",
        caption:
          "Prix médian au m² des appartements vendus en 2025, par quartier de Villeurbanne",
        headers: ["Quartier", "2025", "vs 2024", "vs 2022", "Ventes 2025"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 923 €", "+7,3 %", "−2,0 %", "187"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 846 €", "+1,2 %", "−10,6 %", "655"],
          ["Charpennes – Tonkin", "3 524 €", "−1,3 %", "−13,2 %", "200"],
          ["Perralière – Grandclément", "3 375 €", "+1,3 %", "−11,4 %", "330"],
          ["Buers – Croix-Luizet", "3 271 €", "+2,1 %", "−11,5 %", "223"],
          ["Cusset – Bonnevay", "3 171 €", "+3,1 %", "−5,8 %", "213"],
          ["Cyprian – Les Brosses", "2 738 €", "+3,4 %", "−10,0 %", "53"],
        ],
        source:
          "Sources : ventes DVF 2022-2025 (data.gouv.fr / Etalab) rattachées aux contours officiels des quartiers de la Métropole de Lyon (data.grandlyon.com). Extraction du 7 septembre 2026, calcul Markus Immobilier. Le quartier Saint-Jean n'est pas listé : trop peu de ventes pour une médiane fiable.",
      },
      { type: "p", text: "Un point mérite d'être souligné : **Ferrandière – Maisons-Neuves est le seul quartier revenu quasiment à son niveau de 2022** (−2,0 %), quand Charpennes – Tonkin reste 13,2 % en dessous. La reprise n'est pas homogène à l'échelle de la commune." },
      { type: "p", text: "Si vous achetez plutôt que vous ne vendez, nous avons traduit ces mêmes médianes en surfaces accessibles : [ce que 200 000, 250 000 et 300 000 € achètent, quartier par quartier](/blog/ou-acheter-villeurbanne-quartiers)." },

      { type: "h2", text: "Combien coûte un T2 ou un T3 à Villeurbanne ?" },
      { type: "p", text: "Un T2 s'est vendu **170 000 € en médiane en 2025** (45 m²), un T3 **226 250 €** (65 m²) et un T4 **255 000 €** (81 m²). Le prix au m² baisse mécaniquement avec la taille : 4 000 €/m² pour un studio contre 2 967 €/m² pour un T5. C'est la règle sur tout le marché lyonnais — les petites surfaces se paient plus cher au mètre carré, portées par la demande locative et étudiante (le campus de la Doua est à Villeurbanne)." },
      {
        type: "table",
        caption: "Appartements vendus à Villeurbanne en 2025, par nombre de pièces",
        headers: ["Type", "Prix médian", "€/m² médian", "Surface médiane", "Ventes"],
        rows: [
          ["Studio / T1", "115 000 €", "4 000 €", "30 m²", "309"],
          ["T2", "170 000 €", "3 830 €", "45 m²", "435"],
          ["T3", "226 250 €", "3 494 €", "65 m²", "578"],
          ["T4", "255 000 €", "3 211 €", "81 m²", "406"],
          ["T5 et +", "290 670 €", "2 967 €", "100 m²", "116"],
        ],
        source:
          "Source : base DVF 2025 (data.gouv.fr / Etalab), ventes d'appartements à Villeurbanne. Calcul Markus Immobilier, extraction du 7 septembre 2026.",
      },
      { type: "p", text: "Ce tableau porte sur l'**année 2025 complète**, la référence la plus robuste dont nous disposons. Les mêmes médianes recalculées sur le **premier semestre 2026** figurent plus haut : elles sont plus récentes, mais établies sur deux fois moins de ventes." },

      { type: "h2", text: "Comment ces prix ont-ils été calculés ?" },
      { type: "p", text: "Nous partons de la base **DVF (demandes de valeurs foncières)** publiée par l'État sur data.gouv.fr, qui recense chaque mutation immobilière enregistrée par les notaires, avec son prix réel et sa localisation. Nous ne retenons que les ventes exploitables, puis nous rattachons chaque vente à son quartier par ses coordonnées GPS." },
      { type: "p", text: "Les règles de filtrage appliquées, pour que vous puissiez juger de la fiabilité des chiffres :" },
      { type: "ul", items: [
        "**Ventes uniquement** (les échanges, adjudications et expropriations sont exclus).",
        "**Un seul logement par transaction** : les ventes d'immeubles entiers ou de lots multiples sont écartées, car leur prix au m² n'a pas de sens.",
        "**Surface bâtie ≥ 10 m²** et prix au m² compris entre 800 et 12 000 € — au-delà, il s'agit presque toujours d'une erreur de saisie ou d'une vente atypique.",
        "**Rattachement au quartier** par point-dans-polygone, à partir des contours officiels de quartiers publiés par la Métropole de Lyon.",
        "**Médiane et non moyenne** : la médiane n'est pas tirée vers le haut par quelques ventes exceptionnelles.",
      ] },
      { type: "p", text: "Deux limites à connaître. D'abord, **DVF est publiée avec du décalage** : 2025 reste la dernière **année complète** publiée, et les ventes du premier semestre 2026 ne sont disponibles que depuis le 12 octobre 2026 — celles du second semestre ne le seront pas avant 2027. Ensuite, la base ne dit rien de l'état du bien, de l'étage, de l'exposition ni du DPE — trois facteurs qui expliquent l'essentiel des écarts à l'intérieur d'un même quartier." },

      { type: "h2", text: "Pourquoi un prix de quartier ne suffit pas à estimer votre bien" },
      { type: "p", text: "Parce que l'écart à l'intérieur d'un quartier est presque toujours plus grand que l'écart entre quartiers. Deux appartements de même surface dans la même rue peuvent afficher 15 à 20 % de différence selon l'étage, la présence d'un ascenseur, l'exposition, l'état et le DPE. Un prix médian de quartier vous donne un ordre de grandeur, pas une valeur." },
      { type: "p", text: "Pour resserrer ce cadrage, nos [repères d'estimation par quartier à Villeurbanne](/estimation-immobiliere-villeurbanne) déclinent ces médianes par typologie (T2, T3) plutôt qu'au mètre carré nu." },
      { type: "p", text: "Ces médianes disent à quel prix la commune se vend, pas à qui confier la vente. Les honoraires pratiqués pour vendre à Villeurbanne, le rôle de l'agence entre l'estimation et la signature et la différence entre une indépendante et un réseau franchisé sont réunis sur [notre page d'agence à Villeurbanne](/agence-immobiliere-villeurbanne)." },
      { type: "p", text: "Les critères qui font bouger le prix par rapport à la médiane de votre quartier :" },
      { type: "ul", items: [
        "**L'étage et l'ascenseur** : un dernier étage avec ascenseur se paie ; un 4ᵉ sans ascenseur se décote.",
        "**Le DPE** : depuis l'interdiction de louer les logements classés G (janvier 2025) puis F (janvier 2028), les passoires thermiques se négocient nettement en dessous du marché. Elles sont rares dans la commune — [4,9 % des appartements diagnostiqués](/blog/dpe-2026-ce-qui-change) — et concentrées sur le bâti d'avant 1975.",
        "**L'extérieur** : balcon, terrasse ou jardin — un différenciateur majeur depuis 2020.",
        "**Les charges de copropriété** : élevées, elles réduisent directement le budget de l'acheteur, donc le prix qu'il peut proposer.",
        "**Le stationnement** : un garage ou une place se valorise à part, en plus du prix au m² habitable.",
      ] },

      { type: "h2", text: "Ce que ces chiffres changent si vous vendez en 2026" },
      { type: "p", text: "Un marché stable en 2025 puis en léger recul au premier semestre 2026 signifie qu'un bien correctement positionné se vend — mais que le marché ne rattrape plus les erreurs de prix. Un bien affiché 10 % au-dessus de sa valeur ne trouvera pas d'acheteur en attendant que le marché monte : il stagnera, puis se vendra en dessous de son prix réel après plusieurs baisses successives." },
      { type: "p", text: "Le nombre de ventes est reparti à la hausse en 2025 (1 875 contre 1 648 en 2024, soit **+14 %**), et il a encore progressé de **4,7 %** au premier semestre 2026 : il y a des acheteurs. Ils comparent simplement beaucoup mieux qu'en 2021." },
      { type: "p", text: "Notre estimation en ligne applique la même méthode que cet article, mais à l'échelle de votre rue : elle croise les ventes DVF réellement conclues autour de votre adresse avec les caractéristiques précises de votre logement. Comptez moins de deux minutes, et vous recevez le rapport détaillé." },
      { type: "p", text: "Une précision utile avant de vous lancer : une médiane de quartier ne suffit jamais à elle seule à fixer un prix. Nous avons mesuré [de combien un prix au m² peut se tromper à Villeurbanne](/blog/estimation-en-ligne-ou-agence) — l'écart est plus large qu'on ne le croit, et il varie fortement d'un quartier à l'autre." },
    ],
    faq: [
      {
        q: "Quel est le prix au m² à Villeurbanne en 2026 ?",
        a: "Sur le premier semestre 2026, dernière période publiée, la médiane des appartements vendus à Villeurbanne est de 3 500 €/m², calculée sur 940 ventes (fichier brut des valeurs foncières de la DGFiP, publié le 12 octobre 2026). Sur l'année 2025, dernière année complète, elle était de 3 567 €/m² sur 1 875 ventes. Pour une maison, la médiane 2025 est de 4 186 €/m².",
      },
      {
        q: "Quel est le quartier le plus cher de Villeurbanne ?",
        a: "Ferrandière – Maisons-Neuves, avec une médiane de 3 923 €/m² sur les ventes d'appartements de 2025, devant Gratte-Ciel – Dedieu – Charmettes (3 846 €/m²). Le quartier le plus abordable est Cyprian – Les Brosses, à 2 738 €/m².",
      },
      {
        q: "Les prix de l'immobilier baissent-ils encore à Villeurbanne ?",
        a: "Légèrement, oui. Après une remontée de 1,5 % entre 2024 et 2025, la médiane au m² des appartements recule de 1,4 % entre le premier semestre 2025 (3 551 €/m²) et le premier semestre 2026 (3 500 €/m²), à méthode identique. Le recul porte surtout sur les T2 (−1,4 %) et les T3 (−0,8 %) ; les studios (+0,8 %) et les grands appartements résistent. Le niveau reste 10,4 % en dessous de 2022, et la situation est inégale selon les quartiers : Ferrandière – Maisons-Neuves est presque revenu à son niveau de 2022, quand Charpennes – Tonkin reste 13,2 % en dessous. Un semestre ne fait toutefois pas une tendance.",
      },
      {
        q: "Combien coûte un T3 à Villeurbanne ?",
        a: "Un T3 s'est vendu 226 250 € en médiane à Villeurbanne en 2025, pour une surface médiane de 65 m², soit 3 494 €/m². 578 T3 ont été vendus dans la commune cette année-là. Sur le premier semestre 2026, relevé recalculé depuis le fichier brut de la DGFiP, la médiane est de 222 550 € pour 64 m², soit 3 434 €/m², sur 294 ventes.",
      },
      {
        q: "Combien coûte un T2 à Villeurbanne en 2026 ?",
        a: "165 000 € en médiane sur le premier semestre 2026, pour une surface médiane de 46 m², soit 3 731 €/m². C'est la typologie la plus échangée après le T3 : 247 ventes sur le semestre, contre 210 sur le premier semestre 2025, où la médiane était de 168 500 € et 3 784 €/m².",
      },
      {
        q: "Combien d'appartements se sont vendus à Villeurbanne au premier semestre 2026 ?",
        a: "940 ventes d'appartements exploitables, contre 898 sur le premier semestre 2025, soit +4,7 %. Le prix médian est de 187 900 € pour une surface médiane de 59 m². Source : fichier brut des valeurs foncières de la DGFiP publié le 12 octobre 2026, calcul Markus Immobilier.",
      },
      {
        q: "D'où viennent ces prix au m² ?",
        a: "De la base DVF (demandes de valeurs foncières) publiée par l'État sur data.gouv.fr, qui recense le prix réel de chaque vente enregistrée par les notaires. Markus Immobilier recalcule les médianes en écartant les ventes de lots multiples et les valeurs aberrantes, et rattache chaque vente à son quartier via les contours officiels de la Métropole de Lyon.",
      },
    ],
  },
  {
    slug: "vendre-appartement-lyon-etapes",
    title: "Vendre son appartement à Villeurbanne ou à Lyon : les 7 étapes dans l'ordre",
    metaDescription:
      "Les sept étapes d'une vente dans l'ordre, et ce que chacune impose : le DPE avant l'annonce, les quatre mentions obligatoires de l'annonce, les documents dus à la promesse.",
    h1: "Vendre son appartement à Villeurbanne ou à Lyon : les 7 étapes dans l'ordre",
    excerpt:
      "Une seule étape d'une vente a sa place fixée par la loi : le DPE doit exister avant l'annonce, parce que l'annonce doit en afficher les classements. Publier sans ces mentions expose un vendeur particulier à une amende administrative pouvant atteindre 3 000 €.",
    date: "2026-04-21",
    updated: "2026-11-25",
    internalHref: "/vendre",
    internalLabel: "Confier la vente de mon bien",
    blocks: [
      { type: "p", text: "**Les sept étapes d'une vente se suivent dans cet ordre : estimer le bien, choisir son mandat, faire établir le DPE, publier l'annonce, faire visiter, accepter une offre, signer. Et une seule de ces places est imposée par la loi, celle du DPE : il doit exister avant l'annonce, parce que l'annonce doit en afficher les deux classements.** Les six autres relèvent du bon sens et peuvent se chevaucher. Celle-là est une obligation, et publier une annonce sans les mentions que le DPE commande expose un vendeur particulier à une amende administrative pouvant atteindre 3 000 €." },
      { type: "p", text: "Cette page est le fil chronologique d'une vente villeurbannaise : à chaque étape, ce que vous devez avoir en main, qui le produit, et quel texte le rend obligatoire. Les points qui méritent une page entière — le prix, le mandat, les diagnostics, les délais du compromis — ont la leur, et nous y renvoyons plutôt que de les résumer mal." },

      { type: "h2", text: "Quelles sont les étapes pour vendre un appartement, dans l'ordre ?" },
      { type: "p", text: "**Dans l'ordre ci-dessous, en retenant que le prix se décide avant tout le reste et que le DPE se commande avant la publication de l'annonce.** Les trois premières étapes ne dépendent que de vous ; les quatre suivantes dépendent du marché, puis d'un acquéreur, puis d'un notaire, et leur durée ne vous appartient plus." },
      { type: "p", text: "Les sept étapes d'une vente d'appartement à Villeurbanne, telles que nous les menons :" },
      {
        type: "steps",
        name: "Les sept étapes d'une vente d'appartement à Villeurbanne",
        items: [
          {
            name: "Fixer un prix de départ sur les ventes signées",
            text: "Partez de la médiane des ventes réellement enregistrées dans votre quartier, pas des prix affichés dans les annonces du secteur : l'écart entre les deux atteint 25,1 % sur la commune. Un prix calé sur l'affichage voisin recopie cet écart au lieu de le corriger.",
          },
          {
            name: "Choisir son mandat et le signer par écrit",
            text: "Le type de mandat décide de qui peut présenter votre bien, de la durée pendant laquelle vous êtes engagé et des conditions pour en sortir. Il n'a aucun effet sur le montant des honoraires, contrairement à une idée répandue.",
          },
          {
            name: "Faire établir le DPE, avant tout le reste du dossier",
            text: "Le DPE est le seul diagnostic dont la place dans le calendrier est imposée : dès que le bien est offert à la vente, vous devez le tenir à la disposition de tout candidat acquéreur, et ses deux classements doivent figurer dans l'annonce. Les autres diagnostics peuvent suivre, tant qu'ils sont là pour la promesse.",
          },
          {
            name: "Publier une annonce qui porte ses quatre mentions obligatoires",
            text: "Classe énergie, classe climat, montant estimé des dépenses annuelles d'énergie, et pour un logement classé F ou G la mention de l'obligation de performance. Ces mentions ne sont pas une formalité d'agence : leur absence est passible d'une amende administrative.",
          },
          {
            name: "Faire visiter avec l'état des risques en main",
            text: "L'état des risques est dû à l'acquéreur dès la première visite, établi depuis moins de six mois. C'est la seule pièce du dossier qui s'impose aussi tôt, et elle se télécharge gratuitement.",
          },
          {
            name: "Recevoir une offre écrite et l'accepter en connaissance",
            text: "Une offre écrite acceptée forme la vente sur le prix et la chose. Avant de signer votre acceptation, vérifiez le montant, la date limite de validité que l'acquéreur y a inscrite et les conditions qu'il annonce.",
          },
          {
            name: "Signer la promesse, purger les délais, signer l'acte",
            text: "Les sept blocs de documents de copropriété doivent être remis au plus tard à la signature de la promesse. S'ouvrent ensuite les 10 jours de rétractation de l'acquéreur, le mois minimum de la condition de prêt et les deux mois du droit de préemption urbain, avant l'acte authentique.",
          },
        ],
      },
      { type: "p", text: "Chaque étape qui porte un risque d'erreur a sa page : le prix sur [les prix réellement signés à Villeurbanne](/blog/prix-immobilier-villeurbanne-2026), le mandat sur [mandat simple ou exclusif](/blog/mandat-simple-ou-exclusif), la liste complète et les durées de validité sur [les diagnostics obligatoires](/blog/diagnostics-obligatoires-vente), et les délais de la fin de parcours sur [compromis de vente : les délais réels](/blog/compromis-de-vente-delais)." },

      { type: "h2", text: "Faut-il faire les diagnostics avant ou après avoir publié l'annonce ?" },
      { type: "p", text: "**Le DPE avant, obligatoirement ; les autres diagnostics peuvent attendre, à condition d'être au dossier pour la promesse.** Deux articles du code de la construction et de l'habitation imposent cet ordre, et c'est la seule contrainte de calendrier que la loi fasse peser sur un vendeur avant qu'un acquéreur n'existe." },
      { type: "p", text: "Le premier est l'article **L126-28** : « Lorsque l'immeuble est offert à la vente ou à la location, le propriétaire tient le diagnostic de performance énergétique à la disposition de tout candidat acquéreur ou locataire. » L'obligation naît donc le jour de la mise en vente, pas celui de la promesse. Le second est l'article **L126-33**, qui exige que les classements énergétique et climatique figurent dans l'annonce elle-même : une annonce publiée sans DPE ne peut pas être conforme, puisque les lettres à y inscrire n'existent pas encore." },
      { type: "p", text: "Pour les autres pièces, l'ordre est libre et il y a un intérêt à ne pas s'y précipiter : chaque diagnostic a une durée de validité propre, et celui qui expire avant la signature doit être refait à vos frais. Nous les détaillons une par une, avec leur durée, sur [les diagnostics obligatoires avant de vendre](/blog/diagnostics-obligatoires-vente). Un appartement vendu seul en copropriété échappe en revanche à l'audit énergétique, même classé F ou G : cette obligation ne vise que les maisons et les immeubles en monopropriété." },

      { type: "h2", text: "Qu'est-ce que mon annonce de vente doit obligatoirement afficher ?" },
      { type: "p", text: "**Quatre mentions, dont trois concernent toutes les ventes de logement et une seulement les logements classés F ou G.** Elles sont fixées par l'article L126-33 du code de la construction et de l'habitation pour le principe, et par les articles R126-21 à R126-24 du même code pour la forme — jusqu'à la taille des caractères et la couleur." },
      { type: "ul", items: [
        "**La classe énergie et la classe climat, dans une annonce de presse écrite.** Les deux lettres s'écrivent en majuscules, précédées des mots « classe énergie » et « classe climat », en caractères au moins aussi grands que le texte de l'annonce (article R126-21).",
        "**Les mêmes deux classements, dans une annonce en ligne ou affichée en vitrine.** Le texte exige qu'ils apparaissent « de façon lisible et en couleur » (article R126-22).",
        "**Le montant estimé des dépenses annuelles d'énergie.** Il doit être précédé de la mention exacte « Montant estimé des dépenses annuelles d'énergie pour un usage standard : » et préciser l'année de référence des prix de l'énergie retenus (article R126-23).",
        "**Pour un logement classé F ou G seulement, la mention « Logement à consommation énergétique excessive : ».** Ses termes sont fixés par arrêté et elle doit être en caractères au moins aussi grands que le texte de l'annonce (articles R126-24 et L173-2).",
      ] },
      { type: "p", text: "**Et ces mentions sont sanctionnées, y compris pour un particulier qui vend seul.** Le II de l'article L126-33 prévoit, pour un professionnel, une amende administrative pouvant atteindre 3 000 € s'il s'agit d'une personne physique et 15 000 € s'il s'agit d'une personne morale. Le III en prévoit une de 3 000 € au plus pour un non-professionnel, après une mise en demeure restée sans effet. La sanction vise donc le vendeur lui-même, et pas seulement le professionnel qui diffuse l'annonce pour lui." },
      { type: "p", text: "La quatrième mention mérite une précision que les textes rendent lisible et que les guides écrasent. Jusqu'au 31 décembre 2027, c'est **l'obligation elle-même** qui se mentionne dans l'annonce d'un logement classé F ou G, et non son non-respect : le III de l'article L173-2 impose depuis le 1er janvier 2022 d'indiquer, dans les publicités comme dans l'acte de vente, qu'à compter du 1er janvier 2028 le niveau de performance d'un logement devra être compris entre les classes A et E. À partir de cette date de 2028, le même texte fera basculer la mention vers le constat du non-respect. À Villeurbanne, cela concerne **2 454 appartements sur les 49 717 qui disposent d'un DPE, soit 4,9 %** — une proportion plus faible qu'en France, et qui se concentre sur le parc d'avant 1975, comme le détaille notre page sur [les passoires énergétiques et le DPE à Villeurbanne](/blog/dpe-2026-ce-qui-change)." },

      { type: "h2", text: "À quel prix mettre son appartement en vente à Villeurbanne ?" },
      { type: "p", text: "**Au niveau des ventes réellement signées dans votre quartier, et non des prix affichés autour de vous : l'écart entre les deux atteint 25,1 % sur la commune.** Un prix d'annonce se cale presque toujours sur d'autres prix d'annonce, ce qui revient à copier une erreur. Les prix signés, eux, sont publics : ils sont enregistrés par les notaires et publiés par l'État." },
      { type: "p", text: "Le chiffre a été mesuré sur le premier semestre 2026 : un prix affiché relevé à 4 380 €/m² pour l'ensemble de la commune se compare à une médiane signée de 3 500 €/m² sur 940 ventes d'appartements, soit **39 600 € d'écart sur un T2 de 45 m²**. Le détail quartier par quartier, et la méthode, sont sur [investir dans le locatif à Lyon et à Villeurbanne](/blog/investir-locatif-lyon)." },
      { type: "p", text: "La deuxième chose à savoir avant de fixer un prix est que la commune n'a pas un prix mais sept. Sur le même semestre, la médiane va de **2 491 €/m² à Cyprian – Les Brosses à 3 966 €/m² à Ferrandière – Maisons-Neuves**. Un appartement n'est donc jamais « au prix du marché villeurbannais » : il est au prix de son quartier, et nos [prix de l'immobilier à Villeurbanne](/blog/prix-immobilier-villeurbanne-2026) donnent les sept. Si vous voulez un ordre de grandeur en deux minutes, notre [outil d'estimation](/estimation) part de ces mêmes données." },
      { type: "p", text: "Un vendeur lyonnais se pose la même question à l'échelle des arrondissements, et la réponse de 2025 n'est pas celle qu'on attend : la médiane lyonnaise est passée de 4 485 à 4 470 €/m², soit - 0,3 %, pendant que le nombre de ventes d'appartements progressait de 16 %. [Ce que les ventes de 2025 disent du marché lyonnais](/estimation-immobiliere-lyon) détaille ce mouvement arrondissement par arrondissement." },

      { type: "h2", text: "Combien de temps faut-il pour vendre un appartement à Villeurbanne ?" },
      { type: "p", text: "**Markus Immobilier ne publie pas de délai de vente moyen, parce qu'aucune source publique ne permet de le calculer à la maille communale : la base DVF enregistre la date de signature, jamais la date de mise en vente.** Les durées que l'on trouve en ligne pour Lyon proviennent d'études d'ancienneté variable et ne concordent pas entre elles. Nous préférons l'écrire que publier un chiffre que nous ne pourrions pas sourcer." },
      { type: "p", text: "Ces durées, nous les avons reprises une par une plutôt que de les moyenner : elles vont de 26 à 202 jours selon la source consultée, et aucune ne compte la même chose. Le relevé daté et attribué de ce que chacune mesure réellement est sur notre page [ce que les délais de vente publiés mesurent](/blog/vendre-vite-lyon)." },
      { type: "p", text: "Ce qui est chiffrable, en revanche, c'est la seconde moitié du calendrier — celle qui commence à l'offre acceptée. Trois délais y sont fixés et ne se négocient pas : les **10 jours** de rétractation de l'acquéreur, qui courent à compter du lendemain de la première présentation de la lettre de notification (article L271-1 du code de la construction et de l'habitation) ; le **mois minimum** de la condition suspensive de prêt (article L313-41 du code de la consommation) ; et les **deux mois** du droit de préemption urbain, qui à Villeurbanne est tenu par la Métropole de Lyon et peut être suspendu par une simple demande de pièces. Le calcul complet, de l'offre à la remise des clés, est posé sur [la check-list d'un achat à Villeurbanne](/blog/achat-immobilier-lyon-checklist)." },
      { type: "p", text: "Pour un vendeur, la conséquence pratique est simple : la part du calendrier sur laquelle vous pouvez agir est presque entièrement en amont de l'offre. Un prix juste au premier jour et un dossier complet avant la promesse sont les deux seuls leviers réels sur la durée totale." },

      { type: "h2", text: "Quels documents faut-il remettre, et à quel moment exactement ?" },
      { type: "p", text: "**Les pièces d'une vente ne sont pas dues toutes en même temps : cinq moments distincts les commandent, de la mise en vente à la veille de l'acte.** C'est la confusion la plus coûteuse d'une vente, parce qu'un document attendu trop tard décale la signature, et qu'un document manquant à la promesse peut repousser le point de départ du délai de rétractation." },
      { type: "ul", items: [
        "**Dès la mise en vente : le DPE**, tenu à la disposition de tout candidat acquéreur (article L126-28 du code de la construction et de l'habitation).",
        "**Dans l'annonce : les deux classements du DPE et le montant estimé des dépenses annuelles d'énergie** (article L126-33 du même code).",
        "**Dès la première visite : l'état des risques**, établi depuis moins de six mois (article L125-5 du code de l'environnement, dans sa rédaction en vigueur depuis le 1er janvier 2025).",
        "**Au plus tard à la signature de la promesse : les sept blocs de documents et d'informations de copropriété** (article L721-2 du code de la construction et de l'habitation, dans sa rédaction en vigueur depuis le 1er janvier 2024).",
        "**Avant l'acte, à la demande du notaire : l'état daté**, établi par le syndic et plafonné à 380 € TTC (décret n° 2020-153 du 21 février 2020).",
      ] },
      { type: "p", text: "Un piège mérite d'être connu du vendeur plutôt que subi : tous les documents de copropriété ne reportent pas le délai de rétractation de l'acquéreur. **Seuls ceux des 1° et 2° du II de l'article L721-2 ont cet effet** — l'organisation de l'immeuble et les informations financières. Les blocs suivants, du carnet d'entretien au plan pluriannuel de travaux, sont obligatoires, mais leur absence ne remet pas l'horloge à zéro. La distinction, la jurisprudence qui la fixe et ce qu'elle change pour une vente villeurbannaise sont détaillés sur [compromis de vente : les délais réels](/blog/compromis-de-vente-delais)." },

      { type: "h2", text: "Peut-on vendre son appartement seul, sans agence ?" },
      { type: "p", text: "**Oui, rien ne l'interdit — mais les obligations du vendeur ne s'allègent pas, et l'amende de 3 000 € de l'article L126-33 vise expressément le non-professionnel.** Les mentions de l'annonce, le DPE tenu à disposition, l'état des risques en première visite et les documents de copropriété à la promesse restent intégralement à votre charge." },
      { type: "p", text: "Ce que l'on économise et ce que l'on risque sont chiffrés sur [vendre sans agence à Villeurbanne](/blog/vendre-sans-agence), et nos [honoraires](/honoraires) sont publiés. Nous accompagnons la vente de bout en bout depuis notre agence du 87 rue Édouard Vaillant, à Villeurbanne." },

      { type: "h2", text: "Nos sources" },
      { type: "p", text: "**Obligations liées au DPE et à l'annonce** : code de la construction et de l'habitation, articles **L126-28**, **L126-33**, **L173-2** et **R126-21 à R126-24**, dans leur rédaction en vigueur, relus le 25 novembre 2026 sur la republication des codes officiels de droit.org (payload XML du code, dernière mise à jour du 9 octobre 2026). Les articles L126-33 et L173-2 sont issus de la loi n° 2021-1104 du 22 août 2021, articles 153 et 158 ; les articles R126-21, R126-22 et R126-24 du décret n° 2021-872 du 30 juin 2021 ; l'article R126-23 du décret n° 2020-1609 du 17 décembre 2020. **Documents de copropriété** : article **L721-2** du même code, en vigueur depuis le 1er janvier 2024. **Délai de rétractation** : article **L271-1**. **Condition de prêt** : article **L313-41** du code de la consommation. **Prix** : fichier brut des valeurs foncières de la DGFiP, ressource « Valeurs foncières 2026 - Premier semestre » publiée le 12 octobre 2026 sur data.gouv.fr, calcul Markus Immobilier. **Étiquettes DPE villeurbannaises** : base des diagnostics de performance énergétique de l'ADEME, relevé du 11 octobre 2026." },
    ],
    faq: [
      {
        q: "Dans quel ordre faut-il s'y prendre pour vendre un appartement ?",
        a: "Estimer le bien, choisir son mandat, faire établir le DPE, publier l'annonce, faire visiter, accepter une offre, signer. Une seule de ces places est imposée par la loi, celle du DPE : il doit exister avant l'annonce, parce que l'annonce doit en afficher les deux classements. Les six autres relèvent du bon sens et peuvent se chevaucher.",
      },
      {
        q: "Faut-il faire les diagnostics avant de publier l'annonce ?",
        a: "Le DPE oui, obligatoirement ; les autres peuvent attendre, à condition d'être au dossier pour la promesse. L'article L126-28 du code de la construction et de l'habitation impose au propriétaire de tenir le DPE à la disposition de tout candidat acquéreur dès que le bien est offert à la vente, et l'article L126-33 exige que ses classements figurent dans l'annonce.",
      },
      {
        q: "Qu'est-ce qu'une annonce de vente doit obligatoirement afficher ?",
        a: "La classe énergie, la classe climat, le montant estimé des dépenses annuelles d'énergie pour un usage standard avec l'année de référence des prix retenus, et pour un logement classé F ou G la mention « Logement à consommation énergétique excessive : ». La forme est fixée par les articles R126-21 à R126-24 du code de la construction et de l'habitation, jusqu'à la taille des caractères et la couleur.",
      },
      {
        q: "Que risque un vendeur qui publie une annonce sans les classements du DPE ?",
        a: "Une amende administrative. Le II de l'article L126-33 du code de la construction et de l'habitation la plafonne à 3 000 € pour un professionnel personne physique et à 15 000 € pour une personne morale ; le III la plafonne à 3 000 € pour un non-professionnel, après une mise en demeure restée sans effet.",
      },
      {
        q: "Combien de temps faut-il pour vendre un appartement à Villeurbanne ?",
        a: "Markus Immobilier ne publie pas de délai de vente moyen, faute de donnée publiable : la base DVF enregistre la date de signature, jamais la date de mise en vente. Ce qui est fixé, c'est la seconde moitié du calendrier, à partir de l'offre acceptée : 10 jours de rétractation de l'acquéreur, un mois minimum de condition suspensive de prêt, et deux mois de droit de préemption urbain, suspendables.",
      },
      {
        q: "À quel prix mettre son appartement en vente à Villeurbanne ?",
        a: "Au niveau des ventes réellement signées dans son quartier, et non des prix affichés alentour : l'écart atteint 25,1 % sur la commune, soit 39 600 € sur un T2 de 45 m². Et la commune n'a pas un prix mais sept : sur le premier semestre 2026, la médiane va de 2 491 €/m² à Cyprian – Les Brosses à 3 966 €/m² à Ferrandière – Maisons-Neuves.",
      },
      {
        q: "Tous les documents de copropriété manquants retardent-ils le délai de rétractation ?",
        a: "Non. Seuls les documents des 1° et 2° du II de l'article L721-2 du code de la construction et de l'habitation ont cet effet : ceux qui concernent l'organisation de l'immeuble et les informations financières. Les blocs suivants, du carnet d'entretien au plan pluriannuel de travaux, sont obligatoires, mais leur absence ne reporte pas le point de départ du délai.",
      },
      {
        q: "Un appartement classé F ou G exige-t-il un audit énergétique pour être vendu ?",
        a: "Non, pas s'il s'agit d'un lot de copropriété. L'audit énergétique obligatoire en cas de vente ne concerne que les maisons individuelles et les immeubles composés de plusieurs logements dont le vendeur est l'unique propriétaire. Un appartement vendu seul au sein d'une copropriété n'y est pas soumis, quelle que soit son étiquette, mais le DPE reste obligatoire.",
      },
    ],
  },
  {
    slug: "frais-de-notaire-lyon-2026",
    title: "Frais de notaire à Villeurbanne et à Lyon en 2026 : le calcul exact",
    metaDescription:
      "5,00 % de droits de mutation à Villeurbanne, 4,50 % pour un primo-accédant sans condition de ressources. Les frais de notaire calculés quartier par quartier.",
    h1: "Frais de notaire à Villeurbanne et à Lyon en 2026 : le calcul exact",
    excerpt:
      "Le taux voté par la Métropole de Lyon, le barème des émoluments, et la facture réelle calculée sur les prix d'appartements signés en 2025 dans les 7 quartiers de Villeurbanne.",
    date: "2026-04-28",
    updated: "2026-10-17",
    internalHref: "/acheter",
    internalLabel: "Être accompagné pour mon achat",
    blocks: [
      { type: "p", text: "Mal nommés, les « frais de notaire » ne vont pour l'essentiel pas au notaire : ce sont d'abord des taxes. Et ces taxes ne sont pas les mêmes partout en France — leur taux principal est voté collectivité par collectivité. Cet article publie le taux réellement applicable à Villeurbanne au 1ᵉʳ juin 2026, le barème national des émoluments, et la facture recalculée sur les prix d'appartements réellement signés dans chacun des 7 quartiers de la commune." },

      { type: "h2", text: "Quel est le taux des frais de notaire à Villeurbanne en 2026 ?" },
      { type: "p", text: "**La part principale des frais, le droit de mutation départemental, est de 5,00 % à Villeurbanne — et de 4,50 % si l'acheteur est primo-accédant.** Villeurbanne ne relève pas du département du Rhône mais de la **Métropole de Lyon**, qui vote son propre taux : les deux collectivités sont d'ailleurs listées séparément dans le tableau officiel de la DGFiP. Taxe communale et prélèvement de l'État compris, la part fiscale représente **6,32 % du prix** pour un acheteur ordinaire et **5,81 %** pour un primo-accédant." },
      { type: "p", text: "Le taux départemental n'est pas la seule taxe. Deux prélèvements s'y ajoutent automatiquement, dans des proportions beaucoup plus faibles :" },
      {
        type: "table",
        caption: "Les trois taxes dues sur une vente d'appartement ancien à Villeurbanne",
        source:
          "Taux départemental : tableau « Droits d'enregistrement et taxe de publicité foncière — taux applicables au 1ᵉʳ juin 2026 », DGFiP (impots.gouv.fr), ligne « 69 Métropole de Lyon », relu le 17/10/2026 — la version « au 1ᵉʳ juin 2026 » reste la plus récente publiée par la DGFiP à cette date. Taxe communale : article 1584 du CGI ; le même document liste les deux seules communes de France ayant voté une réduction en 2026 (Lamentin en Guadeloupe et Tsingoni à Mayotte), et Villeurbanne n'en fait pas partie. Prélèvement de l'État : article 1647, V du CGI (2,37 % du droit départemental).",
        headers: ["Taxe", "Acheteur ordinaire", "Primo-accédant"],
        rows: [
          ["Droit de mutation, part Métropole de Lyon", "5,00 % du prix", "4,50 % du prix"],
          ["Taxe communale additionnelle (Villeurbanne)", "1,20 % du prix", "1,20 % du prix"],
          ["Prélèvement de l'État pour frais d'assiette", "2,37 % du droit ci-dessus", "2,37 % du droit ci-dessus"],
          ["**Total de la part fiscale**", "**6,32 % du prix**", "**5,81 % du prix**"],
        ],
      },
      { type: "p", text: "Ce 5,00 % n'est pas le taux historique. Jusqu'en 2025, le plafond légal était de 4,50 % : la loi de finances pour 2025 a autorisé les départements et métropoles à le relever jusqu'à 5 %, **pour les actes passés et les conventions conclues entre le 1ᵉʳ avril 2025 et le 31 mars 2028**. Le texte a depuis été réécrit par l'article 121 de la loi n° 2026-103 du 19 février 2026 de finances pour 2026 : cette réécriture n'a pas déplacé la date de fin, elle a échelonné la prise d'effet des délibérations votées en cours de route. La Métropole de Lyon a utilisé la faculté, et l'administration précise que le dispositif prévu pour les conseils départementaux lui est **expressément applicable** (BOFiP, BOI-ENR-DMTOI-10-20 § 105, mis à jour le 17 juin 2026). Autrement dit : ce demi-point est daté, il a une date de fin inscrite dans la loi, et il ne s'applique pas à tout le monde." },

      { type: "h2", text: "Combien coûtent vraiment les frais de notaire pour un appartement à Villeurbanne ?" },
      { type: "p", text: "**Entre 12 900 € et 18 200 € pour un appartement de 62 m² — la surface médiane des ventes villeurbannaises de 2025 — selon le quartier.** L'écart d'un bout à l'autre de la commune atteint 5 359 €, et il ne tient qu'au prix du bien : le taux, lui, est identique dans les 7 quartiers. Le tableau ci-dessous part des prix réellement signés, pas des prix affichés." },
      {
        type: "table",
        caption:
          "Taxes + émoluments du notaire pour un appartement de 62 m² au prix médian de chaque quartier (acheteur ordinaire)",
        source:
          "Prix : médianes DVF 2025 des ventes d'appartements à Villeurbanne (data.gouv.fr / Etalab), calcul Markus Immobilier — les mêmes que celles publiées dans nos autres articles. Taxes : taux DGFiP au 1ᵉʳ juin 2026. Émoluments : barème réglementé, tableau 5 n° 54 de l'article A. 444-91 du code de commerce, TVA 20 % comprise. Débours et contribution de sécurité immobilière non compris (voir plus bas). Convention d'arrondi : chaque colonne est arrondie à l'euro, et le total est la somme des deux colonnes affichées — un lecteur qui additionne les deux cases retrouve exactement le total publié.",
        headers: ["Quartier", "Prix pour 62 m²", "Taxes", "Émoluments TTC", "Total"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "243 226 €", "15 368 €", "2 862 €", "18 230 €"],
          ["Gratte-Ciel – Dedieu – Charmettes", "238 452 €", "15 067 €", "2 816 €", "17 883 €"],
          ["Charpennes – Tonkin", "218 488 €", "13 805 €", "2 621 €", "16 426 €"],
          ["Perralière – Grandclément", "209 250 €", "13 221 €", "2 530 €", "15 751 €"],
          ["Buers – Croix-Luizet", "202 802 €", "12 814 €", "2 467 €", "15 281 €"],
          ["Cusset – Bonnevay", "196 602 €", "12 422 €", "2 407 €", "14 829 €"],
          ["Cyprian – Les Brosses", "169 756 €", "10 726 €", "2 145 €", "12 871 €"],
        ],
      },
      { type: "p", text: "Sur le prix médian d'un appartement villeurbannais, [195 000 € toutes tailles confondues en 2025](/blog/prix-immobilier-villeurbanne-2026), le même calcul donne **12 321 € de taxes et 2 391 € d'émoluments TTC, soit 14 712 €**. Ces montants sont à provisionner en plus de l'apport : ils ne sont pas finançables par le prêt dans la plupart des montages, ce qui les rend structurants pour [votre capacité d'emprunt](/blog/capacite-emprunt-immobilier)." },
      { type: "p", text: "📌 **La ligne de ce tableau qu'un acheteur villeurbannais rencontre le plus souvent n'est pas celle de la commune, c'est celle de Gratte-Ciel.** Ce seul quartier a concentré environ **35 % des appartements vendus** dans la ville en 2025, soit 655 ventes sur 1 875. Le budget de frais le plus fréquent à Villeurbanne est donc plutôt celui de la deuxième ligne, **17 883 € pour 62 m²**, que les 14 712 € calculés au prix médian communal : un écart de 3 171 €. Les prix et le volume du secteur sont détaillés sur notre page [agence immobilière à Gratte-Ciel](/agence-immobiliere-gratte-ciel)." },
      { type: "p", text: "À titre de repère par typologie, toujours au prix médian villeurbannais de 2025 : **8 876 € pour un T1** (115 000 €), **12 889 € pour un T2** (170 000 €), **16 992 € pour un T3** (226 250 €), **19 090 € pour un T4** (255 000 €)." },
      { type: "p", text: "Ces montants partent tous de prix villeurbannais. Pour un bien situé à Lyon même, c'est la base de calcul qui change avant les taux : la médiane lyonnaise de 2025 est de 4 470 €/m², et elle va de 3 707 €/m² dans le 5e à 5 473 €/m² dans le 6e. [Les prix médians par arrondissement de Lyon](/estimation-immobiliere-lyon) sont publiés avec le nombre de ventes sur lequel chacun est calculé." },

      { type: "h2", text: "Quelle est la différence de frais entre un primo-accédant et un autre acheteur ?" },
      { type: "p", text: "**Un primo-accédant échappe au demi-point de majoration voté en 2025 : il économise entre 869 € et 1 245 € sur un 62 m² villeurbannais, et 998 € au prix médian de la commune.** L'exception est inscrite dans la loi de finances pour 2025 elle-même : la majoration ne s'applique pas quand le bien « constitue pour l'acquéreur une première propriété » destinée « à l'usage de sa résidence principale », au sens de l'article L. 31-10-3 du code de la construction et de l'habitation." },
      {
        type: "table",
        caption: "Ce que la qualité de primo-accédant fait gagner, par quartier (62 m²)",
        source:
          "Calcul Markus Immobilier sur les médianes DVF 2025 et les deux taux votés par la Métropole de Lyon (5,00 % et 4,50 %), prélèvement de 2,37 % inclus. Le gain porte sur la seule part fiscale ; les émoluments sont identiques dans les deux cas.",
        headers: ["Quartier", "Taxes, acheteur ordinaire", "Taxes, primo-accédant", "Économie"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "15 368 €", "14 123 €", "1 245 €"],
          ["Gratte-Ciel – Dedieu – Charmettes", "15 067 €", "13 846 €", "1 221 €"],
          ["Charpennes – Tonkin", "13 805 €", "12 687 €", "1 118 €"],
          ["Perralière – Grandclément", "13 221 €", "12 150 €", "1 071 €"],
          ["Buers – Croix-Luizet", "12 814 €", "11 776 €", "1 038 €"],
          ["Cusset – Bonnevay", "12 422 €", "11 416 €", "1 006 €"],
          ["Cyprian – Les Brosses", "10 726 €", "9 857 €", "869 €"],
        ],
      },
      { type: "h3", text: "Faut-il un prêt à taux zéro pour payer 4,50 % au lieu de 5,00 % ?" },
      { type: "p", text: "**Non. Il suffit de n'avoir pas été propriétaire de sa résidence principale au cours des deux années qui précèdent l'acquisition, et de destiner le bien acheté à sa résidence principale. Il n'y a ni condition de ressources, ni condition de financement.** L'administration l'écrit noir sur blanc : la non-application de la hausse « n'est pas conditionnée à un niveau de ressources ou à un moyen de financement de l'acquisition » (BOFiP, BOI-ENR-DMTOI-10-20 § 107, mis à jour le 17 juin 2026). Le renvoi à l'article L. 31-10-3 du code de la construction et de l'habitation est un renvoi de **définition** : il n'oblige pas à souscrire un prêt à taux zéro et ne ferme pas l'avantage à ceux qui n'y auraient pas droit." },
      { type: "p", text: "Quatre situations courantes tombent du bon côté de la règle, et aucune n'est intuitive :" },
      { type: "ul", items: [
        "**Vous n'étiez qu'usufruitier ou nu-propriétaire de votre résidence principale** : vous restez primo-accédant. La « première propriété » s'entend de la **pleine** propriété (BOFiP, § 107, remarque 2).",
        "**Vous avez vendu votre résidence principale il y a plus de deux ans** et vous êtes locataire depuis : le délai est écoulé, vous redevenez primo-accédant.",
        "**Vous êtes locataire de votre logement principal mais propriétaire d'une résidence secondaire** : la condition ne porte que sur la résidence principale, l'avantage reste ouvert.",
        "**Vous êtes un résident étranger** : la condition de première propriété s'apprécie sur le seul territoire national, dès lors que le bien acquis est destiné à votre résidence principale.",
      ] },

      { type: "h3", text: "Un couple dont un seul membre est primo-accédant paie-t-il 5,00 % ou 4,50 % ?" },
      { type: "p", text: "**Les deux, chacun sur sa part — sauf en communauté, où il faut que les deux soient primo-accédants.** En indivision, c'est-à-dire pour des concubins, des partenaires de PACS ou des époux mariés sous séparation de biens, la condition s'apprécie acquéreur par acquéreur : celui qui est primo-accédant garde le taux de 4,50 % **à hauteur de sa quote-part**, l'autre paie 5,00 % sur la sienne. Pour des époux mariés sous **communauté réduite aux acquêts ou communauté universelle**, l'exception ne joue que si les deux membres du couple remplissent la condition." },
      { type: "p", text: "Deux cas limites méritent d'être connus avant de signer. Si un époux marié sous un régime communautaire achète **seul et sur ses fonds propres**, la condition n'est exigée que de lui — à condition que la double déclaration de remploi figure dans l'acte (réponse ministérielle Berger n° 5129, JO AN du 16 septembre 2025, p. 8098). À l'inverse, l'époux en indivision avec son conjoint qui divorce **n'est pas** primo-accédant s'il rachète une résidence principale dans les deux ans suivant son départ du domicile commun." },

      { type: "h3", text: "Faut-il habiter le logement pour y avoir droit ?" },
      { type: "p", text: "**Oui, et l'administration chiffre l'occupation : le logement doit être occupé au moins huit mois par an** (article 265 de l'annexe III au CGI), la résidence principale relevant par ailleurs d'une appréciation de fait, sous le contrôle du juge de l'impôt. Un investisseur qui achète pour louer n'a donc pas droit à l'exception — un point à intégrer au [calcul de rentabilité](/blog/rentabilite-locative-lyon)." },
      { type: "p", text: "La condition de première propriété tombe en revanche entièrement lorsque l'acquéreur, ou l'un des occupants du logement à titre principal, est titulaire de la carte « mobilité inclusion » portant la mention « invalidité », perçoit une pension d'invalidité de 2ᵉ ou 3ᵉ catégorie, bénéficie de l'allocation d'éducation de l'enfant handicapé ou de l'allocation aux adultes handicapés, ou a vu sa résidence principale rendue définitivement inhabitable par une catastrophe. C'est le notaire qui vérifie tout cela et le fait déclarer dans l'acte : ne considérez jamais l'avantage comme acquis avant qu'il l'ait confirmé." },

      { type: "h2", text: "Comment sont calculés les émoluments du notaire ?" },
      { type: "p", text: "**Les émoluments sont un tarif national réglementé, dégressif, strictement identique à Villeurbanne, à Lyon et partout en France.** Ils ne se négocient pas au coup par coup et ne dépendent ni du notaire choisi ni de la commune. C'est la raison pour laquelle comparer deux études sur le prix de l'acte n'a pas de sens : ce qui change d'un achat à l'autre, c'est la taxe locale, pas la rémunération de l'officier public." },
      {
        type: "table",
        caption: "Barème des émoluments proportionnels sur une vente d'immeuble",
        source:
          "Tableau 5, n° 54 de l'article A. 444-91 du code de commerce (arrêté du 26 février 2016 fixant les tarifs réglementés des notaires). Taux hors TVA ; la TVA à 20 % s'ajoute.",
        headers: ["Tranche du prix", "Taux HT"],
        rows: [
          ["de 0 à 6 500 €", "3,945 %"],
          ["de 6 500 à 17 000 €", "1,627 %"],
          ["de 17 000 à 60 000 €", "1,085 %"],
          ["au-delà de 60 000 €", "0,814 %"],
        ],
      },
      { type: "p", text: "Le barème étant dégressif, les émoluments pèsent proportionnellement moins lourd à mesure que le prix monte : **1,40 % du prix pour un T1 à 115 000 €, 1,23 % au prix médian villeurbannais, 1,17 % pour un T4 à 255 000 €**. Au-delà d'un seuil fixé par le même arrêté, le notaire peut en outre accorder une remise ; elle reste à sa main, et il doit alors l'appliquer à tous ses clients dans les mêmes conditions." },

      { type: "h2", text: "Pourquoi la règle des « 7 à 8 % » tombe-t-elle dans le haut de la fourchette à Villeurbanne ?" },
      { type: "p", text: "**Parce que les deux postes qu'on sait calculer à l'euro près — taxes et émoluments — pèsent déjà de 7,49 % à 7,72 % du prix aux niveaux villeurbannais, avant même d'ajouter les débours.** La règle de pouce « 7 à 8 % dans l'ancien » reste juste, mais à Villeurbanne en 2026 elle penche nettement vers 8 % plutôt que vers 7 %, du fait du demi-point de majoration voté par la Métropole." },
      { type: "p", text: "Ces deux bornes sont celles des prix médians par typologie : **7,49 % pour un T4 à 255 000 €** (19 090 €) et **7,72 % pour un T1 à 115 000 €** (8 876 €). Le barème des émoluments étant dégressif, c'est le petit logement qui supporte le taux le plus élevé. À surface constante — les 62 m² du tableau par quartier — la fourchette est plus resserrée : **de 7,50 % à Ferrandière – Maisons-Neuves à 7,58 % à Cyprian – Les Brosses**." },
      { type: "p", text: "Restent deux postes que cet article ne chiffre volontairement pas, parce qu'ils dépendent du dossier et non d'un taux public : les **débours**, c'est-à-dire les sommes que le notaire avance pour votre compte (documents d'urbanisme, état hypothécaire, syndic, géomètre le cas échéant), et la **contribution de sécurité immobilière** perçue par l'État lors de la publication de l'acte. Ensemble, ils représentent en général quelques centaines d'euros — de quoi porter la facture réelle près du haut de la fourchette. Votre notaire est le seul à pouvoir les arrêter précisément, et il le fait sur devis avant la signature." },
      { type: "p", text: "Dans le neuf, la logique est différente : la vente est soumise à la TVA immobilière et le droit de mutation tombe à un taux réduit, ce qui ramène les frais d'acquisition autour de **2 à 3 %** du prix. Le barème des émoluments, lui, ne change pas." },

      { type: "h2", text: "Les frais de notaire comprennent-ils les honoraires d'agence ?" },
      { type: "p", text: "**Non : les frais de notaire ne comprennent pas les honoraires d'agence, et les deux ne vont pas dans la même poche.** Les premiers sont dus par l'acquéreur et reviennent pour l'essentiel à la Métropole, à la commune et à l'État ; les seconds rémunèrent l'agence et relèvent d'un barème propre à chaque enseigne, obligatoirement affiché." },
      { type: "p", text: "Dans notre barème, les honoraires de transaction sont [à la charge du vendeur](/honoraires) : le prix affiché sur nos annonces est donc celui que règle l'acheteur — sans honoraires à ajouter, mais avec les frais d'acquisition en plus. Cela a une conséquence directe sur la fiscalité de l'achat : quand les honoraires sont mis à la charge de l'acquéreur, ils s'ajoutent au prix mais **sortent de l'assiette** des droits de mutation ; quand ils sont à la charge du vendeur, l'assiette est le prix entier. Si vous voulez fixer le prix de départ avant de faire ces calculs, notre [estimation à Villeurbanne](/estimation-immobiliere-villeurbanne) donne une fourchette en moins de deux minutes." },
      { type: "p", text: "Pour chiffrer la facture d'un bien précis plutôt qu'une médiane, appliquez les taux ci-dessus au prix affiché : les [biens actuellement à la vente](/annonces) portent chacun le prix que règle l'acheteur, auquel s'ajoutent les frais d'acquisition et rien d'autre." },

      { type: "h2", text: "Méthode et sources" },
      { type: "ul", items: [
        "**Taux de la Métropole de Lyon** : tableau « Droits d'enregistrement et taxe de publicité foncière — taux, abattements de base et réductions de taux applicables au 1ᵉʳ juin 2026 » publié par la DGFiP sur impots.gouv.fr, ligne « 69 Métropole de Lyon » — 5,00 % hors primo-accédant, 4,50 % au titre de l'article 1594 D du CGI, et aucun abattement ni taux réduit voté. Document téléchargé le 29/09/2026 et relu intégralement le 17/10/2026 : c'est toujours la version la plus récente publiée, et la ligne est inchangée.",
        "**Dispositif temporaire de majoration** : article 116 de la loi n° 2025-127 du 14 février 2025 de finances pour 2025, dans sa rédaction issue de l'article 121 de la loi n° 2026-103 du 19 février 2026 de finances pour 2026, commenté au BOFiP BOI-ENR-DMTOI-10-20 § 105 (document mis à jour le 17 juin 2026). Fenêtre d'application : 1ᵉʳ avril 2025 – 31 mars 2028 ; pour les actes passés à compter du 1ᵉʳ avril 2028, le taux en vigueur le 31 janvier 2025 est rétabli. Le même paragraphe précise que ces dispositions sont applicables aux délibérations de la métropole de Lyon.",
        "**Conditions du statut de primo-accédant** : I de l'article L. 31-10-3 du code de la construction et de l'habitation, et BOFiP BOI-ENR-DMTOI-10-20 § 106 à 109 (17 juin 2026) pour l'absence de condition de ressources et de financement, la notion de pleine propriété, les règles applicables aux co-acquéreurs et la condition d'occupation de huit mois par an (article 265 de l'annexe III au CGI). Achat par un seul époux marié sous un régime communautaire : réponse ministérielle Berger n° 5129, JO AN du 16 septembre 2025, p. 8098.",
        "**Prélèvement pour frais d'assiette et de recouvrement** : article 1647, V du CGI — 2,37 % du montant du droit départemental.",
        "**Émoluments** : tableau 5, n° 54 de l'article A. 444-91 du code de commerce (arrêté du 26 février 2016).",
        "**Prix** : médianes des ventes d'appartements enregistrées à Villeurbanne (commune 69266) en 2025 dans la base DVF publiée par Etalab sur data.gouv.fr, rattachées aux contours de quartiers officiels de la Métropole de Lyon — une seule ligne bâtie par mutation, surfaces d'au moins 10 m², médiane et jamais moyenne. Surface de référence : 62 m², médiane communale.",
        "**Non chiffrés ici** : débours et contribution de sécurité immobilière, qui dépendent du dossier. Tous les montants sont arrondis à l'euro et ne valent pas devis.",
      ] },
    ],
    faq: [
      {
        q: "Quel est le taux des droits de mutation à Villeurbanne en 2026 ?",
        a: "5,00 % du prix pour un acheteur ordinaire et 4,50 % pour un primo-accédant. Villeurbanne relève de la Métropole de Lyon, qui vote son propre taux — distinct de celui du département du Rhône. En ajoutant la taxe communale de 1,20 % et le prélèvement de l'État de 2,37 % du droit départemental, la part fiscale totale est de 6,32 % du prix, ou 5,81 % pour un primo-accédant.",
      },
      {
        q: "Combien faut-il prévoir de frais de notaire pour un appartement à Villeurbanne ?",
        a: "Sur le prix médian d'un appartement villeurbannais signé en 2025, 195 000 €, comptez 12 321 € de taxes et 2 391 € d'émoluments TTC, soit 14 712 € — auxquels s'ajoutent les débours et la contribution de sécurité immobilière, quelques centaines d'euros. Pour un 62 m² au prix médian de son quartier, le total taxes + émoluments va de 12 871 € à Cyprian – Les Brosses à 18 230 € à Ferrandière – Maisons-Neuves.",
      },
      {
        q: "Un primo-accédant paie-t-il moins de frais de notaire à Villeurbanne ?",
        a: "Oui. La majoration d'un demi-point votée par la Métropole de Lyon ne s'applique pas lorsque le bien constitue une première propriété destinée à la résidence principale de l'acquéreur, au sens de l'article L. 31-10-3 du code de la construction et de l'habitation. L'économie est de 869 € à 1 245 € sur un 62 m² villeurbannais, et de 998 € au prix médian de la commune. C'est le notaire qui vérifie les conditions et les fait déclarer dans l'acte.",
      },
      {
        q: "Les frais de notaire sont-ils les mêmes à Lyon et à Villeurbanne ?",
        a: "Oui, car les deux communes relèvent de la même collectivité : la Métropole de Lyon, qui a voté 5,00 %. Une commune du département du Rhône située hors métropole relève, elle, d'un taux voté séparément — la DGFiP les liste comme deux collectivités distinctes. Dans le tableau applicable au 1ᵉʳ juin 2026, les deux affichent le même taux de 5,00 %, mais rien ne garantit qu'elles resteront alignées : ce sont deux votes indépendants. Les émoluments du notaire, eux, sont un tarif national et ne varient nulle part.",
      },
      {
        q: "Jusqu'à quand le taux de 5,00 % s'applique-t-il ?",
        a: "La loi de finances pour 2025 a ouvert la faculté de relever le taux au-delà de 4,50 % et dans la limite de 5 % pour les actes passés et les conventions conclues du 1ᵉʳ avril 2025 au 31 mars 2028. Pour les actes passés à compter du 1ᵉʳ avril 2028, ce n'est pas un plafond théorique qui s'applique mais le taux qui était en vigueur le 31 janvier 2025, soit 4,50 % pour la Métropole de Lyon, sauf nouvelle disposition législative. La date qui compte est celle de l'acte authentique et non celle du compromis ; pour une promesse synallagmatique assortie d'une condition suspensive, c'est la date de réalisation de la condition qui est retenue.",
      },
      {
        q: "Faut-il un prêt à taux zéro pour payer 4,50 % au lieu de 5,00 % à Villeurbanne ?",
        a: "Non. L'exception de primo-accédant renvoie à la définition de l'article L. 31-10-3 du code de la construction et de l'habitation, mais l'administration précise que la non-application de la hausse n'est conditionnée ni à un niveau de ressources ni à un moyen de financement de l'acquisition. Il suffit de ne pas avoir été propriétaire de sa résidence principale au cours des deux années précédant l'acquisition et de destiner le bien acheté à sa résidence principale, occupée au moins huit mois par an.",
      },
      {
        q: "Un couple dont un seul membre est primo-accédant paie-t-il 5,00 % ou 4,50 % ?",
        a: "Cela dépend du régime. En indivision — concubins, partenaires de PACS, époux mariés sous séparation de biens — la condition s'apprécie acquéreur par acquéreur : celui qui est primo-accédant garde le taux de 4,50 % à hauteur de sa quote-part, l'autre paie 5,00 % sur la sienne. Pour des époux mariés sous communauté réduite aux acquêts ou communauté universelle, les deux doivent être primo-accédants pour échapper à la majoration. Si un époux marié sous un régime communautaire achète seul sur ses fonds propres, avec la double déclaration de remploi dans l'acte, la condition n'est exigée que de lui.",
      },
      {
        q: "Peut-on être primo-accédant en étant déjà propriétaire d'une résidence secondaire ?",
        a: "Oui. La condition ne porte que sur la résidence principale : un acquéreur locataire de son logement principal mais propriétaire d'une résidence secondaire est considéré comme primo-accédant. Il en va de même de celui qui n'était qu'usufruitier ou nu-propriétaire de sa résidence principale, car la première propriété s'entend de la pleine propriété.",
      },
      {
        q: "Les honoraires d'agence sont-ils inclus dans les frais de notaire ?",
        a: "Non, ce sont deux choses distinctes. Les frais de notaire sont majoritairement composés de taxes revenant à la Métropole, à la commune et à l'État ; les honoraires d'agence rémunèrent l'agence selon un barème affiché propre à chaque enseigne. Chez Markus Immobilier, les honoraires de transaction sont à la charge du vendeur : le prix affiché est celui que règle l'acheteur, frais d'acquisition en plus.",
      },
    ],
  },
  {
    slug: "dpe-2026-ce-qui-change",
    title: "DPE à Villeurbanne : 4,9 % de passoires, et ce qui change en 2026 et 2027",
    metaDescription:
      "Sur 49 717 appartements diagnostiqués à Villeurbanne, 4,9 % sont classés F ou G, contre 7,1 % en France. Détail par période de construction, règles 2026 et coefficient 1,7 au 1er janvier 2027.",
    h1: "DPE à Villeurbanne : combien de passoires énergétiques, et ce qui change en 2026 et 2027",
    excerpt:
      "Nous avons compté les étiquettes DPE des 49 717 appartements diagnostiqués à Villeurbanne : 4,9 % sont classés F ou G, contre 7,1 % en France. Le risque dépend d'abord de l'année de construction.",
    date: "2026-05-05",
    updated: "2026-10-27",
    internalHref: "/vendre",
    internalLabel: "Faire le point sur la valeur de mon bien",
    blocks: [
      { type: "p", text: "**Sur les 49 717 appartements villeurbannais qui disposent d'un diagnostic de performance énergétique, 2 454 sont classés F ou G, soit 4,9 %.** C'est moins que la moyenne nationale (7,1 %) et moins qu'à Lyon (6,7 %). Nous avons compté ces étiquettes une par une dans la base publique de l'ADEME, parce que personne ne publie ce chiffre à l'échelle de Villeurbanne — et parce qu'il change ce qu'un propriétaire doit anticiper avant de vendre ou de louer." },

      { type: "h2", text: "Combien d'appartements sont des passoires énergétiques à Villeurbanne ?" },
      { type: "p", text: "**2 454 appartements sur 49 717, soit 4,9 % du parc diagnostiqué.** Villeurbanne compte donc proportionnellement moins de passoires énergétiques que la France (7,1 %) et que Lyon (6,7 %). L'étiquette la plus fréquente dans la commune est le C : il concerne un appartement diagnostiqué sur deux (51,5 %), contre 41,8 % au niveau national." },
      {
        type: "table",
        caption: "Villeurbanne — étiquettes DPE des appartements diagnostiqués",
        headers: ["Étiquette", "Appartements", "Part à Villeurbanne", "Part en France"],
        rows: [
          ["A", "176", "0,35 %", "0,85 %"],
          ["B", "1 777", "3,57 %", "4,88 %"],
          ["C", "25 614", "51,52 %", "41,77 %"],
          ["D", "14 297", "28,76 %", "30,75 %"],
          ["E", "5 399", "10,86 %", "14,70 %"],
          ["F", "1 643", "3,30 %", "4,71 %"],
          ["G", "811", "1,63 %", "2,34 %"],
          ["**F + G**", "**2 454**", "**4,94 %**", "**7,05 %**"],
        ],
        source:
          "Source : base « DPE Logements existants (depuis juillet 2021) », ADEME, Licence Ouverte 2.0 — extraction du 11 octobre 2026. Comptage Markus Immobilier sur les appartements de la commune de Villeurbanne (code INSEE 69266) ; référence nationale calculée sur les 10 646 482 appartements diagnostiqués en France.",
      },
      { type: "p", text: "Une explication tentante doit être écartée tout de suite : ce n'est pas le chauffage urbain. On pourrait le croire décisif à Villeurbanne, mais **17,9 % des appartements diagnostiqués y sont raccordés à un réseau de chaleur, contre 17,2 % en France** — un écart trop faible pour expliquer quoi que ce soit. La vraie raison est ailleurs, et elle est mesurable : l'âge du bâti." },

      { type: "h2", text: "Mon immeuble date des années 1960 : quel risque d'avoir une étiquette F ou G ?" },
      { type: "p", text: "**Pour un appartement villeurbannais construit entre 1948 et 1974, le risque mesuré est de 7,60 %. Il monte à 12,37 % avant 1948 et tombe sous 1 % pour tout ce qui a été construit à partir de 1978.** La rupture se situe en 1975, année de la première réglementation thermique : avant cette date, 9,49 % des appartements diagnostiqués sont classés F ou G (2 361 sur 24 881) ; à partir de 1975, 0,38 % (93 sur 24 649). Soit **25 fois moins souvent**." },
      {
        type: "table",
        caption: "Villeurbanne — part des appartements classés F ou G, par période de construction",
        headers: ["Période de construction", "Appartements diagnostiqués", "Classés F ou G", "Part F + G"],
        rows: [
          ["avant 1948", "9 856", "1 219", "**12,37 %**"],
          ["1948 – 1974", "15 025", "1 142", "**7,60 %**"],
          ["1975 – 1977", "1 303", "39", "2,99 %"],
          ["1978 – 1982", "2 221", "16", "0,72 %"],
          ["1983 – 1988", "1 941", "8", "0,41 %"],
          ["1989 – 2000", "8 134", "22", "0,27 %"],
          ["2001 – 2005", "2 034", "1", "0,05 %"],
          ["2006 – 2012", "5 010", "5", "0,10 %"],
          ["2013 – 2021", "4 006", "2", "0,05 %"],
        ],
        source:
          "Source : base DPE Logements existants, ADEME — extraction du 11 octobre 2026. Comptage Markus Immobilier. Les 187 appartements déclarés « après 2021 » ne figurent pas dans ce tableau ; 49 530 des 49 717 appartements ont une période de construction renseignée.",
      },
      { type: "p", text: "Pratiquement, cela veut dire qu'une étiquette F ou G n'est pas un risque diffus : elle se concentre sur la moitié la plus ancienne du parc villeurbannais. La moitié d'avant 1975 représente à elle seule **2 361 des 2 454 passoires de la commune, soit 96 % d'entre elles**. Si votre appartement a été construit après 1978, une mauvaise étiquette est statistiquement l'exception et mérite d'être vérifiée plutôt que subie." },

      { type: "h2", text: "Qu'est-ce qui change au 1er janvier 2026 pour un logement chauffé à l'électricité ?" },
      { type: "p", text: "**Depuis le 1er janvier 2026, le facteur de conversion de l'électricité en énergie primaire passe de 2,3 à 1,9.** Un logement chauffé à l'électricité obtient donc une meilleure étiquette qu'avec l'ancien calcul, sans aucun travaux. Les DPE réalisés en 2025 et avant restent valables, et ils peuvent être mis à jour gratuitement, sans nouvelle visite du diagnostiqueur, sur le site de l'ADEME." },
      { type: "p", text: "**À Villeurbanne, cela concerne un nombre précis de logements : 1 287 appartements classés F ou G y sont chauffés à l'électricité, et 1 077 d'entre eux ont un DPE établi avant le 1er janvier 2026.** Ce sont ces 1 077 là qui ont quelque chose à gagner à demander la mise à jour gratuite. L'électricité est d'ailleurs le premier mode de chauffage des passoires villeurbannaises : 52,4 % des appartements classés F ou G, contre 42,3 % au gaz naturel et 3,1 % raccordés à un réseau de chaleur." },

      { type: "h2", text: "Qu'est-ce qui change au 1er janvier 2027 pour le DPE ?" },
      { type: "p", text: "**Au 1er janvier 2027, le facteur de conversion de l'électricité en énergie primaire est abaissé une seconde fois, de 1,9 à 1,7.** Le ministère chargé du logement en attend la sortie du statut de passoire énergétique pour **environ 300 000 logements**, sur les **3,2 millions** que comptait le parc de résidences principales au 1er janvier 2025 — sans travaux, par le seul effet du calcul. La valeur est fixée par l'arrêté du 19 août 2026, publié au Journal officiel du 26 août 2026, qui abroge au 1er janvier 2027 celui du 13 août 2025 ayant fixé 1,9." },
      { type: "p", text: "**Pourquoi l'électricité seulement : le DPE porte deux étiquettes — énergie et gaz à effet de serre — et la classe finale retenue est la pire des deux.** L'étiquette énergie se calcule en énergie primaire : on part des besoins en énergie finale du logement, puis on applique ce facteur à la part d'électricité. Abaisser le facteur ne change donc rien à un logement chauffé au gaz ou au fioul, et rien non plus à l'étiquette gaz à effet de serre. Le ministère pose deux limites qu'il faut lire ensemble : l'amélioration « n'est pas systématique », et « aucun logement ne verra son étiquette dégradée après le changement ». Le gain atteint une classe, voire deux dans de rares cas qui concernent les petits logements." },
      { type: "p", text: "**À Villeurbanne, la population concernée est connue, et c'est la majorité des passoires : 1 287 appartements classés F ou G y sont chauffés à l'électricité, soit 52,4 % des passoires de la commune.** Tous ont un DPE antérieur au 1er janvier 2027, puisque notre extraction date du 11 octobre 2026. Et la réserve du ministère sur les deux classes gagnées « dans de rares cas (petits logements) » vise un parc que Villeurbanne possède plus que la moyenne : 18 134 appartements diagnostiqués font 40 m² ou moins, soit 36,5 % de ceux dont la surface est renseignée, et 6,26 % d'entre eux sont classés F ou G." },
      { type: "p", text: "**Un DPE déjà établi n'a pas à être refait.** À partir du 1er janvier 2027, le propriétaire d'un DPE existant télécharge gratuitement une attestation officielle de nouvelle étiquette sur l'[Observatoire DPE-Audit de l'ADEME](https://observatoire-dpe-audit.ademe.fr), en saisissant le numéro du DPE qui figure en haut à droite du rapport :" },
      { type: "ul", items: [
        "L'attestation **remplace l'étiquette** du DPE et **conserve la durée de validité** du diagnostic d'origine.",
        "Elle **s'utilise dans une vente comme dans une mise en location**, et elle prend en compte les seuils spécifiques des logements de moins de 40 m².",
        "Les attestations **déjà délivrées** au titre du passage à 1,9 **restent valables** jusqu'à leur date de fin de validité, et les DPE réalisés entre le 1er juillet 2021 et le 1er janvier 2027 restent valides même sans correction.",
        "Pour un **audit énergétique** réalisé avant cette date, une attestation équivalente se télécharge sur le même site et s'utilise notamment dans un dossier MaPrimeRénov' déposé à compter du 1er janvier 2027.",
      ] },
      { type: "p", text: "**Pour un bailleur, ce gain a une durée de vie précise, et c'est le calendrier de location qui la fixe : un logement qui passe de G à F au 1er janvier 2027 redevient louable, mais pour un bail signé, renouvelé ou tacitement reconduit en 2027 seulement.** À partir de 2028, seules les classes A à E peuvent être louées et la classe F est exclue à son tour. Le nouveau coefficient n'ouvre donc pas une sortie durable de l'interdiction pour un G devenu F : il ouvre une année. Dans les rares cas où le gain atteint deux classes — les petits logements —, un G devenu E sort en revanche de l'interdiction jusqu'en 2034." },
      { type: "p", text: "**Un second texte entre en vigueur le même jour, et il est de nature différente** : un arrêté du 11 juin 2026 adapte le DPE à la réglementation européenne — prise en compte de la place des énergies renouvelables et création d'une nouvelle classe énergie pour certains bâtiments. Service-Public annonce que sa fiche sera modifiée à cette date. Conséquence pratique : un DPE réalisé en décembre 2026 et le même logement rediagnostiqué en janvier 2027 ne sont pas directement comparables." },

      { type: "h2", text: "À partir de quand ne peut-on plus louer un logement selon son DPE ?" },
      { type: "p", text: "**Un logement classé G ne peut plus être mis en location depuis le 1er janvier 2025, et l'interdiction vaut aussi pour le renouvellement du bail et sa reconduction tacite.** La classe F suit à partir de 2028 et la classe E à partir de 2034. Une précision que la plupart des pages omettent : pour un bail signé, renouvelé ou tacitement reconduit entre 2023 et 2024 et pas encore renouvelé depuis, le critère de décence n'est pas une classe mais une consommation — moins de 450 kWh d'énergie finale par m² de surface habitable et par an. Le détail des quatre périodes, et les trois cas où le juge ne peut pas imposer les travaux, sont dans nos [obligations du bailleur](/gestion-locative). Les logements F et G ne peuvent par ailleurs pas voir leur loyer révisé : l'interdiction vaut en métropole pour tout bail signé, renouvelé ou tacitement reconduit depuis le 24 août 2022." },
      { type: "ul", items: [
        "**Classe G** : interdite à la location depuis le 1er janvier 2025 — **811 appartements** à Villeurbanne.",
        "**Classe F** : interdite à partir de 2028 — **1 643 appartements** de plus.",
        "**Classe E** : interdite à partir de 2034 — **5 399 appartements** de plus.",
      ] },
      { type: "p", text: "Mis bout à bout, le calendrier concerne donc **7 853 appartements diagnostiqués à Villeurbanne, soit 15,8 % du parc, à l'horizon 2034**. L'échéance la plus lourde n'est pas 2025 ni 2028 : c'est 2034, qui à elle seule vise plus du double des classes F et G réunies." },

      { type: "h2", text: "Faut-il un audit énergétique pour vendre un appartement classé F ou G ?" },
      { type: "p", text: "**Non, pas s'il s'agit d'un lot de copropriété.** L'audit énergétique obligatoire en cas de vente ne concerne que les maisons individuelles et les immeubles composés de plusieurs logements dont le vendeur est l'unique propriétaire, classés E, F ou G. Un appartement vendu seul au sein d'une copropriété n'y est pas soumis, quelle que soit son étiquette." },
      { type: "p", text: "La distinction compte particulièrement ici : sur les 51 951 diagnostics enregistrés à Villeurbanne, **49 717 portent sur des appartements, contre 1 159 sur des maisons et 1 075 sur des immeubles entiers**. L'immense majorité des ventes villeurbannaises échappe donc à l'audit énergétique — mais pas au DPE, qui reste obligatoire dans tous les cas et s'ajoute aux [diagnostics déjà exigés avant toute vente](/blog/diagnostics-obligatoires-vente)." },
      { type: "p", text: "Dans tous les cas, une mauvaise étiquette entraîne une décote : les acheteurs anticipent les travaux, et le prix se négocie en conséquence." },
      { type: "h2", text: "Depuis quelle date l'audit énergétique est-il obligatoire, et pour quelles étiquettes ?" },
      { type: "p", text: "**En France métropolitaine, l'audit énergétique est exigé depuis le 1er avril 2023 pour les bâtiments classés F ou G, et depuis le 1er janvier 2025 seulement pour ceux classés E.** Les bâtiments classés D suivront au 1er janvier 2034. La date qui déclenche l'obligation est celle de la signature de la promesse de vente ou, à défaut, de l'acte de vente." },
      { type: "p", text: "Ce détail de calendrier a une conséquence concrète pour un vendeur : **une maison classée E vendue en 2023 ou en 2024 n'avait pas à fournir d'audit énergétique**, alors que la même vente l'exige aujourd'hui. La confusion est fréquente, parce que l'obligation est souvent résumée comme applicable « depuis le 1er avril 2023 » sans distinguer les étiquettes : c'est la date du seul palier F-G. Le calendrier par étiquette est fixé par le décret n° 2022-780 du 4 mai 2022 (article 3), pris pour l'application de l'article L126-28-1 du code de la construction et de l'habitation ; le palier F-G, d'abord prévu au 1er janvier 2022 puis au 1er septembre 2022, a été repoussé au 1er avril 2023 par le décret du 9 août 2022." },
      { type: "p", text: "Outre-mer, le calendrier est différent : l'audit n'y vise pour l'instant que les classes F et G, et il sera étendu à la classe E au 1er janvier 2028." },

      { type: "h2", text: "Mon DPE est-il encore valable ?" },
      { type: "p", text: "**Un DPE réalisé depuis le 1er juillet 2021 est valable 10 ans.** En revanche, les DPE réalisés entre le 1er janvier 2018 et le 30 juin 2021 ne sont plus valables depuis le 1er janvier 2025 : ils doivent être refaits en cas de mise en location. Depuis le 1er juillet 2024, les seuils des étiquettes ont par ailleurs été adaptés pour les logements dont la surface de référence est inférieure ou égale à 40 m², et les propriétaires concernés peuvent télécharger sur le site de l'ADEME une attestation remplaçant l'étiquette initiale." },
      { type: "p", text: "**Ce dernier point touche beaucoup de monde à Villeurbanne, qui est une ville de petites surfaces : 18 134 appartements diagnostiqués font 40 m² ou moins, soit 36,5 % de ceux dont la surface est renseignée.** Et ce sont justement les plus exposés : **6,26 % d'entre eux sont classés F ou G, contre 4,16 % au-dessus de 40 m²**. Un studio ou un T1 a donc environ 50 % de risques en plus qu'un grand logement d'être une passoire — ce qui, dans une commune qui borde le campus de la Doua, concerne directement le parc locatif étudiant." },

      { type: "h2", text: "Le DPE collectif de ma copropriété est-il obligatoire en 2026 ?" },
      { type: "p", text: "**Oui, si le permis de construire de l'immeuble a été déposé avant le 1er janvier 2013 — et, en métropole, quelle que soit la taille de la copropriété, puisque les trois échéances du calendrier sont désormais passées.** L'obligation vise les bâtiments d'habitation collective, qu'ils soient en copropriété ou détenus par un propriétaire unique. Un immeuble dont le permis a été déposé le 1er janvier 2013 ou après n'y est pas soumis." },
      { type: "p", text: "Le calendrier s'est appliqué par paliers, selon le nombre de lots : **le 1er janvier 2024 pour les immeubles en monopropriété et les copropriétés de plus de 200 lots, le 1er janvier 2025 pour celles de 50 à 200 lots, et le 1er janvier 2026 pour les plus petites.** ⚠️ À 50 lots exactement, les deux derniers paliers se recouvrent dans les sources officielles elles-mêmes : les fiches publiques écrivent « de 50 à 200 lots » pour l'échéance de 2025 et « d'au plus 50 lots » pour celle de 2026. La lecture prudente, en 2025, était donc de se rattacher au palier le plus précoce ; aujourd'hui la question n'a plus d'enjeu pratique, les deux dates étant échues." },
      { type: "p", text: "Deux précisions qui comptent ici, et que les fiches officielles ne tranchent pas. D'abord, **elles ne disent pas si ce décompte retient tous les lots ou seulement les lots à usage de logement, de bureau ou de commerce**, comme le fait le plan pluriannuel de travaux. L'écart n'est pas théorique à Villeurbanne : **1 744 copropriétés sur 2 065, soit 84,5 %, ont un compteur légal inférieur à leur nombre total de lots**, donc la réponse déplace le palier applicable pour beaucoup d'immeubles — c'est au syndic de dire sur quel décompte il s'est appuyé (le détail du registre national figure dans notre page sur [les charges de copropriété et le dossier à fournir](/blog/charges-copropriete)). Ensuite, **ce DPE collectif porte sur le bâtiment entier et ne remplace pas le DPE individuel** exigé pour vendre ou louer un lot." },
      { type: "p", text: "Il est **valable dix ans**, et n'a pas à être renouvelé si un diagnostic réalisé après le 1er juillet 2021 a classé le bâtiment en A, B ou C. Outre-mer, l'obligation n'entrera en vigueur que le 1er janvier 2028." },

      { type: "h2", text: "Comment ces chiffres ont-ils été calculés ?" },
      { type: "p", text: "Ils proviennent de la base « DPE Logements existants (depuis juillet 2021) », publiée en open data par l'ADEME sous Licence Ouverte 2.0. Nous avons retenu les diagnostics rattachés à la commune de Villeurbanne (code INSEE 69266) portant sur un appartement, puis compté les étiquettes une par une. Extraction du 11 octobre 2026 : **49 717 diagnostics, établis entre le 1er juillet 2021 et le 5 octobre 2026**." },
      { type: "p", text: "Trois limites, à connaître pour lire ces chiffres correctement :" },
      { type: "ul", items: [
        "**Ce n'est pas un recensement du parc, c'est le stock des DPE réalisés.** Un logement jamais diagnostiqué depuis juillet 2021 n'y figure pas. Ces chiffres décrivent donc les logements qui sont passés sur le marché — vendus, mis en location ou diagnostiqués volontairement — ce qui est précisément la population utile à un vendeur ou à un bailleur.",
        "**Un même logement peut y figurer plusieurs fois**, s'il a été diagnostiqué deux fois depuis 2021. La base ne permet pas de dédoublonner de façon fiable, et nous ne l'avons pas fait.",
        "**Les parts sont arrondies au centième**, donc une colonne de pourcentages ne fait pas exactement 100 %. Les effectifs, eux, sont exacts et se somment.",
      ] },
      { type: "p", text: "Les comparaisons France et Lyon sont calculées sur la même base et avec le même filtre (appartements), pour que l'écart mesure une différence de parc et non une différence de méthode : **10 646 482 appartements diagnostiqués en France** et **209 444 dans les neuf arrondissements de Lyon**." },
      { type: "p", text: "Les règles citées, elles, proviennent de sources officielles :" },
      { type: "ul", items: [
        "[Diagnostic de performance énergétique (DPE)](https://www.service-public.gouv.fr/particuliers/vosdroits/F16096), Service-Public — fiche vérifiée le 1er janvier 2026 : facteur de conversion, durée de validité, seuils des logements de 40 m² ou moins. Son encadré « Évolutions du DPE », lu le 27 octobre 2026, annonce les deux textes applicables au 1er janvier 2027 (arrêtés du 11 juin et du 19 août 2026) — la date de vérification de la fiche, elle, n'a pas bougé.",
        "[FAQ DPE — modification du facteur de conversion en énergie primaire de l'électricité](https://rt-re-batiment.developpement-durable.gouv.fr/faq-dpe-modification-du-facteur-de-conversion-en-a1021.html), ministère chargé du logement — lue le 27 octobre 2026 : historique du coefficient (2,58, puis 2,3 en 2021, 1,9 en 2026, 1,7 au 1er janvier 2027), effet attendu de 300 000 logements sur 3,2 millions de passoires au 1er janvier 2025, règle de la pire des deux étiquettes, attestation gratuite de nouvelle étiquette sur l'Observatoire DPE-Audit de l'ADEME et sort des attestations délivrées au titre du coefficient 1,9.",
        "[Quels sont les diagnostics immobiliers qu'un bailleur doit fournir au locataire ?](https://www.service-public.gouv.fr/particuliers/vosdroits/F33463), Service-Public — fiche vérifiée le 20 février 2026 : calendrier d'interdiction de location.",
        "[Audit énergétique en cas de vente d'un bien immobilier dit « passoire thermique »](https://www.service-public.gouv.fr/particuliers/vosdroits/F37110), Service-Public — fiche vérifiée le 14 septembre 2026 : périmètre de l'audit.",
        "[Diagnostic de performance énergétique](https://www.ecologie.gouv.fr/politiques-publiques/diagnostic-performance-energetique-dpe), ministère chargé de la Transition écologique : calendrier du DPE collectif en copropriété.",
        "[Diagnostic de performance énergétique collectif (DPE collectif)](https://www.justice.fr/fiche/diagnostic-performance-energetique-collectif-dpe-collectif), ministère de la Justice — fiche mise à jour le 1er janvier 2026 : bâtiments assujettis, calendrier par nombre de lots, durée de validité et exception des classes A, B ou C.",
        "[Rénovation énergétique : audit énergétique, analyse juridique n° 2022-07](https://www.anil.org/aj-audit-energetique/), ANIL — à jour au 12 mars 2025 : calendrier par étiquette du décret n° 2022-780 du 4 mai 2022 (1er avril 2023 pour F et G, 1er janvier 2025 pour E, 1er janvier 2034 pour D) et report du palier F-G par le décret du 9 août 2022.",
        "[Diagnostic de performance énergétique, analyse juridique n° 2021-09](https://www.anil.org/aj-dpe/), ANIL — à jour au 29 août 2025 : condition du permis de construire déposé avant le 1er janvier 2013, renvoi au calendrier de l'article 158 VI de la loi du 22 août 2021 et à l'article L126-31 du code de la construction et de l'habitation.",
      ] },
      { type: "p", text: "Si vous vous demandez ce que votre étiquette change sur le prix, nos [prix au m² réels par quartier](/blog/prix-immobilier-villeurbanne-2026) donnent le point de départ, et notre page [vendre son bien à Villeurbanne](/vendre) le net vendeur une fois les honoraires déduits." },
      { type: "p", text: "Côté achat, la question se pose dans l'autre sens : l'étiquette que vous reprenez décide du calendrier de travaux que vous héritez, et des échéances de location rappelées plus haut. C'est pourquoi chaque appartement de [notre catalogue de biens à vendre](/annonces) porte son étiquette DPE à côté de sa surface et de son nombre de pièces, avant même la visite." },
    ],
    faq: [
      {
        q: "Combien y a-t-il de passoires énergétiques à Villeurbanne ?",
        a: "2 454 appartements villeurbannais sont classés F ou G, sur 49 717 appartements disposant d'un DPE, soit 4,94 %. C'est moins que la moyenne française (7,05 %) et que Lyon (6,72 %), sur la même base et le même filtre. Comptage Markus Immobilier dans la base DPE Logements existants de l'ADEME, extraction du 11 octobre 2026.",
      },
      {
        q: "Quelle est l'étiquette DPE la plus fréquente à Villeurbanne ?",
        a: "C'est l'étiquette C, avec 25 614 appartements sur 49 717, soit 51,52 % du parc diagnostiqué — contre 41,77 % au niveau national. Viennent ensuite le D (28,76 %) et le E (10,86 %). Les étiquettes A et B restent rares : 1 953 appartements à elles deux, soit 3,92 %.",
      },
      {
        q: "Quel est le risque d'avoir un DPE F ou G selon l'année de construction de l'immeuble ?",
        a: "À Villeurbanne, 12,37 % des appartements construits avant 1948 sont classés F ou G, et 7,60 % de ceux construits entre 1948 et 1974. À partir de 1978, la part tombe sous 1 %. La rupture se situe en 1975, année de la première réglementation thermique : 9,49 % de passoires avant cette date, 0,38 % après, soit 25 fois moins souvent.",
      },
      {
        q: "Mon appartement est chauffé à l'électricité et classé F : que change le 1er janvier 2026 ?",
        a: "Depuis le 1er janvier 2026, le facteur de conversion de l'électricité en énergie primaire passe de 2,3 à 1,9, ce qui améliore l'étiquette d'un logement électrique sans aucun travaux. Un DPE réalisé en 2025 ou avant reste valable et peut être mis à jour gratuitement, sans nouvelle visite, sur le site de l'ADEME. À Villeurbanne, 1 287 appartements classés F ou G sont chauffés à l'électricité, dont 1 077 avec un DPE établi avant cette date.",
      },
      {
        q: "Qu'est-ce qui change pour le DPE au 1er janvier 2027 ?",
        a: "Deux textes entrent en vigueur ce jour-là. L'arrêté du 19 août 2026 abaisse le facteur de conversion de l'électricité en énergie primaire de 1,9 à 1,7 : le ministère chargé du logement en attend la sortie du statut de passoire pour environ 300 000 logements, sur les 3,2 millions que comptait le parc de résidences principales au 1er janvier 2025, sans aucun travaux. L'arrêté du 11 juin 2026 adapte par ailleurs le DPE à la réglementation européenne et crée une nouvelle classe énergie pour certains bâtiments. Un DPE déjà réalisé n'a pas à être refait : à partir du 1er janvier 2027, une attestation officielle de nouvelle étiquette se télécharge gratuitement sur l'Observatoire DPE-Audit de l'ADEME avec le numéro du DPE, elle remplace l'étiquette et conserve la durée de validité du diagnostic d'origine.",
      },
      {
        q: "Mon logement classé G va-t-il redevenir louable avec le coefficient de 1,7 ?",
        a: "Peut-être, et pour une année seulement. Si le passage du facteur de conversion de 1,9 à 1,7 au 1er janvier 2027 fait remonter l'étiquette de G à F, le logement redevient louable — mais pour un bail signé, renouvelé ou tacitement reconduit en 2027, puisqu'à partir de 2028 seules les classes A à E peuvent être louées. Un G devenu E, en revanche, est hors interdiction jusqu'en 2034. Deux réserves du ministère valent ici : l'amélioration n'est pas systématique, et comme la classe finale du DPE est la pire des deux étiquettes, un gain sur l'étiquette énergie peut être annulé par une étiquette gaz à effet de serre inchangée. À Villeurbanne, 1 287 appartements classés F ou G sont chauffés à l'électricité, soit 52,4 % des passoires de la commune.",
      },
      {
        q: "Faut-il un audit énergétique pour vendre un appartement classé F ou G ?",
        a: "Non, pas pour un lot de copropriété. L'audit énergétique obligatoire en cas de vente ne concerne que les maisons individuelles et les immeubles de plusieurs logements dont le vendeur est l'unique propriétaire, classés E, F ou G. L'audit est exigé depuis le 1er avril 2023 pour les classes F et G, et depuis le 1er janvier 2025 seulement pour la classe E, la date retenue étant celle de la signature de la promesse ou, à défaut, de l'acte. À Villeurbanne, 49 717 des 51 951 diagnostics enregistrés portent sur des appartements : l'immense majorité des ventes n'est donc pas concernée. Le DPE, lui, reste obligatoire dans tous les cas.",
      },
      {
        q: "Depuis quelle date l'audit énergétique est-il obligatoire pour une maison classée E ?",
        a: "Depuis le 1er janvier 2025 en France métropolitaine. Les classes F et G y sont soumises depuis le 1er avril 2023, et les bâtiments classés D le seront au 1er janvier 2034. La date qui compte est celle de la signature de la promesse de vente ou, à défaut, de l'acte : une maison classée E vendue en 2023 ou 2024 n'avait pas à fournir d'audit. Ce calendrier par étiquette est fixé par le décret n° 2022-780 du 4 mai 2022, le palier F-G ayant été repoussé au 1er avril 2023 par le décret du 9 août 2022.",
      },
      {
        q: "À partir de quand un logement classé E ou F ne pourra-t-il plus être loué ?",
        a: "La classe F est interdite à la location à partir de 2028 et la classe E à partir de 2034 ; la classe G l'est déjà depuis le 1er janvier 2025, renouvellement et reconduction tacite du bail inclus. À Villeurbanne, cela représente 811 appartements classés G, 1 643 classés F et 5 399 classés E, soit 7 853 logements diagnostiqués et 15,8 % du parc à l'horizon 2034.",
      },
      {
        q: "Les petites surfaces sont-elles plus souvent des passoires énergétiques ?",
        a: "Oui, à Villeurbanne. 6,26 % des appartements de 40 m² ou moins sont classés F ou G, contre 4,16 % au-dessus de 40 m². Ces petits logements représentent 18 134 des appartements diagnostiqués, soit 36,5 % de ceux dont la surface est renseignée. Depuis le 1er juillet 2024, les seuils des étiquettes ont été adaptés pour les logements de 40 m² ou moins, et une attestation corrigée se télécharge gratuitement sur le site de l'ADEME.",
      },
      {
        q: "Le DPE collectif est-il obligatoire pour une petite copropriété ?",
        a: "Oui, en métropole, depuis le 1er janvier 2026 pour les copropriétés d'au plus 50 lots, dès lors que le permis de construire de l'immeuble a été déposé avant le 1er janvier 2013. Les deux paliers précédents sont échus eux aussi : le 1er janvier 2024 pour les immeubles en monopropriété et les copropriétés de plus de 200 lots, le 1er janvier 2025 pour celles de 50 à 200 lots. Les fiches officielles se recouvrent à 50 lots exactement, mais les deux dates étant passées, l'obligation s'applique dans les deux lectures. Ce DPE collectif porte sur le bâtiment entier, reste valable dix ans — sans renouvellement obligatoire si le bâtiment est classé A, B ou C — et ne remplace pas le DPE individuel exigé pour vendre ou louer un lot.",
      },
    ],
  },
  {
    slug: "diagnostics-obligatoires-vente",
    title: "Diagnostics obligatoires : durées de validité",
    metaDescription:
      "Quels diagnostics sont obligatoires pour vendre, et combien de temps chacun reste valable. Durées vérifiées sur les fiches officielles, appartement et maison.",
    h1: "Les diagnostics obligatoires pour vendre",
    excerpt:
      "La liste exacte des diagnostics à remettre à l'acquéreur, leur condition de déclenchement et la durée de validité de chacun en cas de vente — appartement et maison, qui n'ont pas la même liste.",
    date: "2026-05-12",
    updated: "2026-10-29",
    internalHref: "/vendre",
    internalLabel: "Être accompagné pour ma vente",
    blocks: [
      { type: "p", text: "**Pour vendre un logement, le vendeur doit remettre à l'acquéreur un dossier de diagnostic technique (DDT), et la liste des pièces qu'il contient n'est pas la même pour un appartement et pour une maison.** Aucune de ces pièces n'est exigée dans tous les cas : chacune a une condition de déclenchement (l'âge du bâtiment, l'âge de l'installation, la zone) et une durée de validité propre, qui va de 6 mois à illimitée. Cette page donne les deux, condition et durée, vérifiées une par une sur les fiches officielles en vigueur." },
      { type: "p", text: "Le DDT doit être joint à la promesse de vente ou à l'acte de vente. Un dossier incomplet ne bloque pas juridiquement la signature, mais il prive le vendeur de la clause qui l'exonère des vices cachés — c'est le vrai risque, et il est détaillé plus bas." },
      { type: "h2", text: "Quels diagnostics faut-il pour vendre un appartement ?" },
      { type: "p", text: "**Pour un appartement, la liste officielle comporte dix pièces possibles, dont une seule est due dans tous les cas : le DPE.** Les neuf autres ne sont exigées que si leur condition est remplie. S'y ajoutent deux mentions qui ne sont pas des diagnostics mais doivent figurer dans la promesse ou l'acte : [la surface privative (loi Carrez)](/blog/loi-carrez-surface) et, dans les zones concernées, le risque de mérule." },
      { type: "ul", items: [
        "**[DPE](/blog/dpe-2026-ce-qui-change)** — dû sans condition de surface pour un appartement.",
        "**Constat de risque d'exposition au plomb (CREP)** — si le logement a été construit avant le 1er janvier 1949.",
        "**État d'amiante** — si le permis de construire a été délivré avant le 1er juillet 1997.",
        "**État de l'installation intérieure d'électricité** — si l'installation a plus de 15 ans.",
        "**État de l'installation intérieure de gaz** — si l'installation a plus de 15 ans.",
        "**Diagnostic assainissement des eaux usées** — si le logement est équipé d'une installation autonome ; et, pour l'assainissement collectif, uniquement sur certains territoires ou s'il existe un arrêté municipal fixant cette obligation.",
        "**État relatif à la présence de termites** — si le logement est situé dans une zone déclarée infestée, ou susceptible de l'être à court terme, par arrêté préfectoral.",
        "**État des risques** — si le logement est situé dans une zone ou un périmètre à risques (notamment naturels, miniers, sismiques, radon).",
        "**Diagnostic Bruit** — si le logement est situé dans une zone d'exposition au bruit des aéroports.",
        "**Carnet d'information du logement (CIL)** — si le logement a fait l'objet d'un permis de construire ou d'une déclaration préalable déposé à partir du 1er janvier 2023, ou de travaux de rénovation depuis cette date.",
      ] },
      { type: "p", text: "Les **durées de validité** de chacune de ces pièces sont dans le tableau plus bas. Pour un lot de copropriété, le DDT s'insère dans un dossier plus large — règlement, procès-verbaux, état daté — dont la composition est détaillée dans notre fiche sur [les charges de copropriété](/blog/charges-copropriete)." },
      { type: "h2", text: "Et pour une maison, la liste est-elle la même ?" },
      { type: "p", text: "**Non, et elle diffère sur deux points qui comptent.** D'une part le DPE n'est dû que si la surface de plancher de la maison atteint 50 m². D'autre part s'ajoute une pièce qu'un appartement vendu seul ne connaît pas : **l'audit énergétique**, exigé lorsque l'étiquette énergétique de la maison est **E, F ou G** — depuis le 1er avril 2023 pour les classes F et G, et depuis le 1er janvier 2025 seulement pour la classe E." },
      { type: "p", text: "Cette seconde différence est la source d'erreur la plus courante sur le sujet. L'audit énergétique ne vise que **les maisons individuelles et les immeubles de plusieurs logements dont le vendeur est l'unique propriétaire** : un appartement vendu seul en copropriété n'y est **pas** soumis, quelle que soit son étiquette. À Villeurbanne, l'écart de population est massif — sur les 51 951 diagnostics enregistrés dans la commune, **49 717 portent sur des appartements, contre 1 159 sur des maisons** et 1 075 sur des immeubles entiers. Le détail du calendrier énergétique et de ce qu'il change pour un vendeur villeurbannais est sur [ce qui change pour le DPE](/blog/dpe-2026-ce-qui-change)." },
      { type: "h2", text: "Combien de temps chaque diagnostic reste-t-il valable ?" },
      { type: "p", text: "**Les durées vont de 6 mois à illimitée, et deux d'entre elles sont plus courtes en vente qu'en location** : l'électricité et le gaz valent 3 ans pour vendre, contre 6 ans pour louer. C'est l'erreur classique du propriétaire qui réutilise un diagnostic fait pour un bail. Le tableau ci-dessous donne, pour le cas d'un appartement, la condition de déclenchement et la validité en cas de vente." },
      {
        type: "table",
        caption: "Conditions et durées de validité des diagnostics, en cas de vente d'un appartement",
        source:
          "Vérifié pièce par pièce sur service-public.gouv.fr, relevé du 29 octobre 2026 : fiche F10798 (liste des diagnostics, vérifiée le 7 mars 2025), F16096 (DPE, 1er janvier 2026), F1142 (plomb, 17 août 2026), F742 (amiante, 16 octobre 2026), F18692 (électricité, 17 septembre 2026), F17337 (gaz, 17 septembre 2026), F31685 (assainissement, 26 février 2025), F3150 (termites, 26 février 2026), F12239 (état des risques, 28 septembre 2026). Huit de ces neuf fiches portent la même date de vérification qu'à notre relevé du 12 octobre 2026 ; seule F742 a été revue depuis, et son contenu a changé.",
        headers: ["Diagnostic", "Dû dans quel cas", "Validité en cas de vente"],
        rows: [
          ["DPE", "Tout appartement, sans condition de surface", "10 ans, s'il a été réalisé depuis le 1er juillet 2021"],
          ["Plomb (CREP)", "Construction avant le 1er janvier 1949", "Illimitée si absence de plomb ou concentration inférieure à 1 mg/cm² ; moins de 1 an si la concentration dépasse 1 mg/cm²"],
          ["Amiante", "Permis de construire délivré avant le 1er juillet 1997", "Illimitée, sans date butoir ; nouveau diagnostic seulement recommandé si des travaux de rénovation ont eu lieu depuis. Si de l'amiante est repérée, c'est une surveillance qui s'ouvre, pas une date d'expiration"],
          ["Électricité", "Installation de plus de 15 ans", "Moins de 3 ans à la promesse ou à l'acte (6 ans en location)"],
          ["Gaz", "Installation de plus de 15 ans", "Moins de 3 ans à la promesse ou à l'acte (6 ans en location)"],
          ["Assainissement non collectif", "Installation autonome", "Moins de 3 ans à l'acte authentique"],
          ["Assainissement collectif", "Certains territoires, ou arrêté municipal", "10 ans au maximum à l'acte authentique"],
          ["Termites", "Zone déclarée par arrêté préfectoral", "6 mois au maximum"],
          ["État des risques", "Zone ou périmètre à risques", "Moins de 6 mois, et à actualiser si les informations ne sont plus exactes à la signature"],
          ["Diagnostic Bruit", "Zone d'exposition au bruit des aéroports", "Aucune durée fixée par la fiche officielle"],
          ["Carnet d'information du logement", "Permis ou déclaration préalable déposé depuis le 1er janvier 2023, ou travaux de rénovation depuis cette date", "Document remis à l'acquéreur, sans durée de validité"],
        ],
      },
      { type: "h2", text: "Un DPE réalisé en 2019 est-il encore valable pour vendre ?" },
      { type: "p", text: "**Non.** Les DPE réalisés entre le 1er janvier 2018 et le 30 juin 2021 **ne sont plus valables depuis le 1er janvier 2025** et doivent être refaits avant une mise en vente. La règle des 10 ans ne s'applique qu'aux DPE réalisés **depuis le 1er juillet 2021** : c'est à cette date que la méthode de calcul a changé." },
      { type: "p", text: "La confusion est facile et coûteuse : un vendeur qui détient un DPE de 2019 le croit valable jusqu'en 2029, alors qu'il est caduc depuis plus d'un an. Un DPE sans numéro d'identification délivré par l'ADEME au diagnostiqueur n'est, lui, pas valable du tout." },
      { type: "h2", text: "Un diagnostic amiante réalisé avant 2013 est-il encore valable pour vendre ?" },
      { type: "p", text: "**Oui. La fiche officielle ne fixe aucune date butoir et donne à l'état d'amiante une durée de validité illimitée.** Elle n'assortit cette validité que d'une seule réserve, et c'est une recommandation, pas une obligation : faire réaliser un nouveau diagnostic avant la vente **si des travaux de rénovation ont été effectués** depuis, parce que ces travaux peuvent révéler des matériaux qui n'étaient pas visibles lors du repérage précédent. Relevé le 29 octobre 2026 sur la fiche F742 de service-public.gouv.fr, **vérifiée le 16 octobre 2026**." },
      { type: "p", text: "⚠️ **Ce point mérite d'être signalé, parce que l'essentiel de ce qui se publie sur la question dit l'inverse — et notre propre tableau le disait aussi jusqu'à ce relevé.** Interrogé le 29 octobre 2026 sur la validité d'un diagnostic amiante de 2010, un moteur de recherche répond qu'il faut « sans doute le refaire », au motif que la validité illimitée ne vaudrait que pour les diagnostics postérieurs au **1er avril 2013**, et qu'un diagnostic positif ne vaudrait que **3 ans**. **Aucune de ces deux règles ne figure dans la fiche F742 dans sa version vérifiée le 16 octobre 2026** : le mot « 2013 » n'y apparaît pas une seule fois, et les 3 ans n'y sont pas une durée de validité (voir juste en dessous). Nous avons retiré la mention du 1er avril 2013 de notre tableau le jour où la fiche a été relue." },
      { type: "p", text: "La prudence reste de mise dans un cas précis : un repérage réalisé **avant des travaux** ne dit rien des matériaux que ces travaux ont pu mettre au jour. Ce n'est pas une question de date, c'est une question d'historique du logement — et c'est exactement la réserve que porte la fiche." },
      { type: "h2", text: "Le diagnostic a révélé de l'amiante : que doit faire le vendeur ensuite ?" },
      { type: "p", text: "**La présence d'amiante n'empêche pas de vendre, et elle n'ouvre pas une date d'expiration : elle ouvre une obligation de suivi, dont la périodicité dépend de la liste à laquelle le matériau appartient.** Selon l'état de conservation constaté, le rapport du diagnostiqueur peut prévoir une évaluation périodique de cet état, une analyse de risque approfondie — avec prélèvements d'air pour mesurer la quantité de fibres —, ou des actions correctives et mesures conservatoires pouvant aller jusqu'au confinement ou au retrait, travaux réservés à une entreprise qualifiée." },
      { type: "ul", items: [
        "**Matériaux de la liste A classés en surveillance périodique** : une nouvelle évaluation de l'état de conservation doit être réalisée dans un **délai maximal de 3 ans**.",
        "**Matériaux de la liste B** : la réglementation **ne fixe aucune périodicité obligatoire** — le suivi dépend de leur état et des éventuelles dégradations constatées.",
      ] },
      { type: "p", text: "**C'est la distinction que les pages annonçant « 3 ans » laissent tomber**, et elle change la réponse qu'on donne à un vendeur : ces 3 ans ne sont pas la durée de validité du diagnostic : c'est l'intervalle maximal entre deux évaluations de l'état de conservation, et il ne s'applique qu'à la liste A placée sous surveillance périodique. Un diagnostic positif de 2010 n'est donc pas « périmé » : c'est le **suivi** qui peut être en retard." },
      { type: "p", text: "**Et une conséquence qui se joue à la signature, côté acquéreur** : informé de la présence d'amiante et achetant le bien en l'état, il ne peut pas demander en justice l'annulation de la vente pour ce seul motif — mais il reprend à sa charge, **et à ses frais**, les obligations liées à cette présence, travaux compris. C'est un sujet à poser avant le compromis plutôt qu'après, et il n'est pas marginal à Villeurbanne : l'état d'amiante est dû pour **au moins 61,0 % des appartements diagnostiqués** de la commune, part détaillée juste en dessous." },
      { type: "h2", text: "Quels diagnostics concernent réellement un appartement à Villeurbanne ?" },
      { type: "p", text: "**Deux conditions de déclenchement se mesurent sur le parc local, et elles ne concernent pas une minorité de biens : l'âge du bâti rend le constat plomb dû pour au moins un appartement villeurbannais sur cinq, et l'état d'amiante pour au moins trois sur cinq.** Les comptages ci-dessous viennent de la base DPE de l'ADEME, filtrée sur le code INSEE de Villeurbanne (69266) et sur les appartements, soit 49 717 logements diagnostiqués." },
      { type: "ul", items: [
        "**Plomb : au moins 9 856 appartements concernés, soit 19,8 % du parc diagnostiqué.** C'est le nombre d'appartements dont la période de construction est antérieure à 1948. Le seuil légal étant le 1er janvier 1949, les logements construits en 1948 sont aussi concernés mais se trouvent fondus dans la tranche « 1948-1974 » de la base : **le compte réel est donc un peu supérieur**, jamais inférieur.",
        "**Amiante : au moins 30 346 appartements concernés, soit 61,0 % du parc diagnostiqué.** Ce sont les tranches de construction allant jusqu'à 1988. S'y ajoute une partie de la tranche « 1989-2000 » (8 134 logements, 16,4 %), qui enjambe le seuil du 1er juillet 1997 et ne peut pas être départagée : la part réellement concernée est donc comprise **entre 61,0 % et 77,4 %**.",
        "**Un seul appartement sur 266 relève du carnet d'information du logement** au titre de sa construction : 187 appartements diagnostiqués ont été construits après 2021. Les travaux de rénovation menés depuis le 1er janvier 2023 en ouvrent d'autres, que la base ne permet pas de compter.",
      ] },
      { type: "p", text: "⚠️ Une limite de méthode à garder en tête pour l'amiante : la base ADEME renseigne une **période de construction**, alors que le texte retient la date de délivrance du **permis de construire**, nécessairement antérieure. Les deux bornes ci-dessus encadrent la réalité, elles ne la mesurent pas au logement près." },
      { type: "p", text: "Quant à l'état des risques, les risques recensés pour Villeurbanne sont publics et tiennent en six familles : **inondation** (crue à débordement lent, remontées de nappes naturelles), **séisme**, **phénomènes liés à l'atmosphère** (tempête et vent, foudre, grêle, neige et pluies verglaçantes), **radon**, **rupture de barrage** et **transport de marchandises dangereuses**. Aucun risque minier n'y figure. Toute annonce de vente d'un bien devant faire l'objet d'un état des risques doit par ailleurs porter la mention renvoyant au site Géorisques." },
      { type: "p", text: "Pour savoir ce que ces diagnostics changent au prix que vous pouvez attendre, le détail par quartier est dans [les prix au m² à Villeurbanne](/blog/prix-immobilier-villeurbanne-2026)." },
      { type: "h2", text: "Que risque un vendeur qui oublie un diagnostic ?" },
      { type: "p", text: "**Le risque principal n'est pas une amende, c'est la perte de la protection contre les vices cachés.** Un vendeur qui ne transmet pas une pièce du DDT ne peut pas être exonéré de la garantie des vices cachés : l'acquéreur peut saisir le tribunal judiciaire du lieu du bien pour demander l'annulation de la vente ou des dommages et intérêts, parfois des années après la signature." },
      { type: "p", text: "S'y ajoute une amende distincte, qui vise le choix du professionnel : faire appel à un diagnostiqueur **non certifié** expose le vendeur à **1 500 €**, portés à **3 000 € en cas de récidive**. La certification du diagnostiqueur se vérifie gratuitement sur l'annuaire officiel des diagnostiqueurs certifiés." },
      { type: "h2", text: "À quel moment faire réaliser les diagnostics ?" },
      { type: "p", text: "**Avant la mise en vente pour la plupart, mais pas pour tous : l'état des risques et l'état relatif aux termites ne valent que 6 mois, et les commander trop tôt oblige à les refaire.** La bonne séquence est donc de lancer d'abord le DPE — obligatoire dès l'annonce — puis les diagnostics à validité longue ou illimitée, et de garder les deux pièces à 6 mois pour le moment où un acquéreur se présente." },
      { type: "p", text: "Le DPE a une raison de plus de passer en premier : son étiquette doit figurer dans l'annonce. Un dossier complet au moment du compromis évite de décaler la signature, et c'est aussi ce qui déclenche proprement le délai de rétractation de l'acquéreur. Si vous préférez déléguer la coordination des diagnostiqueurs, c'est une des choses que nous prenons en charge dans un [accompagnement de vente](/vendre)." },
    ],
    faq: [
      {
        q: "Combien de temps un diagnostic électricité est-il valable pour vendre ?",
        a: "Moins de 3 ans à la date de la promesse de vente ou de l'acte authentique. Attention à ne pas le confondre avec la durée applicable en location, qui est de 6 ans : un diagnostic réalisé pour un bail peut donc être périmé pour une vente. La même règle de 3 ans vaut pour le diagnostic gaz.",
      },
      {
        q: "Mon DPE de 2019 est-il encore valable pour mettre mon appartement en vente ?",
        a: "Non. Les DPE réalisés entre le 1er janvier 2018 et le 30 juin 2021 ne sont plus valables depuis le 1er janvier 2025 et doivent être refaits. Seuls les DPE réalisés depuis le 1er juillet 2021 sont valables 10 ans, parce que la méthode de calcul a changé à cette date.",
      },
      {
        q: "L'audit énergétique est-il obligatoire pour vendre un appartement classé F ou G ?",
        a: "Non. L'audit énergétique ne concerne que les maisons individuelles et les immeubles de plusieurs logements dont le vendeur est l'unique propriétaire, pour les étiquettes E, F ou G — depuis le 1er avril 2023 pour F et G, et depuis le 1er janvier 2025 seulement pour E. Un appartement vendu seul en copropriété n'y est pas soumis, quelle que soit son étiquette. À Villeurbanne, 49 717 des 51 951 diagnostics enregistrés portent sur des appartements : l'immense majorité des ventes locales échappe donc à l'audit, mais pas au DPE.",
      },
      {
        q: "Le diagnostic plomb est-il obligatoire à Villeurbanne ?",
        a: "Il l'est pour les logements construits avant le 1er janvier 1949, ce qui représente au moins 9 856 des 49 717 appartements villeurbannais diagnostiqués, soit 19,8 % du parc. Le chiffre est un minimum : la base de l'ADEME regroupe les constructions de 1948 avec celles de la période 1948-1974, alors qu'elles sont elles aussi concernées.",
      },
      {
        q: "Combien de temps l'état des risques reste-t-il valable ?",
        a: "Moins de 6 mois, et il doit être actualisé si les informations qu'il contient ne sont plus exactes à la date de signature de la promesse ou de l'acte. C'est la durée la plus courte du dossier, avec le diagnostic termites : mieux vaut donc les commander une fois l'acquéreur trouvé plutôt qu'au moment de la mise en vente.",
      },
      {
        q: "Un diagnostic amiante réalisé avant 2013 doit-il être refait pour vendre ?",
        a: "Non. La fiche F742 de service-public.gouv.fr, vérifiée le 16 octobre 2026, donne à l'état d'amiante une durée de validité illimitée et ne fixe aucune date butoir. Elle recommande seulement un nouveau diagnostic avant la vente si des travaux de rénovation ont été effectués depuis, parce qu'ils peuvent avoir révélé des matériaux invisibles au repérage précédent. La règle du 1er avril 2013, encore très largement publiée ailleurs, ne figure pas dans cette version de la fiche : le mot 2013 n'y apparaît pas.",
      },
      {
        q: "Le diagnostic a trouvé de l'amiante : faut-il le refaire tous les 3 ans ?",
        a: "Pas dans tous les cas, et ces 3 ans ne sont pas une durée de validité. Lorsque des matériaux de la liste A sont classés en surveillance périodique, une nouvelle évaluation de leur état de conservation doit être réalisée dans un délai maximal de 3 ans. Pour les matériaux de la liste B, la réglementation ne fixe aucune périodicité obligatoire : le suivi dépend de leur état et des dégradations constatées. Source : fiche F742 de service-public.gouv.fr, vérifiée le 16 octobre 2026.",
      },
      {
        q: "Que risque le vendeur s'il manque un diagnostic au dossier ?",
        a: "Il perd le bénéfice de la clause qui l'exonère des vices cachés : l'acquéreur peut saisir le tribunal judiciaire pour demander l'annulation de la vente ou des dommages et intérêts. Une amende distincte de 1 500 € s'applique par ailleurs au vendeur qui fait appel à un diagnostiqueur non certifié, portée à 3 000 € en cas de récidive.",
      },
    ],
  },
  {
    slug: "investir-locatif-lyon",
    title:
      "Investir en locatif à Villeurbanne : le prix affiché n'est pas le prix signé",
    metaDescription:
      "Les prix au m² publiés pour Villeurbanne dépassent de 16 à 45 % les prix d'appartements réellement signés en 2025 (base DVF). Écarts quartier par quartier, sources comparées une par une, et la méthode pour vérifier vous-même.",
    h1: "Investir en locatif à Villeurbanne : le prix affiché n'est pas le prix que vous paierez",
    excerpt:
      "Un site spécialisé annonce Villeurbanne à 4 380 €/m² ; les 1 875 ventes d'appartements signées en 2025 donnent 3 567 €/m². Sur un T2 de 45 m², l'écart vaut 36 585 € — et jusqu'à 71 820 € sur Charpennes. Quatre sources comparées ligne à ligne.",
    date: "2026-05-26",
    updated: "2026-11-04",
    internalHref: "/estimation",
    internalLabel: "Estimer un bien avant d'investir",
    blocks: [
      { type: "p", text: "**Les prix au m² publiés en ligne pour Villeurbanne dépassent de 16 à 45 % les prix des appartements réellement signés dans le même secteur.** Sur la commune entière, un site spécialisé dans l'investissement annonce 4 380 €/m² là où les 1 875 ventes d'appartements enregistrées en 2025 dans la base DVF donnent une médiane de 3 567 €/m². Sur un T2 de 45 m² — la cible la plus courante d'un premier investissement locatif — l'écart représente 36 585 €." },
      { type: "p", text: "Cet article ne compare pas des opinions, il compare des pages. Chaque chiffre attribué ci-dessous à un tiers a été relevé le 27 septembre 2026 directement sur la page qui le publie, jamais dans un résumé. Et il ne conclut pas que ces sites se trompent : il montre **quel prix ils mesurent**, pourquoi ce n'est pas celui que vous signerez chez le notaire, et comment vérifier le vôtre en cinq minutes." },

      { type: "h2", text: "Le prix au m² qu'on m'annonce à Villeurbanne est-il celui que je vais payer ?" },
      { type: "p", text: "**Non : sur les cinq prix au m² que quatre sources publient aujourd'hui pour les appartements de Villeurbanne, un seul dépasse 3 600 €/m².** Les quatre autres partent des ventes réellement enregistrées et se tiennent à moins de 1,5 % les uns des autres. Le cinquième, 4 380 €/m², mesure autre chose — et c'est le seul que sa page énonce sans dire d'où il vient." },
      {
        type: "table",
        caption:
          "Ce que publient quatre sources pour le prix au m² des appartements de Villeurbanne",
        headers: ["Source", "Prix au m²", "Nature du chiffre", "Période"],
        rows: [
          ["cpim.fr — réponse en tête d'article", "4 380 €/m²", "Prix moyen dans l'ancien, provenance non précisée", "Avril 2026"],
          ["cpim.fr — encadré DVF, bas de la même page", "3 548 €/m²", "Médiane des ventes enregistrées (3 550 ventes)", "2024-2025"],
          ["moninvestimmo.com", "3 548 €/m²", "Médiane DVF recalculée (3 550 ventes)", "2024-2025"],
          ["trackstone.fr", "3 520 €/m²", "Prix moyen des ventes", "2025"],
          ["Markus Immobilier", "3 567 €/m²", "Médiane des ventes d'appartements (1 875 ventes)", "2025"],
        ],
        source:
          "Relevés effectués le 27 septembre 2026 en téléchargeant chaque page : cpim.fr/villeurbanne-prix-m2-quartiers/ (page mise à jour le 11 août 2026), moninvestimmo.com/investir-villeurbanne-2026/ (20 août 2026), trackstone.fr/prix-immobilier/villeurbanne-69100. Notre médiane : ventes d'appartements DVF 2025 (data.gouv.fr / Etalab), calcul Markus Immobilier, extraction du 7 septembre 2026.",
      },
      { type: "p", text: "Quatre des cinq lignes tiennent dans un intervalle de **1,3 %** : 3 520, 3 548, 3 548 et 3 567 €/m². Trois acteurs indépendants qui partent des ventes enregistrées trouvent donc pratiquement le même prix que nous — c'est la meilleure vérification externe que [nos médianes par quartier](/blog/prix-immobilier-villeurbanne-2026) aient reçue à ce jour. Une seule ligne sort du lot." },

      { type: "h2", text: "Pourquoi la même page peut-elle afficher deux prix différents pour Villeurbanne ?" },
      { type: "p", text: "**Parce que les deux chiffres ne mesurent pas la même chose, et que le plus visible des deux n'est pas sourcé.** La page de cpim.fr consacrée aux prix par quartier de Villeurbanne, mise à jour le 11 août 2026, ouvre sur « Villeurbanne s'échange autour de 4 380 €/m² dans l'ancien en avril 2026 ». Plus bas, la même page publie un encadré explicitement sourcé sur les demandes de valeurs foncières : « Appartements 3 548 €/m², moitié des ventes entre 2 930 et 4 137 €/m², 3 550 ventes ». Les deux valeurs cohabitent sur la même URL, à 23 % d'écart. La page n'est pas avare de sources — elle renvoie à l'INSEE et aux Notaires de France, et source explicitement son encadré DVF ; c'est le 4 380 €/m² de la réponse en tête, celui qu'un lecteur pressé retiendra, qui n'en porte aucune." },
      { type: "p", text: "Le détail décisif est dans l'intervalle. **4 380 €/m² se situe au-dessus du prix payé pour les trois quarts des appartements réellement vendus à Villeurbanne**, puisque le quartile supérieur s'arrête à 4 137 €/m² d'après l'encadré de cette même page. Bâtir un plan de financement sur la réponse en tête d'article, c'est donc se préparer à payer plus cher que 75 % des acheteurs du secteur." },
      { type: "p", text: "Le même raisonnement appliqué à Lyon donne un résultat contre-intuitif : l'écart de prix à l'intérieur d'un seul arrondissement y dépasse l'écart entre les médianes des arrondissements. Dans Lyon 5e, la moitié centrale des appartements vendus en 2025 va de 2 919 à 4 612 €/m². [La dispersion mesurée arrondissement par arrondissement](/estimation-immobiliere-lyon) est publiée avec le rapport du troisième au premier quartile, qui dit lesquels sont homogènes et lesquels ne le sont pas." },
      { type: "p", text: "L'explication qui vient spontanément est la différence entre moyenne et médiane : une moyenne est tirée vers le haut par les ventes exceptionnelles. **Elle ne suffit pas ici.** trackstone.fr publie précisément une moyenne — 3 520 €/m² sur les ventes de 2025 — et elle tombe 1,3 % **en dessous** de notre médiane, pas 23 % au-dessus. Ce qui creuse l'écart n'est donc pas le mode de calcul, c'est la nature du prix mesuré : un prix **demandé** dans une annonce, ou un prix **signé** chez un notaire." },

      { type: "h2", text: "De combien les prix affichés dépassent-ils les prix signés, quartier par quartier ?" },
      { type: "p", text: "**De 16,1 % sur Cusset à 45,3 % sur Charpennes.** Le tableau met en regard les prix moyens publiés par cpim.fr et les médianes des ventes d'appartements signées en 2025 dans les contours officiels correspondants, puis traduit l'écart en euros sur un T2 de 45 m²." },
      {
        type: "table",
        caption:
          "Prix affiché en ligne et prix médian réellement signé, par quartier de Villeurbanne",
        headers: [
          "Quartier (contour officiel)",
          "Prix affiché",
          "Médiane signée 2025",
          "Écart",
          "Sur un T2 de 45 m²",
        ],
        rows: [
          ["Charpennes – Tonkin", "5 120 €/m²", "3 524 €/m²", "+45,3 %", "71 820 €"],
          ["Buers – Croix-Luizet", "3 920 €/m²", "3 271 €/m²", "+19,8 %", "29 205 €"],
          ["Gratte-Ciel – Dedieu – Charmettes", "4 520 €/m²", "3 846 €/m²", "+17,5 %", "30 330 €"],
          ["Cusset – Bonnevay", "3 680 €/m²", "3 171 €/m²", "+16,1 %", "22 905 €"],
          ["Villeurbanne, commune entière", "4 380 €/m²", "3 567 €/m²", "+22,8 %", "36 585 €"],
        ],
        source:
          "Prix affichés relevés le 27 septembre 2026 sur cpim.fr/villeurbanne-prix-m2-quartiers/ (page mise à jour le 11 août 2026), qui les présente comme des prix moyens dans l'ancien. Médianes signées : ventes d'appartements DVF 2025 (data.gouv.fr / Etalab) rattachées aux contours officiels de quartiers de la Métropole de Lyon, calcul Markus Immobilier, extraction du 7 septembre 2026. Écart en euros = différence de prix au m² × 45 m².",
      },
      { type: "p", text: "**Un avertissement s'impose sur la ligne Charpennes, et il joue contre notre chiffre.** Les découpages ne coïncident pas : le contour officiel « Charpennes – Tonkin » englobe le Tonkin, que cpim.fr traite à part et situe à 3 920 €/m². Comparer « Charpennes » seul à « Charpennes – Tonkin » revient donc à comparer un sous-secteur cher à un ensemble plus large, ce qui gonfle mécaniquement l'écart. Les quatre autres lignes ne souffrent pas de ce biais dans les mêmes proportions. Nous publions quand même le +45,3 %, avec cette réserve écrite : un écart de périmètre n'est pas un mensonge, encore faut-il savoir de quoi on parle." },
      { type: "p", text: "Un contre-exemple montre d'ailleurs que le problème n'est pas « les autres sites ». moninvestimmo.com, dans un article du 20 août 2026, publie des médianes explicitement tirées du DVF 2024-2025 et **tombe à quelques points des nôtres** : Cusset à environ 3 150 €/m² quand nous donnons 3 171 sur Cusset – Bonnevay, Gratte-Ciel à environ 3 940 contre 3 846, Grandclément à environ 3 460 contre 3 375 sur Perralière – Grandclément. Qui part des ventes enregistrées arrive au même endroit. La ligne de partage ne sépare pas les sites entre eux, elle sépare **les prix demandés des prix signés**." },

      { type: "h2", text: "Les prix signés ont-ils rattrapé les prix affichés en 2026 ?" },
      { type: "p", text: "**Non : l'écart s'est creusé, parce que ce sont les prix signés qui ont reculé.** Les ventes du premier semestre 2026, publiées par la DGFiP le 12 octobre 2026, donnent une médiane de **3 500 €/m²** sur Villeurbanne contre **3 551 €/m²** sur le même semestre de 2025, soit **−1,4 %**. Pendant ce temps, les prix affichés par cpim.fr n'ont pas bougé d'un euro : la page publie toujours 4 380 €/m² sur la commune et les mêmes valeurs par quartier qu'au relevé du 27 septembre 2026. L'écart entre affiché et signé passe donc de 22,8 % à **25,1 %** sur la commune." },
      { type: "p", text: "Ce calcul demande une précision de méthode, parce que la donnée 2026 n'est pas encore là où la plupart des outils vont la chercher. Le fichier géolocalisé d'Etalab, celui que reprennent les explorateurs grand public, **s'arrête toujours à 2025** : l'année 2026 y renvoie une erreur 404 au jour de cette extraction. Les ventes de 2026 n'existent aujourd'hui que dans le fichier brut de la DGFiP, sans coordonnées — il faut rattacher chaque vente à son quartier par sa parcelle cadastrale pour obtenir des médianes par contour. C'est ce que nous avons fait, et le tableau ci-dessous compare **semestre à semestre**, jamais un semestre à une année pleine." },
      {
        type: "table",
        caption:
          "Médiane des ventes d'appartements signées, premier semestre 2025 et premier semestre 2026",
        headers: [
          "Quartier (contour officiel)",
          "S1 2025",
          "S1 2026",
          "Évolution",
          "Ventes S1 2026",
        ],
        rows: [
          ["Ferrandière – Maisons-Neuves", "4 000 €/m²", "3 966 €/m²", "−0,8 %", "102"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 842 €/m²", "3 805 €/m²", "−1,0 %", "320"],
          ["Charpennes – Tonkin", "3 385 €/m²", "3 440 €/m²", "+1,6 %", "104"],
          ["Perralière – Grandclément", "3 320 €/m²", "3 312 €/m²", "−0,2 %", "149"],
          ["Buers – Croix-Luizet", "3 333 €/m²", "3 041 €/m²", "−8,8 %", "144"],
          ["Cusset – Bonnevay", "3 176 €/m²", "3 136 €/m²", "−1,3 %", "89"],
          ["Cyprian – Les Brosses", "2 481 €/m²", "2 491 €/m²", "+0,4 %", "19"],
          ["Villeurbanne, commune entière", "3 551 €/m²", "3 500 €/m²", "−1,4 %", "940"],
        ],
        source:
          "Calcul Markus Immobilier, extraction du 4 novembre 2026. Fichier brut « Valeurs foncières 2026 - Premier semestre » (DGFiP, data.gouv.fr, mis en ligne le 12 octobre 2026) et « Valeurs foncières 2025 » (même source), commune 69266, ventes d'appartements à une seule ligne bâtie, surface ≥ 10 m², 800 à 12 000 €/m², médiane. Rattachement au quartier par la parcelle cadastrale (plan cadastral informatisé, millésime du 1er septembre 2026) et les contours officiels de quartiers de la Métropole de Lyon. Quartier Saint-Jean non publié : 10 ventes sur le semestre, échantillon trop mince.",
      },
      { type: "p", text: "Cinq quartiers sur sept reculent, deux progressent de moins de deux points. La médiane communale du semestre, 3 500 €/m², s'accompagne d'un prix médian de **187 900 €** et d'une surface médiane de **59 m²**, sur **940 ventes** exploitables — un volume en hausse de 4,7 % par rapport aux 898 ventes du premier semestre 2025. Le marché villeurbannais n'a donc pas rattrapé les prix d'annonce : il s'est échangé un peu plus souvent, un peu moins cher." },
      { type: "p", text: "Appliqué aux prix affichés inchangés, ce recul donne les écarts suivants. Ils remplacent, pour le premier semestre 2026, les écarts calculés plus haut sur l'année 2025." },
      {
        type: "table",
        caption:
          "Prix affiché en ligne et médiane signée du premier semestre 2026, par quartier",
        headers: [
          "Quartier (contour officiel)",
          "Prix affiché",
          "Médiane S1 2026",
          "Écart",
          "Sur un T2 de 45 m²",
        ],
        rows: [
          ["Charpennes – Tonkin", "5 120 €/m²", "3 440 €/m²", "+48,8 %", "75 600 €"],
          ["Buers – Croix-Luizet", "3 920 €/m²", "3 041 €/m²", "+28,9 %", "39 555 €"],
          ["Gratte-Ciel – Dedieu – Charmettes", "4 520 €/m²", "3 805 €/m²", "+18,8 %", "32 175 €"],
          ["Cusset – Bonnevay", "3 680 €/m²", "3 136 €/m²", "+17,3 %", "24 480 €"],
          ["Villeurbanne, commune entière", "4 380 €/m²", "3 500 €/m²", "+25,1 %", "39 600 €"],
        ],
        source:
          "Prix affichés recontrôlés le 4 novembre 2026 sur cpim.fr/villeurbanne-prix-m2-quartiers/ : identiques au relevé du 27 septembre 2026. Médianes signées : ventes d'appartements du premier semestre 2026, fichier brut DGFiP du 12 octobre 2026, calcul Markus Immobilier. Écart en euros = différence de prix au m² × 45 m².",
      },
      { type: "p", text: "**Deux réserves, et elles jouent toutes les deux contre nos chiffres.** La première porte sur Buers – Croix-Luizet : la page qui affiche 3 920 €/m² réserve ce prix à « Croix-Luizet et Tonkin Sud » et descend à 3 520 €/m² pour « les Buers », alors que le contour officiel réunit les deux. Comparer le contour entier au seul prix haut gonfle l'écart ; avec 3 520 €/m², il tomberait à +15,8 %. La seconde porte sur le recul de 8,8 % de ce même quartier, le plus fort du tableau : il s'accompagne d'un bond du nombre de ventes de 89 à 144, et un changement de composition des biens vendus explique une partie d'un écart de cette taille. **Un semestre n'est pas une tendance** — c'est pour cette raison que les médianes publiées ailleurs sur ce site restent celles de l'année 2025 close, et qu'elles le resteront jusqu'à la publication de l'année 2026 complète, attendue au printemps 2027." },

      { type: "h2", text: "Quel prix retenir pour bâtir son plan de financement ?" },
      { type: "p", text: "**La médiane des ventes signées du quartier, jamais le prix moyen affiché en ligne.** C'est le seul des deux chiffres qui décrive des transactions abouties, et c'est celui sur lequel un notaire et une banque travailleront. Le prix affiché garde une utilité, mais elle est autre : il indique ce que les vendeurs espèrent aujourd'hui, donc le point de départ d'une négociation — pas son point d'arrivée." },
      { type: "p", text: "Deux conséquences pratiques. D'abord, **l'écart de prix d'achat se répercute presque intégralement sur le rendement** : un même loyer divisé par un prix 20 % plus élevé fait perdre environ un sixième du rendement brut. C'est pour cette raison que nous calculons le [rendement locatif brut des sept quartiers de Villeurbanne](/blog/rentabilite-locative-lyon) sur les prix signés, et non sur des prix d'annonce. Ensuite, **une médiane de quartier n'est pas le prix de votre bien** : à surface égale, l'étage, l'ascenseur, l'extérieur et le DPE font varier le prix réel à l'intérieur d'un même secteur — nous avons [mesuré cette dispersion quartile par quartile](/blog/estimation-en-ligne-ou-agence)." },
      { type: "p", text: "Et n'oubliez pas les frais d'acquisition, qui s'ajoutent au prix signé sans jamais figurer dans un prix au m² : comptez 7 à 8 % dans l'ancien, soit environ 10 000 à 11 400 € sur un T2 de 45 m² acheté au prix médian de Cusset – Bonnevay (3 171 €/m², soit 142 695 €)." },
      { type: "p", text: "Trois des quartiers étudiés dans cet article ont leur propre page de marché, qui donne ce qu'une médiane seule ne dit pas — le nombre de ventes sur lequel elle est calculée, l'évolution depuis 2022 et la surface accessible par budget : [Gratte-Ciel](/agence-immobiliere-gratte-ciel) (655 ventes en 2025), [Charpennes](/agence-immobiliere-charpennes) (200 ventes, −13,2 % depuis 2022) et [Cusset](/agence-immobiliere-cusset) (213 ventes)." },
      { type: "p", text: "Un investisseur regarde ensuite deux coûts que ces pages de quartier ne portent pas : ce que coûte la gestion locative sur la commune et le barème appliqué à la revente. Les deux sont publiés sur [notre page d'agence à Villeurbanne](/agence-immobiliere-villeurbanne)." },

      { type: "h2", text: "Comment vérifier soi-même le prix réellement payé pour un appartement à Villeurbanne ?" },
      { type: "p", text: "**En consultant gratuitement la base DVF de l'État, qui publie le prix réel de chaque vente enregistrée par les notaires, adresse par adresse.** Comptez cinq minutes, sans créer de compte. La procédure tient en cinq étapes." },
      { type: "ol", items: [
        "Ouvrez l'explorateur officiel des demandes de valeurs foncières, sur **app.dvf.etalab.gouv.fr**, et cherchez l'adresse ou la rue visée.",
        "Cliquez sur la parcelle : les ventes enregistrées s'affichent avec leur date, leur prix, leur surface bâtie et leur nature (appartement, maison, dépendance).",
        "Écartez ce qui n'est pas comparable — les mutations qui regroupent plusieurs lots, les surfaces inférieures à 10 m² et les valeurs manifestement aberrantes.",
        "Divisez le prix par la surface de chaque vente retenue, puis prenez la **médiane** de ces prix au m² : une seule vente atypique suffit à déformer une moyenne.",
        "Comparez le résultat au prix demandé dans l'annonce. L'écart constitue votre marge de discussion, à ajuster ensuite pour l'étage, l'état du bien et le DPE.",
      ] },
      { type: "p", text: "Deux limites à garder en tête. La base DVF est **révisée rétroactivement** à chaque publication : les chiffres d'une année donnée peuvent bouger de quelques euros après coup, ce qui est la raison pour laquelle nous datons chaque extraction. Et elle ne décrit que le prix, la surface et la date : ni l'étage, ni l'état, ni le DPE, ni la qualité de la copropriété n'y figurent. C'est précisément ce qu'une visite apporte en plus d'un tableau." },

      { type: "h2", text: "Que ne disent pas ces écarts ?" },
      { type: "p", text: "**Un prix affiché supérieur au prix signé n'est pas un prix mensonger** : c'est, le plus souvent, un prix d'annonce mesuré à un autre moment et sur un autre échantillon. Dans un marché tendu, certaines ventes se concluent d'ailleurs au-dessus du prix demandé. Trois limites doivent donc accompagner la lecture du tableau." },
      { type: "ul", items: [
        "**Les périmètres diffèrent.** Nous utilisons les contours officiels de quartiers de la Métropole de Lyon ; les sites nationaux emploient souvent un découpage maison, sous le même nom. C'est la réserve posée plus haut sur Charpennes.",
        "**Les périodes diffèrent.** Le tableau principal met des médianes de l'année 2025 close en regard de prix affichés datés d'avril ou d'août 2026. Un marché qui remonte entre les deux creuserait une partie de l'écart sans que personne ne se trompe — c'est l'objection la plus sérieuse, et c'est pour y répondre que nous avons mesuré le premier semestre 2026 plus haut : sur cette période, les prix signés ont reculé de 1,4 %, l'écart n'est donc pas un effet de décalage dans le temps.",
        "**Le DVF décrit le passé.** Il enregistre des ventes signées, donc négociées plusieurs mois plus tôt. C'est un point d'ancrage solide, pas une prévision.",
      ] },
      { type: "p", text: "Enfin, le prix d'entrée n'est pas le seul critère d'un investissement locatif. Le nombre de ventes d'un quartier conditionne la facilité de revente, et tous n'ont pas résisté de la même façon depuis 2022 : ces deux séries sont publiées quartier par quartier dans [notre guide des quartiers de Villeurbanne](/blog/ou-acheter-villeurbanne-quartiers)." },
      { type: "p", text: "Si vous étudiez un bien précis, nous partons de ces mêmes ventes signées pour vous dire ce qu'il vaut réellement — et ce qu'il peut se louer — avant que vous ne fassiez une offre." },
    ],
    faq: [
      {
        q: "Pourquoi les prix au m² annoncés pour Villeurbanne sont-ils plus élevés que les prix réellement payés ?",
        a: "Parce qu'ils ne mesurent pas la même chose. Les prix affichés par les sites d'investissement décrivent le plus souvent des prix demandés dans les annonces, à un moment donné ; les prix signés viennent de la base DVF, qui enregistre le montant réel de chaque vente passée devant notaire. Sur Villeurbanne, l'écart mesuré en septembre 2026 va de 16,1 % à 45,3 % selon le quartier, et atteint 22,8 % sur la commune entière (4 380 €/m² affichés contre 3 567 €/m² de médiane signée en 2025). Recalculé sur les ventes du premier semestre 2026, il se creuse encore : 17,3 % à 48,8 % selon le quartier et 25,1 % sur la commune, les prix affichés étant restés inchangés pendant que les prix signés reculaient de 1,4 %.",
      },
      {
        q: "Quel est le prix au m² réel d'un appartement à Villeurbanne ?",
        a: "3 567 €/m² en médiane, calculés sur les 1 875 ventes d'appartements enregistrées à Villeurbanne en 2025 dans la base DVF. Deux autres sources qui partent des ventes réelles convergent : 3 548 €/m² pour la période 2024-2025 (3 550 ventes) et 3 520 €/m² de prix moyen pour 2025. Par quartier, la médiane va de 2 738 €/m² à Cyprian – Les Brosses à 3 923 €/m² à Ferrandière – Maisons-Neuves.",
      },
      {
        q: "Quel quartier de Villeurbanne présente le plus grand écart entre prix affiché et prix signé ?",
        a: "Charpennes, avec 5 120 €/m² affichés contre 3 524 €/m² de médiane signée en 2025 sur le contour officiel Charpennes – Tonkin, soit 45,3 % d'écart. Ce chiffre doit être lu avec une réserve : le contour officiel englobe le Tonkin, que la source affichant 5 120 €/m² traite séparément à 3 920 €/m². L'écart est donc en partie un effet de périmètre. Viennent ensuite Buers – Croix-Luizet (+19,8 %), Gratte-Ciel – Dedieu – Charmettes (+17,5 %) et Cusset – Bonnevay (+16,1 %).",
      },
      {
        q: "Les prix immobiliers ont-ils baissé à Villeurbanne en 2026 ?",
        a: "Oui, légèrement. Sur le premier semestre 2026, la médiane des ventes d'appartements signées à Villeurbanne s'établit à 3 500 €/m², contre 3 551 €/m² sur le premier semestre 2025, soit un recul de 1,4 % à méthode et contours identiques. Cinq quartiers sur sept reculent ; seuls Charpennes – Tonkin (+1,6 %) et Cyprian – Les Brosses (+0,4 %) progressent. Le prix médian du semestre est de 187 900 € pour une surface médiane de 59 m², sur 940 ventes. Ces chiffres viennent du fichier brut des valeurs foncières publié par la DGFiP le 12 octobre 2026 ; le fichier géolocalisé d'Etalab, plus connu, s'arrête encore à 2025. Un semestre ne fait pas une tendance : les médianes de référence de ce site restent celles de l'année 2025 close.",
      },
      {
        q: "Où consulter gratuitement le prix réellement payé pour un appartement à Villeurbanne ?",
        a: "Sur l'explorateur officiel des demandes de valeurs foncières, app.dvf.etalab.gouv.fr, qui publie le prix, la surface et la date de chaque vente enregistrée par les notaires, adresse par adresse, sans création de compte. Il faut écarter les mutations regroupant plusieurs lots et les valeurs aberrantes, puis prendre la médiane des prix au m² obtenus. La base est révisée rétroactivement à chaque publication et ne renseigne ni l'étage, ni l'état du bien, ni le DPE.",
      },
      {
        q: "Faut-il se fier à une moyenne ou à une médiane de prix au m² ?",
        a: "À la médiane : elle sépare le marché en deux moitiés égales et résiste aux ventes exceptionnelles, qu'une moyenne laisse tirer le résultat vers le haut. Sur Villeurbanne, la différence entre les deux modes de calcul reste pourtant marginale — une moyenne indépendante des ventes 2025 donne 3 520 €/m², soit 1,3 % sous notre médiane de 3 567 €/m². Ce n'est donc pas le mode de calcul qui explique les écarts de 20 % observés avec les prix affichés, mais la nature du prix mesuré.",
      },
      {
        q: "De combien l'écart de prix change-t-il le budget d'un investissement locatif à Villeurbanne ?",
        a: "Sur un T2 de 45 m², l'écart entre prix affiché et médiane signée représente 22 905 € à Cusset – Bonnevay, 29 205 € à Buers – Croix-Luizet, 30 330 € à Gratte-Ciel – Dedieu – Charmettes et 71 820 € sur Charpennes – Tonkin, soit 36 585 € au niveau de la commune entière. À ces montants s'ajoutent les frais d'acquisition, 7 à 8 % du prix dans l'ancien, jamais compris dans un prix au m².",
      },
    ],
  },
  {
    slug: "ou-acheter-villeurbanne-quartiers",
    title: "Où acheter à Villeurbanne : quel quartier pour quel budget",
    metaDescription:
      "Quel quartier de Villeurbanne choisir pour acheter en 2026 ? Ce que 200 000, 250 000 et 300 000 € achètent quartier par quartier, et où les prix baissent.",
    h1: "Où acheter à Villeurbanne ? Le bon quartier selon votre budget",
    excerpt:
      "Avec 250 000 €, vous achetez 65 m² à Gratte-Ciel et 91 m² à Cyprian – Les Brosses. Ce que chaque budget permet vraiment, quartier par quartier, d'après les 1 875 ventes signées en 2025.",
    date: "2026-06-02",
    updated: "2026-12-16",
    internalHref: "/acheter",
    internalLabel: "Trouver le bon bien avec notre équipe",
    blocks: [
      { type: "p", text: "Avec un budget de **250 000 €**, vous achetez environ **65 m² à Gratte-Ciel** et **91 m² à Cyprian – Les Brosses** : 27 m² d'écart, pour le même prix, dans la même commune. C'est le premier chiffre à avoir en tête avant d'acheter à Villeurbanne. Le prix médian des appartements y va de **2 738 à 3 923 €/m² selon le quartier**, soit **43 % d'écart**, d'après les [1 875 ventes réellement signées en 2025](/blog/prix-immobilier-villeurbanne-2026)." },
      { type: "p", text: "Cet article ne classe pas les quartiers du « meilleur » au « moins bon » : ça ne veut rien dire tant qu'on ne connaît pas votre projet. Il traduit les prix réels en décisions concrètes — combien de mètres carrés votre budget achète où, quels secteurs se revendent le plus facilement, et ce que ces chiffres ne peuvent pas vous dire." },

      { type: "h2", text: "Dans quel quartier de Villeurbanne acheter avec 200 000, 250 000 ou 300 000 € ?" },
      { type: "p", text: "Avec 250 000 € — soit un peu plus que le prix médian d'un T3 à Villeurbanne (226 250 € en 2025) — vous visez environ **64 à 65 m² dans les deux quartiers les plus chers**, Ferrandière – Maisons-Neuves et Gratte-Ciel, contre **91 m² à Cyprian – Les Brosses**. Le tableau ci-dessous convertit trois budgets courants en surface, quartier par quartier." },
      {
        type: "table",
        caption:
          "Surface accessible par budget, au prix médian au m² de chaque quartier (2025)",
        headers: ["Quartier", "Médiane €/m²", "200 000 €", "250 000 €", "300 000 €"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 923 €", "51 m²", "64 m²", "76 m²"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 846 €", "52 m²", "65 m²", "78 m²"],
          ["Charpennes – Tonkin", "3 524 €", "57 m²", "71 m²", "85 m²"],
          ["Perralière – Grandclément", "3 375 €", "59 m²", "74 m²", "89 m²"],
          ["Buers – Croix-Luizet", "3 271 €", "61 m²", "76 m²", "92 m²"],
          ["Cusset – Bonnevay", "3 171 €", "63 m²", "79 m²", "95 m²"],
          ["Cyprian – Les Brosses", "2 738 €", "73 m²", "91 m²", "110 m²"],
        ],
        source:
          "Calcul Markus Immobilier : budget ÷ prix médian au m² du quartier. Médianes établies sur les ventes d'appartements DVF 2025 (data.gouv.fr / Etalab) rattachées aux contours officiels des quartiers de la Métropole de Lyon, extraction du 7 septembre 2026. Surfaces hors frais d'acquisition.",
      },
      { type: "p", text: "Deux précautions d'usage. D'abord, ces surfaces sont **hors frais d'acquisition** : dans l'ancien, comptez 7 à 8 % du prix en plus, soit 18 000 à 20 000 € sur un achat à 250 000 €. Ensuite, un prix médian de quartier reste un **point de départ** : à surface égale, l'étage, l'ascenseur, l'extérieur et le DPE changent le prix. Sur la commune, la moitié des ventes de 2025 s'est conclue [entre 2 954 et 4 173 €/m²](/blog/estimation-en-ligne-ou-agence)." },

      { type: "h2", text: "Dans quels quartiers de Villeurbanne les prix baissent-ils en 2026 ?" },
      { type: "p", text: "**Cinq quartiers sur sept ont reculé au premier semestre 2026, et Buers – Croix-Luizet est celui où l'acheteur gagne le plus : 3 041 €/m², soit −8,8 % en un an.** Avec 250 000 €, on y achète 82 m² au lieu de 75 un an plus tôt. Sur toute la commune, la médiane passe de 3 551 à 3 500 €/m² (−1,4 %). Charpennes – Tonkin, lui, remonte de 1,6 %." },
      {
        type: "table",
        caption:
          "Prix médian des appartements au premier semestre 2026 et surface achetée avec 250 000 €",
        headers: ["Quartier", "€/m² S1 2026", "Sur un an", "250 000 €", "Ventes"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 966 €", "−0,8 %", "63 m²", "102"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 805 €", "−1,0 %", "66 m²", "320"],
          ["Charpennes – Tonkin", "3 440 €", "+1,6 %", "73 m²", "104"],
          ["Perralière – Grandclément", "3 312 €", "−0,2 %", "75 m²", "149"],
          ["Cusset – Bonnevay", "3 136 €", "−1,3 %", "80 m²", "89"],
          ["Buers – Croix-Luizet", "3 041 €", "−8,8 %", "82 m²", "144"],
          ["Cyprian – Les Brosses", "2 491 €", "+0,4 %", "100 m²", "19"],
        ],
        source:
          "Calcul Markus Immobilier, extraction du 4 novembre 2026 : fichier brut des valeurs foncières de la DGFiP, premier semestre 2026 (publié le 12 octobre 2026), comparé au même semestre de 2025. Surface = budget ÷ médiane, hors frais d'acquisition. Saint-Jean non publié : 10 ventes.",
      },
      { type: "p", text: "Deux réserves avant de vous précipiter à Buers. Les ventes y sont passées de 89 à 144 d'un semestre à l'autre : des biens différents ont changé de mains, ce qui explique une partie de la baisse. Et **un semestre n'est pas une tendance** : c'est pourquoi les autres tableaux de cette page restent sur l'année 2025 complète. La méthode est détaillée dans [notre relevé du premier semestre 2026](/blog/investir-locatif-lyon)." },

      { type: "h2", text: "Quels sont les quartiers les moins chers de Villeurbanne ?" },
      { type: "p", text: "**Cyprian – Les Brosses est le quartier le plus abordable de Villeurbanne, à 2 738 €/m²**, soit 23 % sous le prix médian de la commune (3 567 €/m²). Viennent ensuite, sur l'année 2025, **Cusset – Bonnevay** (3 171 €/m², −11 %) et **Buers – Croix-Luizet** (3 271 €/m², −8 %) ; sur le premier semestre 2026, Buers est passé sous Cusset. À l'autre bout, Ferrandière – Maisons-Neuves et Gratte-Ciel se paient 8 à 10 % au-dessus de la médiane communale." },
      {
        type: "table",
        caption:
          "Positionnement de chaque quartier par rapport au prix médian de Villeurbanne (3 567 €/m², appartements, 2025)",
        headers: ["Quartier", "Écart au prix médian", "Ventes d'appartements en 2025"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "+10,0 %", "187"],
          ["Gratte-Ciel – Dedieu – Charmettes", "+7,8 %", "655"],
          ["Charpennes – Tonkin", "−1,2 %", "200"],
          ["Perralière – Grandclément", "−5,4 %", "330"],
          ["Buers – Croix-Luizet", "−8,3 %", "223"],
          ["Cusset – Bonnevay", "−11,1 %", "213"],
          ["Cyprian – Les Brosses", "−23,2 %", "53"],
        ],
        source:
          "Sources : ventes DVF 2025 (data.gouv.fr / Etalab) et contours de quartiers de la Métropole de Lyon (data.grandlyon.com). Calcul Markus Immobilier, extraction du 7 septembre 2026. Le quartier Saint-Jean n'est pas listé : trop peu de ventes pour une médiane fiable.",
      },
      { type: "p", text: "Ne lisez pas ce classement comme un classement de qualité de vie. La médiane d'un quartier reflète surtout **le type de biens qui s'y vendent** — âge du bâti, surfaces, part de copropriétés récentes ou à rénover. Un T4 rénové avec balcon à Cyprian – Les Brosses peut parfaitement se payer plus cher au m² qu'un T2 sans ascenseur à Gratte-Ciel." },

      { type: "h2", text: "Quel quartier de Villeurbanne choisir pour un investissement locatif ?" },
      { type: "p", text: "À l'échelle de la commune, le rendement brut d'un appartement à Villeurbanne tourne autour de **4,9 %** : un loyer médian de 14,6 €/m² hors charges rapporté à un prix médian de 3 567 €/m². Mécaniquement, plus le prix d'achat est bas, plus le rendement affiché monte — mais le rendement brut ne dit rien de la vacance locative, des charges, de la taxe foncière ni des travaux." },
      { type: "p", text: "**Un rendement par quartier ne se calcule qu'à loyer identique partout** : le seul loyer de référence public est communal. Les écarts obtenus sont donc des écarts de prix d'achat, pas de loyer ; [le calcul et ses limites](/blog/rentabilite-locative-lyon) sont publiés à part. Ce qui est vérifiable, c'est la demande étudiante : **Charpennes – Tonkin et Buers – Croix-Luizet bordent le campus de la Doua** (Université Lyon 1, INSA), ce qui soutient durablement la location de petites surfaces dans ces deux secteurs." },
      { type: "p", text: "Rappel utile pour calibrer un projet locatif : à Villeurbanne, en 2025, un **studio ou T1 s'est vendu 115 000 € en médiane** (30 m²) et un **T2 170 000 €** (45 m²). Ce sont les typologies les plus chères au mètre carré à l'achat — 4 000 €/m² pour un T1 contre 2 967 €/m² pour un T5 — précisément parce que la demande locative les tire." },

      { type: "h2", text: "Dans quel quartier un appartement se revend-il le plus facilement ?" },
      { type: "p", text: "**Gratte-Ciel – Dedieu – Charmettes concentre de loin le plus de transactions : 655 ventes d'appartements en 2025**, soit plus d'un tiers des ventes des sept quartiers analysés. À l'inverse, Cyprian – Les Brosses n'en compte que 53. Plus un quartier échange de biens, plus il est facile d'y trouver un acheteur le jour de la revente." },
      { type: "p", text: "Ce volume a une seconde conséquence, moins évidente : **il conditionne la fiabilité du prix lui-même**. Une médiane calculée sur 655 ventes est solide ; sur 53, elle bouge d'une année à l'autre pour des raisons de composition, pas de marché. C'est aussi pour cette raison que nous ne publions aucun chiffre pour le quartier Saint-Jean : moins de 40 ventes par an en moyenne, ce n'est pas un échantillon, c'est une anecdote." },
      { type: "p", text: "Si la revente à horizon 5 ans fait partie de votre projet, un quartier liquide est un vrai filet de sécurité — c'est un critère au moins aussi important que les 300 €/m² d'écart entre deux secteurs voisins." },

      { type: "h2", text: "Quels quartiers ont le mieux résisté à la baisse des prix depuis 2022 ?" },
      { type: "p", text: "**Ferrandière – Maisons-Neuves est le seul quartier de Villeurbanne quasiment revenu à son niveau de 2022 (−2,0 %)**, quand Charpennes – Tonkin reste **13,2 % en dessous**. Sur l'ensemble de la commune, la médiane a reculé de 10,4 % depuis 2022, avant de remonter de 1,5 % entre 2024 et 2025. Cette remontée ne s'est pas confirmée au premier semestre 2026 (−1,4 % sur un an)." },
      { type: "p", text: "Autrement dit, la correction de 2022-2024 n'a pas frappé partout de la même façon. Entre 2024 et 2025, six des sept quartiers analysés remontent et seul Charpennes – Tonkin recule (−1,3 %). Au premier semestre 2026, c'est presque l'inverse : cinq reculent, et Charpennes – Tonkin repart." },
      { type: "p", text: "Ces écarts disent d'où vient chaque quartier — **ils ne disent pas où il va**. Nous ne publions pas de prévision de prix : personne ne peut en produire une honnêtement à l'échelle d'un quartier." },

      { type: "h2", text: "Comment choisir son quartier à Villeurbanne, concrètement ?" },
      { type: "p", text: "La méthode tient en cinq étapes, dans cet ordre. L'erreur la plus fréquente est de commencer par le quartier : on se retrouve alors à arbitrer sur la surface ou sur l'état du bien, ce qui coûte bien plus cher qu'un changement de secteur." },
      { type: "ol", items: [
        "**Fixez d'abord la surface dont vous avez besoin**, pas le quartier : 65 m² pour un T3, 81 m² pour un T4 sont les surfaces médianes réellement vendues à Villeurbanne.",
        "**Calculez votre budget d'acquisition complet**, frais compris (7 à 8 % dans l'ancien), puis divisez-le par les médianes du tableau ci-dessus : vous obtenez la liste des quartiers réellement accessibles.",
        "**Éliminez les secteurs incompatibles avec votre quotidien** — trajet domicile-travail, école, desserte. Ce filtre-là ne se négocie pas, contrairement au prix.",
        "**Vérifiez la liquidité du quartier retenu** si vous envisagez de revendre à moyen terme : un secteur à 50 ventes par an se revend moins vite qu'un secteur à 650.",
        "**Faites estimer les biens visités au prix du quartier, pas au prix de la ville** : entre Cyprian – Les Brosses et Ferrandière, l'écart de référence atteint 43 %. Nos [repères par quartier et par typologie](/estimation-immobiliere-villeurbanne) donnent ce point de départ.",
      ] },

      { type: "h2", text: "Que ne disent pas ces chiffres ?" },
      { type: "p", text: "Ces médianes décrivent des ventes passées, pas votre futur achat. Trois limites doivent être posées clairement, parce qu'elles conditionnent l'usage que vous pouvez en faire." },
      { type: "ul", items: [
        "**Le décalage de publication.** La base DVF paraît avec du retard : 2025 est la dernière année complète, et le premier semestre 2026 n'est disponible que depuis le 12 octobre 2026. Les chiffres décrivent donc le marché tel qu'il s'est conclu, pas tel qu'il se négocie ce mois-ci.",
        "**L'absence de qualité du bien.** DVF enregistre un prix, une surface et une adresse — ni l'étage, ni l'exposition, ni l'état, ni le DPE. Or ces critères expliquent l'essentiel des écarts entre deux appartements d'un même immeuble.",
        "**L'écart intra-quartier.** Il est presque toujours supérieur à l'écart entre quartiers. Choisir le bon secteur vous fait gagner un cadrage ; choisir le bon bien dans ce secteur vous fait gagner beaucoup plus.",
      ] },
      { type: "p", text: "C'est exactement là qu'un conseiller qui visite le secteur toutes les semaines apporte ce qu'aucune base de données ne contient. Nos conseillers connaissent les immeubles, les copropriétés et les rues de chacun de ces quartiers — et savent quand un prix affiché est justifié ou non. Qui ils sont, leur poste et leur ligne directe : [notre équipe](/equipe)." },
      { type: "p", text: "Et comme ces médianes décrivent des ventes closes et non des biens disponibles, leur contrepartie concrète est le catalogue : [les biens que nous avons actuellement à la vente](/annonces) sont affichés avec leur quartier, leur surface, leur nombre de pièces et leur étiquette DPE — cette dernière étant précisément ce que DVF n'enregistre pas." },
      { type: "p", text: "Trois de ces secteurs ont leur propre page, avec le prix au m² du quartier, la surface qu'un budget y achète et ce que coûte une vente sur place : [Gratte-Ciel](/agence-immobiliere-gratte-ciel), [Charpennes – Tonkin](/agence-immobiliere-charpennes) et [Cusset – Bonnevay](/agence-immobiliere-cusset)." },
      { type: "p", text: "La commune a sa propre page, et elle traite ce que ces trois-là laissent de côté : le rôle de l'agence entre l'estimation et la signature, et ce qui change entre une agence indépendante et un réseau franchisé. C'est sur [notre agence immobilière à Villeurbanne](/agence-immobiliere-villeurbanne)." },
    ],
    faq: [
      {
        q: "Quel est le quartier le moins cher de Villeurbanne ?",
        a: "Cyprian – Les Brosses, avec un prix médian de 2 738 €/m² sur les ventes d'appartements de 2025, soit 23 % de moins que la médiane communale (3 567 €/m²). Suivent Cusset – Bonnevay (3 171 €/m²) et Buers – Croix-Luizet (3 271 €/m²).",
      },
      {
        q: "Dans quel quartier de Villeurbanne les prix baissent-ils en 2026 ?",
        a: "À Buers – Croix-Luizet surtout : 3 041 €/m² au premier semestre 2026 contre 3 333 €/m² un an plus tôt, soit −8,8 %, en partie parce que les biens vendus ne sont pas les mêmes (144 ventes contre 89). Cusset – Bonnevay (−1,3 %), Gratte-Ciel (−1,0 %), Ferrandière – Maisons-Neuves (−0,8 %) et Perralière – Grandclément (−0,2 %) reculent légèrement. Charpennes – Tonkin (+1,6 %) et Cyprian – Les Brosses (+0,4 %) progressent.",
      },
      {
        q: "Quelle surface achète-t-on avec 250 000 € à Villeurbanne ?",
        a: "Environ 64 à 65 m² dans les quartiers les plus chers (Ferrandière – Maisons-Neuves, Gratte-Ciel – Dedieu – Charmettes), 71 m² à Charpennes – Tonkin et jusqu'à 91 m² à Cyprian – Les Brosses. Ces surfaces sont calculées au prix médian au m² de 2025 et s'entendent hors frais d'acquisition, qui représentent 7 à 8 % du prix dans l'ancien.",
      },
      {
        q: "Quel quartier de Villeurbanne choisir pour un investissement locatif ?",
        a: "Le rendement brut moyen d'un appartement à Villeurbanne est d'environ 4,9 % (loyer médian de 14,6 €/m² hors charges rapporté au prix médian de 3 567 €/m²). Par quartier, à loyer communal constant, il va de 4,47 % à Ferrandière – Maisons-Neuves à 6,40 % à Cyprian – Les Brosses : le détail et ses limites sont dans notre article sur la rentabilité locative à Villeurbanne. Il n'existe pas de loyer de référence public à la maille du quartier, donc ces écarts sont des écarts de prix, pas de loyer. Charpennes – Tonkin et Buers – Croix-Luizet bordent le campus de la Doua, ce qui soutient la demande locative sur les petites surfaces.",
      },
      {
        q: "Dans quel quartier de Villeurbanne se vend-il le plus d'appartements ?",
        a: "Gratte-Ciel – Dedieu – Charmettes, avec 655 ventes d'appartements en 2025, loin devant Perralière – Grandclément (330), Buers – Croix-Luizet (223), Cusset – Bonnevay (213), Charpennes – Tonkin (200), Ferrandière – Maisons-Neuves (187) et Cyprian – Les Brosses (53). Un quartier où il se vend beaucoup de biens est aussi un quartier où il est plus facile de revendre.",
      },
      {
        q: "D'où viennent ces prix par quartier de Villeurbanne ?",
        a: "De la base DVF (demandes de valeurs foncières) publiée par l'État sur data.gouv.fr, qui recense le prix réel de chaque vente enregistrée par les notaires. Markus Immobilier calcule les médianes 2025 en écartant les ventes de lots multiples et les valeurs aberrantes, puis rattache chaque vente à son quartier via les contours officiels de la Métropole de Lyon. Extraction du 7 septembre 2026. Les médianes du premier semestre 2026 viennent du fichier brut de la DGFiP publié le 12 octobre 2026 (extraction du 4 novembre 2026).",
      },
    ],
  },
  {
    slug: "estimation-en-ligne-ou-agence",
    title:
      "Estimation en ligne ou agence : laquelle est fiable ? (mesuré sur 1 875 ventes)",
    metaDescription:
      "Une estimation en ligne suffit-elle ? Sur les 1 875 ventes d'appartements de 2025 à Villeurbanne, le prix au m² du quartier tombe à moins de 10 % du prix réel dans 36 % des cas.",
    h1: "Estimation en ligne ou par une agence : laquelle est vraiment fiable ?",
    excerpt:
      "Mesuré sur les 1 875 ventes d'appartements de 2025 à Villeurbanne : le prix médian du quartier appliqué à la surface tombe à moins de 10 % du prix réellement payé dans 36 % des cas seulement.",
    date: "2026-06-09",
    updated: "2026-09-11",
    internalHref: "/estimation",
    internalLabel: "Lancer mon estimation gratuite en ligne",
    blocks: [
      { type: "p", text: "Une estimation en ligne donne une base chiffrée en deux minutes, mais elle ne suffit pas à fixer un prix de mise en vente. Nous l'avons mesuré sur les 1 875 ventes d'appartements enregistrées à Villeurbanne en 2025 : appliquer le prix médian du quartier à la surface du bien tombe à moins de 10 % du prix réellement payé dans **36 % des cas seulement**, avec une erreur médiane de 15,5 %. Voici ce que cet écart représente en euros, quartier par quartier, et à quel moment la visite d'un professionnel devient indispensable." },

      { type: "h2", text: "Une estimation immobilière en ligne est-elle fiable ?" },
      { type: "p", text: "Une estimation en ligne est fiable pour donner un ordre de grandeur, pas pour fixer un prix de vente. À Villeurbanne, le prix médian du quartier multiplié par la surface s'écarte de plus de 10 % du prix réellement payé dans près de deux ventes sur trois. C'est un point de départ chiffré, que la visite vient ensuite corriger — pas un verdict." },
      { type: "p", text: "Le test est simple : pour chacune des 1 875 ventes d'appartements de 2025, nous avons calculé le prix qu'aurait donné la méthode de base de toute estimation automatique — prix médian du quartier × surface — puis comparé au prix réellement payé, celui enregistré chez le notaire." },
      { type: "ul", items: [
        "**18 % des ventes** tombent à moins de 5 % du prix réel ;",
        "**36 %** à moins de 10 % ;",
        "**62 %** à moins de 20 % ;",
        "l'erreur médiane est de **15,5 %**.",
      ] },
      { type: "p", text: "Point important : connaître le quartier n'apporte que peu. En remplaçant la médiane du quartier par celle de la commune entière, on passe de 36 % à 31 % de ventes estimées à moins de 10 % près. Autrement dit, **l'essentiel de l'écart ne vient pas de la localisation**, mais de tout ce qu'un fichier de ventes ne contient pas." },

      { type: "h2", text: "De combien le prix au m² varie-t-il à l'intérieur d'un même quartier ?" },
      { type: "p", text: "Beaucoup plus qu'on ne l'imagine. À Villeurbanne, la moitié centrale des ventes d'appartements de 2025 s'est conclue entre 2 954 et 4 173 €/m², autour d'une médiane de 3 567 €/m². Sur un appartement de 62 m² — la surface médiane vendue dans la commune — cet écart représente près de **76 000 €**." },
      { type: "p", text: "Il ne s'agit pas des extrêmes : un quart des ventes s'est fait sous 2 954 €/m², un quart au-dessus de 4 173 €/m². En élargissant à 80 % des ventes, le haut de la fourchette atteint presque le double du bas : 2 489 €/m² contre 4 770 €/m²." },
      {
        type: "table",
        caption: "Dispersion des prix au m² à l'intérieur de chaque quartier — ventes d'appartements 2025",
        source: "Calcul Markus Immobilier sur la base DVF (data.gouv.fr / Etalab), croisée avec les contours de quartiers de la Métropole de Lyon. Extraction du 11 septembre 2026. « Moitié centrale » = de 25 % à 75 % des ventes, la médiane du quartier étant inchangée par rapport à nos chiffres publiés le 7 septembre 2026.",
        headers: ["Quartier", "Médiane 2025", "Moitié centrale des ventes", "Écart, sur la surface médiane du quartier", "Ventes"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 923 €/m²", "3 282 – 4 404 €/m²", "≈ 73 000 € (65 m²)", "187"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 846 €/m²", "3 333 – 4 329 €/m²", "≈ 63 000 € (63 m²)", "655"],
          ["Charpennes – Tonkin", "3 524 €/m²", "2 894 – 4 217 €/m²", "≈ 73 000 € (55 m²)", "200"],
          ["Perralière – Grandclément", "3 375 €/m²", "2 879 – 3 845 €/m²", "≈ 58 000 € (60 m²)", "330"],
          ["Buers – Croix-Luizet", "3 271 €/m²", "2 738 – 4 089 €/m²", "≈ 76 000 € (56 m²)", "223"],
          ["Cusset – Bonnevay", "3 171 €/m²", "2 671 – 3 839 €/m²", "≈ 75 000 € (64 m²)", "213"],
          ["Cyprian – Les Brosses", "2 738 €/m²", "2 214 – 3 333 €/m²", "≈ 78 000 € (70 m²)", "53"],
          ["Villeurbanne (ensemble)", "3 567 €/m²", "2 954 – 4 173 €/m²", "≈ 76 000 € (62 m²)", "1 875"],
        ],
      },
      { type: "p", text: "Le détail des médianes et leur évolution depuis 2022 sont dans notre article [prix au m² à Villeurbanne, quartier par quartier](/blog/prix-immobilier-villeurbanne-2026)." },

      { type: "h2", text: "Dans quels quartiers de Villeurbanne l'estimation en ligne est-elle la plus juste ?" },
      { type: "p", text: "À Gratte-Ciel – Dedieu – Charmettes, le prix médian du quartier appliqué à la surface tombe à moins de 10 % du prix réel dans 42 % des ventes de 2025. À Buers – Croix-Luizet et à Cyprian – Les Brosses, ce n'est le cas que dans 25 % des ventes. Un même outil est donc nettement plus précis dans un quartier au bâti homogène que dans un quartier disparate." },
      { type: "ul", items: [
        "**Gratte-Ciel – Dedieu – Charmettes** : fourchette la plus resserrée (26 % de la médiane), 42 % des ventes estimées à moins de 10 % près — c'est aussi le quartier le plus actif, avec 655 ventes en 2025 ;",
        "**Ferrandière – Maisons-Neuves** et **Perralière – Grandclément** : fourchette de 29 %, 35 à 37 % des ventes à moins de 10 % près ;",
        "**Cusset – Bonnevay** : fourchette de 37 %, 33 % des ventes ;",
        "**Charpennes – Tonkin** : fourchette de 38 %, 28 % des ventes ;",
        "**Buers – Croix-Luizet** et **Cyprian – Les Brosses** : les plus dispersés (41 %), 25 % des ventes seulement.",
      ] },
      { type: "p", text: "La lecture est mécanique : un quartier dont le parc mêle petites copropriétés anciennes, immeubles récents et biens à rénover produit des prix au m² plus dispersés, donc une estimation automatique moins sûre. Si votre bien se trouve à Buers ou à Cyprian – Les Brosses, la fourchette en ligne doit être considérée comme une simple mise en route." },
      { type: "p", text: "Pour trois des quartiers cités ici, nous publions une page de marché dédiée qui reprend le prix médian, le nombre de ventes et la surface accessible par budget : [Gratte-Ciel](/agence-immobiliere-gratte-ciel), celui où la fourchette est la plus resserrée, [Charpennes](/agence-immobiliere-charpennes) et [Cusset](/agence-immobiliere-cusset)." },
      { type: "p", text: "Et quand la question devient non plus « outil ou agence » mais « laquelle », ce qui départage tient surtout au mode d'exercice : une agence indépendante fixe son barème et ses méthodes sur place, et l'interlocuteur est celui qui décide. [Ce que change une agence indépendante face à un réseau franchisé](/agence-immobiliere-villeurbanne) est détaillé sur notre page d'agence." },

      { type: "h2", text: "Pourquoi deux appartements identiques sur le papier ne se vendent-ils pas au même prix ?" },
      { type: "p", text: "Un fichier de ventes voit l'adresse, la surface et le nombre de pièces. Il ne voit ni l'étage, ni l'ascenseur, ni l'exposition, ni l'état du bien, ni le DPE, ni le montant des charges. Ces éléments-là expliquent l'essentiel de l'écart de prix entre deux logements voisins de même taille." },
      { type: "ul", items: [
        "**L'étage et l'ascenseur** : un dernier étage avec ascenseur et un rez-de-chaussée sur rue n'ont pas la même valeur, à surface identique.",
        "**L'état réel** : rénové, à rafraîchir ou à refaire entièrement.",
        "**Le DPE** : une étiquette F ou G pèse sur le prix et restreint la location. À Villeurbanne, [2 454 appartements diagnostiqués sont dans ce cas](/blog/dpe-2026-ce-qui-change).",
        "**L'exposition et le calme** : lumière du jour, vis-à-vis, bruit de la rue.",
        "**La copropriété** : montant des charges, travaux votés, état des parties communes.",
        "**Les annexes** : balcon, terrasse, cave, parking ou box.",
      ] },
      { type: "p", text: "Aucune de ces informations ne figure dans les données publiques de vente. Le détail des critères qui font le prix est développé dans notre guide [comment estimer son bien à Lyon et Villeurbanne](/blog/comment-estimer-son-bien-immobilier-lyon-villeurbanne)." },
      { type: "p", text: "De tous ces critères, l'état perçu du logement est le seul qu'un vendeur puisse retravailler à budget limité avant la mise en vente. Ce que la mise en scène d'un appartement change vraiment — l'effet est mieux établi sur le délai de vente et sur la marge de négociation que sur le prix lui-même — est repris source par source sur [notre page consacrée au home staging](/blog/home-staging-vendre-plus-cher)." },

      { type: "h2", text: "L'estimation en ligne est-elle moins précise pour un grand logement ?" },
      { type: "p", text: "Oui, et l'écart se creuse avec la surface. À Villeurbanne en 2025, la moitié centrale des ventes de T2 tient dans une fourchette de 48 000 €, contre 92 000 € pour les T4. Plus le logement est grand, plus un même pourcentage d'écart pèse lourd en euros — et plus l'état du bien compte dans le prix final." },
      {
        type: "table",
        caption: "Dispersion des prix au m² par typologie — appartements vendus à Villeurbanne en 2025",
        source: "Calcul Markus Immobilier sur la base DVF (data.gouv.fr / Etalab). Extraction du 11 septembre 2026. L'écart en euros est calculé sur la surface médiane vendue pour chaque typologie.",
        headers: ["Type", "Médiane 2025", "Moitié centrale des ventes", "Écart, sur la surface médiane", "Ventes"],
        rows: [
          ["T1", "4 000 €/m²", "3 464 – 4 724 €/m²", "≈ 38 000 € (30 m²)", "309"],
          ["T2", "3 830 €/m²", "3 268 – 4 333 €/m²", "≈ 48 000 € (45 m²)", "436"],
          ["T3", "3 494 €/m²", "2 912 – 4 059 €/m²", "≈ 75 000 € (65 m²)", "578"],
          ["T4", "3 211 €/m²", "2 696 – 3 831 €/m²", "≈ 92 000 € (81 m²)", "406"],
        ],
      },

      { type: "h2", text: "Que voit un conseiller qu'un outil ne voit pas ?" },
      { type: "p", text: "Un conseiller qui se déplace constate ce qui ne figure dans aucun fichier : la lumière réelle à l'heure de la visite, le bruit de la rue, l'état des parties communes, les travaux votés en assemblée, la qualité d'une rénovation. Il connaît aussi les biens comparables réellement vendus dans le secteur, et pas seulement les prix affichés dans les annonces." },
      { type: "p", text: "C'est l'étape qui transforme une fourchette en prix de mise en vente. Chez Markus Immobilier, elle s'appuie sur 7 ans d'expérience sur ce marché et plus de 250 biens accompagnés depuis Villeurbanne. Les conseillers qui assurent ces visites sont présentés sur [notre équipe](/equipe), avec leur poste, leur e-mail et leur ligne directe." },

      { type: "h2", text: "Faut-il faire les deux, et dans quel ordre ?" },
      { type: "p", text: "Commencez par l'estimation en ligne, puis faites-la confirmer sur place. L'outil donne une fourchette chiffrée en moins de deux minutes et évite de partir d'une idée fausse ; la visite resserre cette fourchette en un prix. L'ordre inverse vous prive du repère qui permet de vérifier ce qu'on vous annonce." },
      { type: "ol", items: [
        "**Estimation en ligne** — deux minutes, gratuite, sans engagement : vous obtenez une fourchette fondée sur les ventes réellement conclues.",
        "**Visite d'estimation** — un conseiller mesure ce que les données ne contiennent pas et resserre la fourchette.",
        "**Prix de mise en vente** — arbitré avec vous, en fonction de votre délai et du niveau de demande du moment.",
      ] },
      { type: "p", text: "Pour un bien situé dans la commune, notre page [estimation immobilière à Villeurbanne](/estimation-immobiliere-villeurbanne) détaille les deux étapes et donne des repères de prix par quartier et par typologie." },

      { type: "h2", text: "Comment ces chiffres ont-ils été calculés ?" },
      { type: "p", text: "Ces chiffres proviennent de la base DVF (demandes de valeurs foncières) publiée par l'État sur data.gouv.fr, qui recense le prix réel de chaque vente enregistrée par les notaires. Nous avons retenu les ventes d'appartements de 2025 à Villeurbanne portant sur un seul logement, écarté les valeurs aberrantes, puis rattaché chaque vente à son quartier via les contours officiels de la Métropole de Lyon. Extraction du 11 septembre 2026." },
      { type: "p", text: "Trois limites, qu'il faut connaître pour lire ces chiffres correctement :" },
      { type: "ul", items: [
        "**Le test est favorable à la méthode.** La médiane du quartier est calculée sur les ventes-là mêmes qu'elle sert à estimer. Un outil appliqué à des ventes futures, qu'il ne connaît pas encore, ne fait pas mieux.",
        "**Il porte sur la méthode « prix au m² × surface »**, socle de toute estimation automatique, et non sur un outil commercial précis : les estimateurs qui croisent d'autres critères réduisent l'écart, sans le supprimer.",
        "**DVF ignore l'étage, l'état, le DPE et les charges.** C'est précisément ce que la dispersion mesurée ci-dessus met en évidence : la part du prix que la localisation et la surface n'expliquent pas.",
      ] },
      { type: "p", text: "Les médianes par quartier utilisées ici ont été recalculées le 11 septembre 2026 et sont identiques à celles publiées le 7 septembre : les deux articles ne se contredisent pas." },
    ],
    faq: [
      {
        q: "Une estimation immobilière en ligne est-elle fiable ?",
        a: "Elle est fiable pour obtenir un ordre de grandeur, pas pour fixer un prix de mise en vente. Sur les 1 875 ventes d'appartements enregistrées à Villeurbanne en 2025, le prix médian du quartier appliqué à la surface tombe à moins de 10 % du prix réellement payé dans 36 % des cas, avec une erreur médiane de 15,5 %. C'est une base de départ chiffrée, que la visite d'un professionnel vient corriger.",
      },
      {
        q: "Quel écart peut-il y avoir entre une estimation au prix au m² et le prix de vente réel ?",
        a: "À Villeurbanne, la moitié centrale des ventes d'appartements de 2025 s'est conclue entre 2 954 et 4 173 €/m², pour une médiane de 3 567 €/m². Sur un appartement de 62 m², la surface médiane vendue dans la commune, cet écart représente près de 76 000 €. L'écart grandit avec la surface : 48 000 € sur un T2, 92 000 € sur un T4.",
      },
      {
        q: "Dans quel quartier de Villeurbanne l'estimation automatique est-elle la moins fiable ?",
        a: "À Buers – Croix-Luizet et à Cyprian – Les Brosses. Dans ces deux quartiers, le prix médian appliqué à la surface tombe à moins de 10 % du prix réel dans 25 % des ventes de 2025 seulement, contre 42 % à Gratte-Ciel – Dedieu – Charmettes. Plus le parc de logements est hétérogène, moins une estimation automatique est précise.",
      },
      {
        q: "L'estimation en ligne de Markus Immobilier est-elle gratuite ?",
        a: "Oui, elle est gratuite, prend moins de deux minutes et n'engage à rien. Elle couvre la vente, la location et le rendement locatif, et vous recevez un rapport. La visite d'estimation se programme ensuite sur rendez-vous, du lundi au samedi de 9 h à 12 h et du lundi au vendredi de 14 h à 19 h, au 04 78 37 13 67.",
      },
      {
        q: "Faut-il faire estimer son bien par plusieurs agences ?",
        a: "Comparer plusieurs avis est utile, à condition de comparer ce qui est justifié. Demandez à chaque interlocuteur sur quelles ventes réellement conclues son prix s'appuie, et à quelle date. Un prix annoncé sans référence de vente comparable n'est pas une estimation, c'est une proposition commerciale.",
      },
    ],
  },
  {
    slug: "vendre-vite-lyon",
    title: "Vendre vite à Lyon et Villeurbanne : ce que les délais publiés mesurent",
    metaDescription:
      "Les délais de vente publiés pour Lyon vont de 26 à 202 jours. Ce que chaque chiffre mesure, à quelle date, et les cinq leviers qu'un vendeur contrôle vraiment.",
    h1: "Vendre vite à Lyon et à Villeurbanne : ce que les délais de vente publiés mesurent vraiment",
    excerpt:
      "Les délais de vente publiés pour Lyon vont de 26 à 202 jours selon la source, et cet écart ne décrit pas le marché : il vient de ce que ces chiffres ne comptent pas la même chose. L'un mesure la durée de vie d'une annonce sur un portail, un autre ne dit pas ce qu'il mesure. Source par source et date par date, ce que chacun vaut — puis les cinq leviers qu'un vendeur contrôle réellement.",
    date: "2026-06-16",
    updated: "2026-11-27",
    internalHref: "/vendre",
    internalLabel: "Vendre efficacement avec Markus Immobilier",
    blocks: [
      { type: "p", text: "**Les délais de vente publiés pour Lyon vont de 26 à 202 jours selon la source consultée, et cet écart ne décrit pas un marché instable : il vient de ce que ces chiffres ne comptent pas la même chose.** L'un mesure le temps écoulé entre la mise en ligne d'une annonce et son retrait par le propriétaire. L'autre ne dit pas ce qu'il mesure. Aucun des deux ne compte le temps qui sépare une décision de vendre de la signature chez le notaire." },
      { type: "p", text: "Cette page fait l'inventaire de ces chiffres, source par source et date par date, dit ce que chacun mesure, puis sépare ce qu'un vendeur contrôle réellement de ce qui est fixé par la loi et ne se raccourcit pas. **Markus Immobilier ne publie pas de délai de vente moyen**, et la raison est donnée plus bas : aucune source publique ne permet de le calculer à l'échelle d'une commune." },

      { type: "h2", text: "Combien de temps faut-il pour vendre un appartement à Lyon ou à Villeurbanne ?" },
      { type: "p", text: "**Aucun chiffre public fiable ne répond à cette question à l'échelle de Lyon ou de Villeurbanne, et il faut le dire avant de citer le moindre délai.** Les durées que l'on trouve en ligne viennent de deux familles de sources : les portails d'annonces, qui mesurent la durée de vie d'une annonce sur leur propre site, et des articles qui publient un « délai de vente moyen » sans indiquer ce qu'ils comptent. Ni l'une ni l'autre ne mesure la durée réelle d'une vente." },
      { type: "p", text: "La base publique qui recense les ventes, DVF, enregistre la **date de signature chez le notaire** et rien d'autre : ni la date de mise en vente, ni celle du mandat, ni celle du compromis. Un délai de vente ne peut donc pas en être tiré, quelle que soit la finesse du découpage géographique retenu. C'est pour cette raison que nous ne publions pas de délai moyen villeurbannais, alors que nous calculons les prix au m² quartier par quartier à partir de cette même base." },

      { type: "h2", text: "Pourquoi les délais de vente publiés pour Lyon vont-ils de 26 à 202 jours ?" },
      { type: "p", text: "**Parce qu'ils ne mesurent pas le même événement et qu'ils n'ont pas le même âge.** Trois sources en circulation suffisent à produire l'écart : un relevé de portail d'annonces portant sur l'année 2020, un tableau de septembre 2026 publié sans méthode, et une note de presse de 2014. Les voici avec leur date et ce que chacune compte." },
      {
        type: "table",
        caption: "Les délais de vente publiés pour Lyon : ce que chaque source mesure",
        source: "Pages relevées le 27 novembre 2026. Chiffres cités tels que leurs auteurs les publient, sans recalcul de notre part.",
        headers: ["Source et date", "Chiffres publiés pour Lyon", "Ce que le chiffre mesure"],
        rows: [
          [
            "**SeLoger**, 23 février 2021 (données 2020 comparées à 2019)",
            "Studio 26 jours, T2 30, T3 33, T4 35, T5 et plus 44 — et 33 jours donnés comme la moyenne lyonnaise",
            "La durée d'affichage d'une annonce sur ses propres sites, du dépôt au retrait par le propriétaire",
          ],
          [
            "**Ymanci**, publié le 29 septembre 2026, mis à jour le 21 octobre 2026",
            "Appartements, septembre 2026 : studio 65 jours, 2 pièces 63, 3 pièces 70, 4 pièces 65, 5 pièces 80, 6 pièces 91, 7 pièces et plus 202",
            "Non précisé : ni les événements comptés, ni l'échantillon",
          ],
          [
            "**FNAIM**, note de revue de presse du 15 avril 2014",
            "127 jours pour une vente classique",
            "Non précisé : ni méthode, ni taille d'échantillon",
          ],
        ],
      },
      { type: "p", text: "Un quatrième chiffre circule dans la même famille, et il vient de la première de ces sources : le même article de SeLoger conclut qu'« il faut en moyenne 64 jours pour vendre un bien immobilier en France », soit presque le double de son propre chiffre lyonnais, sans que la différence de méthode entre les deux soit expliquée." },

      { type: "h2", text: "Que mesure exactement le « délai de vente » d'un portail d'annonces ?" },
      { type: "p", text: "**La durée de vie d'une annonce sur ce portail, et rien de plus.** SeLoger l'écrit lui-même : le délai qu'il publie est celui qui s'écoule « entre le moment où une annonce immobilière est publiée sur nos sites, et celui où le propriétaire du bien proposé à la vente la retire ». C'est une mesure honnête de ce qu'elle mesure — mais ce n'est pas la durée d'une vente." },
      { type: "p", text: "Trois décalages séparent les deux, et aucun n'est un reproche fait à la donnée. Le compteur s'arrête le jour où le propriétaire retire son annonce, c'est-à-dire le plus souvent à l'acceptation d'une offre, soit deux à trois mois avant la signature de l'acte. Il s'arrête aussi quand le propriétaire renonce, change d'agence ou met finalement son bien en location : ces cas sortent du calcul par le même geste qu'une vente réussie. Et il ne démarre qu'à la mise en ligne, donc après l'estimation, le mandat, les diagnostics et les photos." },
      { type: "p", text: "Autrement dit, « 33 jours à Lyon » décrit la durée moyenne d'affichage d'une annonce sur un site, en 2020. Le chiffre n'est pas faux : c'est son étiquette qui l'est." },

      { type: "h2", text: "Peut-on se fier à un délai de vente publié sans méthode ?" },
      { type: "p", text: "**Non, et il existe un contrôle qui prend trente secondes : regarder si les chiffres d'un même tableau sont cohérents entre eux.** Quand une série de délais saute dans tous les sens d'une catégorie à la suivante, c'est que chaque case repose sur trop peu de ventes pour vouloir dire quelque chose." },
      { type: "p", text: "Le tableau de septembre 2026 cité plus haut en donne l'exemple dans sa partie maisons : 180 jours pour un 2 pièces, puis 29 jours pour un 3 pièces, 94 pour un 4 pièces et 72 pour un 7 pièces et plus. Du côté des appartements, le 7 pièces et plus ressort à 202 jours. Des biens de ce type se comptent en quelques ventes par mois sur une ville : une seule vente lente déplace alors la moyenne de plusieurs semaines. La série ne décrit pas un marché, elle décrit son échantillon." },
      { type: "p", text: "Le même test disqualifie les chiffres anciens. La note FNAIM du 15 avril 2014 qui avance « 127 jours » pour une vente classique ne publie ni méthode ni échantillon, et elle a aujourd'hui douze ans : nous la citons sur notre page consacrée au [home staging](/blog/home-staging-vendre-plus-cher), précisément pour expliquer pourquoi elle ne peut pas servir de référence. Ce qui est mieux établi sur ce point, c'est un sens d'effet et non une durée : le rapport 2025 de la National Association of Realtors indique que 49 % des agents de vendeurs constatent une réduction du délai de vente après mise en scène du logement." },

      { type: "h2", text: "Qu'est-ce qu'un vendeur contrôle réellement sur la durée de sa vente ?" },
      { type: "p", text: "**Les cinq leviers qu'un vendeur contrôle sur la durée de sa vente** se jouent presque tous avant la première visite, et ils se présentent dans cet ordre :" },
      {
        type: "steps",
        name: "Les cinq leviers qu'un vendeur contrôle sur la durée de sa vente",
        items: [
          {
            name: "Fixer le prix sur les ventes signées du quartier, pas sur une moyenne de ville",
            text: "C'est le levier dont l'effet est le plus direct et le seul que nous puissions mesurer sur nos propres données. Un prix calé sur la médiane communale est hors marché dans la plupart des quartiers villeurbannais, parce que l'écart entre quartiers dépasse celui que la plupart des vendeurs imaginent. Le point de départ chiffré est [publié quartier par quartier](/estimation-immobiliere-villeurbanne).",
          },
          {
            name: "Faire établir le diagnostic de performance énergétique avant la mise en ligne",
            text: "C'est le seul document dont la loi fixe la date : il doit être tenu à la disposition de tout candidat acquéreur dès que le bien est offert à la vente. Un bien mis en ligne sans DPE disponible n'est donc pas seulement mal préparé, et son étiquette doit de surcroît figurer dans l'annonce elle-même.",
          },
          {
            name: "Demander les documents de copropriété au syndic dès la signature du mandat",
            text: "Ils sont attendus au plus tard à la signature de la promesse, et plusieurs dépendent du syndic et de ses propres délais. Les réclamer après avoir accepté une offre est l'une des causes les plus ordinaires de report de signature.",
          },
          {
            name: "Soigner la première photographie et la présentation du logement",
            text: "La première photographie est ce qui décide si une annonce est ouverte, et elle est donc le seul élément vu par tous les acheteurs. Un logement rangé, éclairé et neutre laisse l'acheteur se projeter, ce qui est précisément l'effet documenté de la mise en scène sur le délai, à défaut de l'être sur le prix.",
          },
          {
            name: "Rester joignable et ouvrir des créneaux de visite larges",
            text: "Les acheteurs sérieux d'un secteur tendu visitent plusieurs biens dans la même semaine, et un créneau refusé est rarement redemandé. Une disponibilité de visite étroite allonge la durée d'affichage sans jamais apparaître comme une cause dans les statistiques publiées.",
          },
        ],
      },

      { type: "h2", text: "Le prix est-il vraiment le premier levier ?" },
      { type: "p", text: "**Oui, et c'est le seul dont nous ayons mesuré l'effet sur nos propres données.** Appliquer le prix médian d'un quartier à la surface d'un bien tombe à moins de 10 % du prix réellement payé dans **36 % des cas seulement**, avec une erreur médiane de **15,5 %** : mesuré sur les **1 875 ventes d'appartements** enregistrées à Villeurbanne en 2025. Un prix posé « au m² du quartier » se trompe donc près de deux fois sur trois, dans un sens comme dans l'autre." },
      { type: "p", text: "La dispersion géographique pousse dans le même sens. La médiane communale est de **3 567 €/m²**, mais elle va de **2 738 €/m²** à Cyprian – Les Brosses à **3 923 €/m²** à Ferrandière – Maisons-Neuves : un prix calé sur la moyenne de la ville est donc faux presque partout. Le détail est publié [quartier par quartier](/blog/prix-immobilier-villeurbanne-2026), et la mesure de l'écart dans [estimation en ligne ou en agence](/blog/estimation-en-ligne-ou-agence)." },
      { type: "p", text: "L'erreur inverse est la plus coûteuse en temps : surévaluer « pour avoir de la marge ». Le bien reste affiché, perd l'attention des acheteurs déjà inscrits en alerte sur son secteur, puis se vend après plusieurs baisses successives — souvent plus bas qu'un prix juste dès le départ. Aucune source publique ne chiffre ce mécanisme à Lyon, et nous ne le chiffrerons pas davantage : il se constate sur un mandat, pas dans une statistique." },

      { type: "h2", text: "Quels documents faut-il réunir avant la mise en vente pour ne pas perdre de temps ?" },
      { type: "p", text: "**Le diagnostic de performance énergétique est le seul dont la loi fixe la date d'exigibilité : il doit être tenu à la disposition de tout candidat acquéreur dès que le bien est offert à la vente**, selon l'article L126-28 du code de la construction et de l'habitation. Ce n'est donc pas une formalité à régler pendant la commercialisation, mais une condition de la mise en vente elle-même." },
      { type: "p", text: "Les documents et informations de copropriété, eux, sont attendus au plus tard à la signature de la promesse : les sept blocs de l'article L721-2 du même code. Les réunir après avoir accepté une offre est l'une des causes les plus fréquentes de report de signature, parce que plusieurs d'entre eux dépendent du syndic. La liste complète et l'effet de deux de ces blocs sur le délai de rétractation sont détaillés dans [compromis de vente : les délais réels](/blog/compromis-de-vente-delais), et l'ordre complet de la vente dans [les 7 étapes pour vendre un appartement](/blog/vendre-appartement-lyon-etapes)." },

      { type: "h2", text: "Une fois l'offre acceptée, peut-on encore accélérer la vente ?" },
      { type: "p", text: "**Très peu, parce que la seconde moitié du calendrier est faite de délais qui ne se négocient pas.** Trois d'entre eux expliquent presque à eux seuls les deux à trois mois qui séparent le compromis de l'acte authentique : les **10 jours** de rétractation de l'acquéreur, le **mois minimum** de la condition suspensive de prêt, et les **deux mois** du droit de préemption urbain — à Villeurbanne tenu par la Métropole de Lyon et non par la Ville." },
      { type: "p", text: "Ces trois délais, leur point de départ exact et les frais à provisionner sont détaillés dans [le calendrier et le budget réels d'un achat](/blog/achat-immobilier-lyon-checklist). Ils ont une conséquence directe sur la question de cette page : même une vente « rapide » au sens des portails d'annonces se signe rarement avant trois mois, parce que le compteur de l'annonce s'arrête là où celui du notaire démarre." },

      { type: "h2", text: "Que faut-il demander à une agence au sujet des délais ?" },
      { type: "p", text: "**Trois questions, et elles portent sur ses propres mandats, pas sur des moyennes de marché.** Combien de temps s'est écoulé, sur ses dernières ventes du quartier, entre la signature du mandat et le compromis ? Quel écart entre le prix affiché au départ et le prix finalement signé ? Et combien de biens a-t-elle retirés de la vente sans les vendre ?" },
      { type: "p", text: "Une agence qui suit ses mandats sait répondre à ces trois questions ; aucune moyenne nationale ne les remplace. C'est aussi pourquoi cette page ne vous sert pas de chiffre : nous préférons vous dire ce qui est mesurable plutôt qu'un délai que personne ne sait calculer. Pour un bien villeurbannais, [faisons le point ensemble](/vendre)." },
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour vendre un appartement à Lyon ?",
        a: "Aucune source publique ne permet de le dire à l'échelle de Lyon ou de Villeurbanne. Les délais que l'on trouve en ligne mesurent autre chose : soit la durée de vie d'une annonce sur un portail, soit un « délai de vente moyen » publié sans méthode. La base DVF, qui recense les ventes, n'enregistre que la date de signature chez le notaire, jamais la date de mise en vente.",
      },
      {
        q: "Que signifie le chiffre de 33 jours pour vendre à Lyon ?",
        a: "C'est un chiffre de SeLoger, publié le 23 février 2021 sur des données 2020, et il mesure le temps écoulé « entre le moment où une annonce immobilière est publiée sur nos sites, et celui où le propriétaire du bien proposé à la vente la retire ». Il s'arrête donc à l'acceptation d'une offre, soit deux à trois mois avant la signature de l'acte, et il compte de la même façon les annonces retirées sans vente.",
      },
      {
        q: "Pourquoi les délais de vente publiés pour Lyon vont-ils de 26 à 202 jours ?",
        a: "Parce qu'ils ne comptent pas le même événement et n'ont pas le même âge. SeLoger publie 26 à 44 jours selon la typologie sur des données 2020, en mesurant la durée d'affichage d'une annonce. Un tableau publié le 29 septembre 2026 et mis à jour le 21 octobre 2026 donne 63 à 202 jours pour les appartements lyonnais, sans préciser ni ce qu'il compte ni son échantillon. Une note FNAIM du 15 avril 2014 avance 127 jours, également sans méthode.",
      },
      {
        q: "Un délai de vente publié sans méthode est-il utilisable ?",
        a: "Non, et un contrôle rapide suffit à le voir : si les chiffres d'un même tableau sautent dans tous les sens d'une catégorie à la suivante, chaque case repose sur trop peu de ventes. Le tableau de septembre 2026 cité sur cette page donne 180 jours pour une maison de 2 pièces et 29 jours pour une maison de 3 pièces : une seule vente lente déplace une telle moyenne de plusieurs semaines.",
      },
      {
        q: "Quel est le premier levier pour vendre plus vite ?",
        a: "Le prix, et c'est le seul dont nous ayons mesuré l'effet sur nos propres données. Appliquer le prix médian du quartier à la surface d'un bien tombe à moins de 10 % du prix réellement payé dans 36 % des cas seulement, avec une erreur médiane de 15,5 %, mesuré sur les 1 875 ventes d'appartements enregistrées à Villeurbanne en 2025.",
      },
      {
        q: "Quels documents faut-il avoir avant de mettre son annonce en ligne ?",
        a: "Le diagnostic de performance énergétique au minimum : l'article L126-28 du code de la construction et de l'habitation impose de le tenir à la disposition de tout candidat acquéreur dès que le bien est offert à la vente, et son étiquette doit figurer dans l'annonce. Les documents de copropriété de l'article L721-2 sont attendus plus tard, au plus tard à la signature de la promesse, mais plusieurs dépendent du syndic : il vaut mieux les demander dès la signature du mandat.",
      },
      {
        q: "Peut-on raccourcir le délai entre le compromis et la signature chez le notaire ?",
        a: "Très peu. Trois délais ne se négocient pas et expliquent presque à eux seuls les deux à trois mois habituels : les 10 jours de rétractation de l'acquéreur, le mois minimum de la condition suspensive de prêt, et les deux mois du droit de préemption urbain, qui à Villeurbanne est tenu par la Métropole de Lyon et non par la Ville.",
      },
    ],
  },
  {
    slug: "achat-immobilier-lyon-checklist",
    title: "Calendrier d'un achat immobilier à Villeurbanne",
    metaDescription:
      "Trois délais ne se négocient pas dans un achat villeurbannais : 10 jours de rétractation, un mois de condition de prêt, deux mois de préemption tenue par la Métropole. Le calendrier et les frais à provisionner, quartier par quartier.",
    h1: "Calendrier d'un achat immobilier à Villeurbanne, de l'offre aux clés",
    excerpt:
      "De l'offre acceptée aux clés, comptez le plus souvent deux à trois mois — et trois délais, eux, ne se raccourcissent pas : les 10 jours de rétractation, le mois minimum de la condition suspensive de prêt, et les deux mois du droit de préemption urbain, qui à Villeurbanne est tenu par la Métropole de Lyon et non par la Ville. Avec les frais à provisionner en plus du prix, calculés quartier par quartier.",
    date: "2026-06-23",
    updated: "2026-11-21",
    internalHref: "/acheter",
    internalLabel: "Voir nos biens et être accompagné",
    blocks: [
      { type: "p", text: "**Entre une offre acceptée et la remise des clés, comptez le plus souvent deux à trois mois à Villeurbanne — et aucun texte n'impose cette durée : ce sont les parties qui la fixent.** Ce qui ne se négocie pas, en revanche, ce sont trois délais incompressibles qui expliquent presque à eux seuls le calendrier d'un achat : les **10 jours** de rétractation de l'acquéreur, le **mois minimum** de la condition suspensive de prêt, et les **deux mois** du droit de préemption urbain à compter de la déclaration d'intention d'aliéner." },
      { type: "p", text: "Ce troisième délai est la particularité villeurbannaise que les pages nationales ignorent : à Villeurbanne, le droit de préemption urbain n'est pas tenu par la Ville mais par la **Métropole de Lyon**, et une simple demande de pièces complémentaires peut le suspendre — il a atteint **quatre mois** sur un dossier villeurbannais de 2022 dont l'arrêté est public." },
      { type: "p", text: "Cette page donne l'ordre des étapes, le délai attaché à chacune, les documents que le vendeur doit vous avoir remis et à quelle date au plus tard, et la somme à provisionner en plus du prix — calculée sur les prix réellement signés dans les sept quartiers de la commune. Elle ne traite pas la visite elle-même, qui a sa propre page : [les 15 questions à poser lors d'une visite](/blog/questions-a-poser-visite)." },

      { type: "h2", text: "Combien de temps faut-il pour acheter un appartement à Villeurbanne, de l'offre aux clés ?" },
      { type: "p", text: "**Le plus souvent deux à trois mois entre la signature du compromis et celle de l'acte authentique, auxquels s'ajoutent les quelques jours à quelques semaines qui séparent votre offre du compromis.** Aucune durée légale ne s'impose dans le Rhône : la fiche service-public.gouv.fr F2965 indique que « les parties fixent librement ce délai ». Seule l'Alsace-Moselle connaît un plafond légal, de six mois." },
      { type: "p", text: "Cette fourchette n'est donc pas une règle mais une pratique, et elle s'explique par l'addition de trois contraintes qui se déroulent en partie en parallèle : l'instruction de votre prêt, les vérifications du notaire, et la purge du droit de préemption. Le détail de ce qui se passe pendant cette période, délai par délai, est sur [compromis de vente : les délais réels](/blog/compromis-de-vente-delais)." },

      { type: "h2", text: "Quels sont les trois délais qu'on ne peut pas raccourcir ?" },
      { type: "p", text: "**Les 10 jours de rétractation de l'acquéreur, le mois minimum de la condition suspensive de prêt, et les deux mois du droit de préemption urbain.** Les deux premiers vous protègent, le troisième ne dépend ni de vous ni du vendeur. Tout le reste du calendrier — la date de l'offre, celle du compromis, celle de l'acte — se négocie." },
      {
        type: "table",
        caption: "Les trois délais incompressibles d'un achat villeurbannais",
        source:
          "Rétractation : article L271-1 du code de la construction et de l'habitation. Condition suspensive de prêt : article L313-41 du code de la consommation, en vigueur depuis le 1er juillet 2016 — la condition ne peut pas être ouverte moins d'un mois à compter de la signature de l'acte. Droit de préemption urbain : délibération du Conseil de la Métropole de Lyon n° 2019-3507 du 13 mai 2019 instituant le droit de préemption urbain sur les zones urbaines et à urbaniser du PLU-H, opposable aux tiers depuis le 18 juin 2019 ; durée portée à quatre mois dans l'arrêté n° 2022-08-01-R-0631 du 1er août 2022 de la Métropole de Lyon, recueil des actes administratifs.",
        headers: ["Délai", "Durée", "Point de départ", "Qui le tient"],
        rows: [
          ["Rétractation de l'acquéreur", "10 jours", "Lendemain de la notification du compromis", "Vous, seul"],
          ["Condition suspensive de prêt", "1 mois au minimum", "Signature du compromis", "La loi, quoi que prévoie le compromis"],
          ["Droit de préemption urbain", "2 mois, suspendables", "Réception de la déclaration d'intention d'aliéner", "La Métropole de Lyon"],
        ],
      },
      { type: "p", text: "Le deuxième mérite une précision qui surprend souvent : le mois en question n'est pas un délai d'instruction bancaire, c'est un **plancher imposé au compromis lui-même**. Dès que le compromis indique que le prix est payé, même partiellement, à l'aide d'un prêt, la vente est conclue sous condition suspensive de son obtention — et l'article L313-41 du code de la consommation interdit d'ouvrir cette condition moins d'un mois à compter de la signature de l'acte. Un compromis qui vous laisserait trois semaines pour obtenir votre prêt serait donc irrégulier sur ce point." },
      { type: "p", text: "Le troisième, lui, est le seul des trois qu'aucune des pages nationales sur le sujet ne rattache à votre commune. C'est l'objet du paragraphe suivant." },

      { type: "h2", text: "Pourquoi le droit de préemption de Villeurbanne est-il tenu par la Métropole de Lyon et pas par la mairie ?" },
      { type: "p", text: "**Parce que le droit de préemption urbain a été institué non par la Ville de Villeurbanne mais par le Conseil de la Métropole de Lyon, par sa délibération n° 2019-3507 du 13 mai 2019 — celle qui approuve la révision du plan local d'urbanisme et de l'habitat.** Le PLU-H est opposable aux tiers depuis le 18 juin 2019, et il couvre les zones urbaines ou à urbaniser de la commune : en pratique, presque toutes les ventes villeurbannaises y sont soumises." },
      { type: "p", text: "La confusion est d'autant plus facile que la **déclaration d'intention d'aliéner se dépose bien à la mairie de Villeurbanne**, sur le formulaire Cerfa n° 10072*04. Mais le titulaire qui l'examine et qui décide de préempter est la Métropole, par arrêté de son Président. Quand un bien intéresse la Ville, elle demande à la Métropole d'exercer le droit de préemption et s'engage à le lui racheter." },
      { type: "p", text: "Ce n'est pas une mécanique théorique. L'arrêté n° 2022-08-01-R-0631 du 1er août 2022, publié au recueil des actes administratifs de la Métropole, préempte un logement de 48 m² dans une copropriété villeurbannaise : la Ville avait demandé à la Métropole d'exercer le droit par un courrier du 26 juillet 2022, et le bien était inscrit en emplacement réservé au PLU-H, près d'un groupe scolaire dont l'extension était programmée. **Un bien inscrit dans un emplacement réservé, ou voisin d'acquisitions publiques récentes, n'est pas un bien ordinaire au regard de la préemption** — et cela se vérifie parcelle par parcelle sur le PLU-H, avant de faire une offre. Le détail de la procédure, côté vendeur comme côté calendrier, est sur [les deux droits de préemption d'une vente villeurbannaise](/blog/vendre-logement-loue-droit-preemption-villeurbanne)." },
      { type: "p", text: "⚠️ **Et c'est le seul délai des trois qui peut doubler sans que personne ne soit en faute** : une demande de pièces complémentaires suspend les deux mois, ce qui les a portés à quatre sur le dossier de 2022. Si votre compromis prévoit une date d'acte à deux mois et que la DIA est suspendue, c'est la date d'acte qui bouge." },

      { type: "h2", text: "Combien faut-il provisionner en plus du prix, quartier par quartier ?" },
      { type: "p", text: "**Entre 7,49 % et 7,72 % du prix aux niveaux villeurbannais pour les deux postes qui se calculent à l'euro près, taxes et émoluments du notaire — soit 14 712 € sur le prix médian d'un appartement villeurbannais de 2025, 195 000 €.** Ces sommes ne sont pas finançables par le prêt dans la plupart des montages : elles se provisionnent en plus de l'apport." },
      { type: "p", text: "Ce tableau ne couvre que les frais d'acquisition. Le budget complet d'un achat — prix signé plutôt qu'affiché, frais, et ce que la banque ne finance pas — est posé sur [acheter un appartement à Villeurbanne](/acheter)." },
      { type: "p", text: "Ce cadrage est villeurbannais. Un acheteur qui cherche dans Lyon même part d'un autre budget, et il se lit mieux par typologie qu'au mètre carré : en 2025, le T2 médian lyonnais s'est signé 215 520 € et le T3 médian 300 000 €, ce dernier allant de 239 000 € dans le 8e à 416 000 € dans le 6e. [Le budget à prévoir par arrondissement de Lyon](/estimation-immobiliere-lyon) reprend ces repères typologie par typologie." },
      { type: "p", text: "La part fiscale est plus lourde à Villeurbanne qu'ailleurs, parce que la Métropole de Lyon a voté le demi-point de majoration ouvert par la loi de finances pour 2025 : le droit de mutation y est de **5,00 %**, contre 4,50 % pour un primo-accédant. Taxe communale et prélèvement de l'État compris, la part fiscale atteint **6,32 % du prix** pour un acheteur ordinaire et **5,81 %** pour un primo-accédant." },
      {
        type: "table",
        caption: "Taxes et émoluments à provisionner, pour 62 m² au prix médian du quartier",
        source:
          "Reprise du calcul détaillé dans notre article sur les frais de notaire : prix = médianes DVF 2025 des ventes d'appartements à Villeurbanne (data.gouv.fr / Etalab), surface médiane communale de 62 m². Taxes : taux DGFiP au 1er juin 2026, ligne « 69 Métropole de Lyon ». Émoluments : barème réglementé, tableau 5 n° 54 de l'article A. 444-91 du code de commerce, TVA 20 % comprise. Débours et contribution de sécurité immobilière non compris.",
        headers: ["Quartier", "Prix pour 62 m²", "À provisionner"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "243 226 €", "18 230 €"],
          ["Gratte-Ciel – Dedieu – Charmettes", "238 452 €", "17 883 €"],
          ["Charpennes – Tonkin", "218 488 €", "16 426 €"],
          ["Perralière – Grandclément", "209 250 €", "15 751 €"],
          ["Buers – Croix-Luizet", "202 802 €", "15 281 €"],
          ["Cusset – Bonnevay", "196 602 €", "14 829 €"],
          ["Cyprian – Les Brosses", "169 756 €", "12 871 €"],
        ],
      },
      { type: "p", text: "Deux postes manquent volontairement à ce tableau, parce qu'ils dépendent du dossier et non d'un taux public : les **débours** avancés par le notaire pour votre compte, et la **contribution de sécurité immobilière** perçue à la publication de l'acte. Ensemble, ils représentent en général quelques centaines d'euros. Le calcul complet, tranche par tranche, est sur [frais de notaire à Villeurbanne : le calcul exact](/blog/frais-de-notaire-lyon-2026)." },
      { type: "p", text: "Et un poste ne vous concerne pas, contrairement à une idée répandue : dans un achat chez nous, [les honoraires d'agence](/honoraires) sont à la charge du vendeur." },

      { type: "h2", text: "Suis-je primo-accédant au sens du taux réduit de 4,50 % ?" },
      { type: "p", text: "**Il suffit de n'avoir pas été propriétaire de sa résidence principale au cours des deux années qui précèdent l'acquisition, et de destiner le bien acheté à sa résidence principale. Il n'y a ni condition de ressources, ni obligation de souscrire un prêt à taux zéro.** L'administration l'écrit explicitement : la non-application de la hausse « n'est pas conditionnée à un niveau de ressources ou à un moyen de financement de l'acquisition » (BOFiP, BOI-ENR-DMTOI-10-20 § 107, mis à jour le 17 juin 2026)." },
      { type: "p", text: "L'écart n'est pas symbolique : à surface et quartier donnés, il va de **869 € à Cyprian – Les Brosses à 1 245 € à Ferrandière – Maisons-Neuves** sur les 62 m² du tableau ci-dessus. C'est un demi-point de droit de mutation, prélèvement de 2,37 % inclus, et c'est la seule ligne de vos frais d'acquisition sur laquelle votre situation personnelle joue." },
      { type: "p", text: "⚠️ **Ce demi-point a une date de fin inscrite dans la loi : il ne s'applique qu'aux actes passés et conventions conclues jusqu'au 31 mars 2028.** La faculté de majoration a été ouverte par la loi de finances pour 2025 et réécrite par l'article 121 de la loi n° 2026-103 du 19 février 2026 — réécriture qui n'a pas déplacé cette date de fin." },

      { type: "h2", text: "Quels documents le vendeur doit-il m'avoir remis, et à quelle date au plus tard ?" },
      { type: "p", text: "**Un seul document vous est dû dès la première visite : l'état des risques. Tous les autres documents de copropriété sont dus au plus tard à la signature de la promesse de vente.** Ce sont les deux seules échéances que la loi attache à un moment précis du parcours ; le reste se demande, mais ne s'impose pas à une date donnée." },
      { type: "p", text: "L'article L125-5 du code de l'environnement, dans sa version en vigueur depuis le 1er janvier 2025, prévoit que l'état des risques « est remis au potentiel acquéreur par le vendeur **lors de la première visite** de l'immeuble, si une telle visite a lieu ». Il doit avoir été établi depuis moins de six mois. C'est la seule obligation d'information dont le calendrier est accroché à la visite elle-même." },
      { type: "p", text: "⚠️ **Une réserve de droit, que nous préférons écrire plutôt que taire : cette remise en première visite n'est pas assortie d'une sanction expresse.** Le V de l'article L125-5, qui ouvre la résolution du contrat ou la diminution du prix, vise le I, les troisième à cinquième alinéas du I bis, le dernier alinéa du II et le IV — il ne vise pas le deuxième alinéa du I bis, celui de la première visite. L'obligation existe ; le texte n'y attache pas cette sanction-là." },
      { type: "p", text: "Pour un lot de copropriété, l'article L721-2 du code de la construction et de l'habitation, en vigueur depuis le 1er janvier 2024, liste **sept blocs de documents et d'informations** à remettre au plus tard à la date de signature de la promesse — dont deux que les acquéreurs oublient le plus souvent de réclamer : la part du **fonds de travaux** rattachée au lot (2° d) et le **plan pluriannuel de travaux** (6° et 7°)." },
      { type: "p", text: "Ce qu'il faut en faire pendant la visite, question par question, est détaillé sur [les 15 questions à poser lors d'une visite](/blog/questions-a-poser-visite) ; la lecture des [charges de copropriété](/blog/charges-copropriete) a sa propre page." },

      { type: "h2", text: "Dans quel ordre faut-il s'y prendre ?" },
      { type: "p", text: "**Dans cet ordre, et en traitant le financement avant la recherche — pas après.** Les sept étapes d'un achat immobilier à Villeurbanne tiennent dans la liste ci-dessous. Un dossier de financement cadré avant les visites est ce qui vous permet de faire une offre dans la journée sur un bien qui part vite, et de ne pas découvrir votre budget réel après avoir choisi le bien." },
      {
        type: "steps",
        name: "Les sept étapes d'un achat immobilier à Villeurbanne",
        items: [
          {
            name: "Cadrer son budget total, frais compris",
            text: "Additionnez le prix visé, les taxes et émoluments du tableau ci-dessus, et les débours. Vérifiez que les frais d'acquisition sont couverts par votre apport : ils ne sont pas finançables par le prêt dans la plupart des montages. Votre capacité d'emprunt se calcule sur la page dédiée à la capacité d'emprunt.",
          },
          {
            name: "Traduire son budget en surface, quartier par quartier",
            text: "Un même budget n'achète pas la même surface d'un bout à l'autre de la commune : la médiane du premier semestre 2026 va de 2 491 €/m² à Cyprian – Les Brosses à 3 966 €/m² à Ferrandière – Maisons-Neuves. Convertissez avant de chercher, pas après.",
          },
          {
            name: "Visiter, et repartir avec l'état des risques",
            text: "L'état des risques vous est dû dès la première visite, établi depuis moins de six mois. Relevez l'état réel du bien, le DPE, le montant des charges et les travaux votés en assemblée générale.",
          },
          {
            name: "Vérifier la parcelle au PLU-H avant d'offrir",
            text: "Un bien inscrit en emplacement réservé, ou voisin d'acquisitions publiques récentes, est plus exposé à la préemption de la Métropole. Cela se vérifie parcelle par parcelle auprès du service urbanisme, et c'est gratuit.",
          },
          {
            name: "Faire une offre écrite au juste prix",
            text: "Comparez le prix demandé à la médiane des ventes réellement signées dans le quartier, pas aux prix affichés en ligne. Une offre écrite acceptée engage les deux parties : n'en signez pas une sans avoir arrêté le montant.",
          },
          {
            name: "Signer le compromis, puis purger les délais",
            text: "Vos 10 jours de rétractation courent à partir du lendemain de la notification. Dans le même temps, le notaire dépose la déclaration d'intention d'aliéner en mairie et la Métropole dispose de deux mois, suspendables. Les sept blocs de documents de copropriété doivent vous avoir été remis au plus tard à cette signature.",
          },
          {
            name: "Obtenir le prêt, puis signer l'acte authentique",
            text: "La condition suspensive de prêt ne peut pas être ouverte moins d'un mois à compter de la signature du compromis. Une fois la préemption purgée et le financement acquis, l'acte se signe chez le notaire et les clés vous sont remises le jour même, sauf accord contraire.",
          },
        ],
      },
      { type: "p", text: "Les deux étapes qui portent le plus de risque d'erreur ont chacune leur page : [faire une offre d'achat](/blog/faire-offre-achat) pour la cinquième, et [compromis de vente : les délais réels](/blog/compromis-de-vente-delais) pour la sixième." },

      { type: "h2", text: "Si je veux emménager en septembre, quand dois-je faire mon offre ?" },
      { type: "p", text: "**En remontant depuis la date d'acte souhaitée, et en comptant deux mois de préemption qui peuvent en faire quatre, visez une offre acceptée au plus tard début mai pour un acte en septembre.** Ce calcul n'est pas une statistique : c'est l'addition des délais publiés ci-dessus, et il vaut ce que vaut l'hypothèse que la préemption ne soit pas suspendue." },
      { type: "p", text: "Le compte, étape par étape, sur une date d'acte au 15 septembre : deux à trois mois de compromis à acte font remonter le compromis à mi-juin ou mi-juillet ; les quelques jours à quelques semaines entre l'offre et le compromis font remonter l'offre à début ou mi-juin. **Si la déclaration d'intention d'aliéner est suspendue et que les deux mois deviennent quatre, il faut un mois de plus** : l'offre remonte alors à début mai." },
      { type: "p", text: "C'est la raison pratique de garder cette marge : une date d'acte calée au plus juste ne laisse aucune place à une demande de pièces complémentaires, et c'est précisément l'événement le plus probable du parcours." },

      { type: "h2", text: "Ce que cette page ne peut pas vous dire" },
      { type: "p", text: "**Combien de temps il vous faudra pour trouver le bien.** C'est la question la plus posée, et nous n'avons pas de chiffre publiable à y opposer : la base DVF enregistre la date de signature, jamais la date de mise en vente, et aucune source publique ne donne de délai de commercialisation à la maille communale. Le calendrier de cette page démarre donc à l'offre acceptée, pas au début des recherches." },
      { type: "p", text: "**Ni ce que vaut précisément le bien que vous visitez.** Les médianes par quartier détectent un prix hors marché ; elles ne tiennent compte ni de l'étage, ni de l'ascenseur, ni du balcon, ni de l'état, et DVF n'enregistre ni l'état ni le DPE. Pour situer un bien précis, voyez [les prix signés par quartier](/estimation-immobiliere-villeurbanne)." },
      { type: "p", text: "Les écarts de surface accessible d'un quartier à l'autre, à budget égal, sont détaillés sur [où acheter à Villeurbanne](/blog/ou-acheter-villeurbanne-quartiers) — et chacun des trois quartiers les plus demandés a sa page de marché : [Gratte-Ciel](/agence-immobiliere-gratte-ciel), [Charpennes](/agence-immobiliere-charpennes) et [Cusset](/agence-immobiliere-cusset)." },
      { type: "p", text: "Le niveau communal est traité à part, sur [notre agence immobilière à Villeurbanne](/agence-immobiliere-villeurbanne) : l'adresse et les horaires pour venir en parler, et ce que fait une agence entre l'estimation et la signature." },
    ],
    faq: [
      {
        q: "Combien de temps faut-il entre le compromis et l'acte de vente à Villeurbanne ?",
        a: "Le plus souvent deux à trois mois. Aucune durée légale ne s'impose dans le Rhône : la fiche service-public.gouv.fr F2965 indique que « les parties fixent librement ce délai ». Seule l'Alsace-Moselle connaît un plafond légal, de six mois. Trois délais, en revanche, ne se négocient pas : les 10 jours de rétractation de l'acquéreur, le mois minimum de la condition suspensive de prêt (article L313-41 du code de la consommation) et les deux mois du droit de préemption urbain à compter de la déclaration d'intention d'aliéner.",
      },
      {
        q: "Qui exerce le droit de préemption sur une vente à Villeurbanne, la Ville ou la Métropole ?",
        a: "La Métropole de Lyon. Le droit de préemption urbain a été institué sur les zones urbaines et à urbaniser du PLU-H par la délibération du Conseil de la Métropole de Lyon n° 2019-3507 du 13 mai 2019, et le PLU-H est opposable aux tiers depuis le 18 juin 2019. La déclaration d'intention d'aliéner se dépose bien à la mairie de Villeurbanne, sur le formulaire Cerfa n° 10072*04, mais c'est la Métropole qui l'examine et qui préempte, par arrêté de son Président.",
      },
      {
        q: "Le délai de deux mois de la préemption peut-il être plus long ?",
        a: "Oui. Une simple demande de pièces complémentaires le suspend. Il a atteint quatre mois sur un dossier villeurbannais dont l'arrêté est public : l'arrêté n° 2022-08-01-R-0631 du 1er août 2022 de la Métropole de Lyon, qui préempte un logement de 48 m² dans une copropriété de la commune. Si votre compromis prévoit une date d'acte à deux mois et que la déclaration est suspendue, c'est la date d'acte qui bouge.",
      },
      {
        q: "Combien faut-il provisionner en plus du prix pour acheter à Villeurbanne ?",
        a: "Entre 7,49 % et 7,72 % du prix aux niveaux villeurbannais pour les deux postes qui se calculent à l'euro près, taxes et émoluments du notaire, soit 14 712 € sur le prix médian d'un appartement villeurbannais de 2025 (195 000 €). Pour 62 m² au prix médian du quartier, cela va de 12 871 € à Cyprian – Les Brosses à 18 230 € à Ferrandière – Maisons-Neuves. S'y ajoutent les débours avancés par le notaire et la contribution de sécurité immobilière, en général quelques centaines d'euros, que seul le notaire peut arrêter précisément.",
      },
      {
        q: "Faut-il un prêt à taux zéro pour bénéficier du taux de 4,50 % au lieu de 5,00 % ?",
        a: "Non. Il suffit de n'avoir pas été propriétaire de sa résidence principale au cours des deux années précédant l'acquisition et de destiner le bien acheté à sa résidence principale. Il n'y a ni condition de ressources, ni obligation de souscrire un prêt à taux zéro : l'administration précise que la non-application de la hausse « n'est pas conditionnée à un niveau de ressources ou à un moyen de financement de l'acquisition » (BOFiP, BOI-ENR-DMTOI-10-20 § 107, mis à jour le 17 juin 2026). L'écart va de 869 € à 1 245 € selon le quartier, sur 62 m².",
      },
      {
        q: "Quels documents le vendeur doit-il remettre à l'acheteur, et quand ?",
        a: "L'état des risques est dû dès la première visite, établi depuis moins de six mois : l'article L125-5 du code de l'environnement, en vigueur depuis le 1er janvier 2025, prévoit qu'il « est remis au potentiel acquéreur par le vendeur lors de la première visite de l'immeuble, si une telle visite a lieu ». Pour un lot de copropriété, l'article L721-2 du code de la construction et de l'habitation, en vigueur depuis le 1er janvier 2024, liste sept blocs de documents à remettre au plus tard à la date de signature de la promesse de vente, dont la part du fonds de travaux rattachée au lot et le plan pluriannuel de travaux.",
      },
      {
        q: "Combien de temps faut-il pour trouver un bien à Villeurbanne ?",
        a: "Nous n'avons pas de chiffre publiable à opposer à cette question, et nous préférons l'écrire : la base DVF enregistre la date de signature, jamais la date de mise en vente, et aucune source publique ne donne de délai de commercialisation à la maille communale. Les calendriers de cette page démarrent donc à l'offre acceptée, pas au début des recherches.",
      },
    ],
  },
  {
    slug: "taxe-fonciere-vente-qui-paie",
    title: "Taxe foncière et vente : qui paie quoi, et combien l'acheteur rembourse",
    metaDescription:
      "Le vendeur paie la taxe foncière de toute l'année de la vente, et aucun texte n'oblige l'acheteur à en rembourser une part. La part réellement en jeu à Villeurbanne, et la clause à faire écrire.",
    h1: "Taxe foncière et vente : qui paie quoi, et ce que l'acheteur rembourse vraiment",
    excerpt:
      "Le propriétaire au 1er janvier paie la taxe foncière de l'année entière, et aucun texte n'oblige l'acheteur à lui en rembourser une part : seule une clause du compromis le fait. Sur les 1 869 ventes d'appartements enregistrées à Villeurbanne en 2025, la part en jeu atteint 47,9 % de la taxe de l'année à la date de vente médiane.",
    date: "2026-06-25",
    updated: "2026-11-10",
    internalHref: "/vendre",
    internalLabel: "Faire estimer mon bien avant de vendre",
    blocks: [
      { type: "p", text: "**Le propriétaire au 1er janvier paie la taxe foncière de toute l'année de la vente, et aucun texte n'oblige l'acheteur à lui en rembourser une part.** L'avis arrive en septembre au nom du vendeur, même si le bien a été vendu en mars, et l'administration fiscale ne tient aucun compte du changement de propriétaire en cours d'année. Le partage au prorata, que presque tous les articles sur le sujet présentent comme la règle, n'est qu'un accord privé : il n'existe que si une clause du compromis ou de l'acte le prévoit, et il n'est jamais opposable au fisc." },
      { type: "p", text: "Cette page dit qui est redevable, sur quelle année le prorata se calcule, ce que la part de l'acheteur représente réellement à Villeurbanne — nous l'avons calculée sur les 1 869 ventes d'appartements enregistrées dans la commune en 2025 — et pourquoi la clause usuelle des actes de vente a déjà dû être défendue devant la Cour de cassation." },

      { type: "h2", text: "Qui paie la taxe foncière l'année de la vente, le vendeur ou l'acheteur ?" },
      { type: "p", text: "**Le vendeur, en totalité, s'il était propriétaire au 1er janvier.** La taxe foncière est due pour l'année entière par le propriétaire au 1er janvier : c'est l'article 1415 du code général des impôts, que cite impots.gouv.fr. L'avis d'imposition est établi à son nom et il doit le payer en entier, même s'il a vendu depuis." },
      { type: "p", text: "Deux conséquences pratiques, et elles surprennent souvent. D'abord, les avis ne partent qu'en septembre : un vendeur qui signe en mars reçoit six mois plus tard un avis pour un bien qui n'est plus le sien. Ensuite, l'administration ne tient pas compte des changements de propriétaire en cours d'année — il n'y a ni avis coupé en deux, ni dégrèvement à demander, ni démarche à faire de ce côté." },
      { type: "p", text: "À ne pas confondre avec les [frais de notaire](/blog/frais-de-notaire-lyon-2026), qui sont eux à la charge de l'acheteur et réglés le jour de l'acte : la taxe foncière, elle, est déjà établie au nom du vendeur quand la vente se signe." },
      { type: "p", text: "📌 **La taxe foncière n'est pas la seule somme qui, le jour de l'acte, se partage par un accord et non par la loi.** Les [charges de copropriété](/blog/charges-copropriete) obéissent à la même logique mais pas à la même règle : ce n'est pas la photographie du 1er janvier qui décide, c'est la date à laquelle la somme devient exigible ou est appelée. Le point commun est ailleurs, et il est le plus important des deux : dans un cas comme dans l'autre, l'accord des parties ne vaut qu'entre elles. Il n'est opposable ni à l'administration fiscale, ni au syndic." },

      { type: "h2", text: "L'acheteur est-il obligé de rembourser une partie de la taxe foncière ?" },
      { type: "p", text: "**Non. Aucun texte ne l'y oblige.** Le remboursement au prorata n'existe que s'il est écrit dans le compromis ou dans l'acte de vente : c'est un accord entre les deux parties, pas une règle fiscale. S'il n'y a pas de clause, l'acheteur ne doit rien et le vendeur paie seul l'année entière." },
      { type: "p", text: "Et cet accord ne change rien pour l'administration. impots.gouv.fr est explicite : il « ne concerne pas l'administration fiscale ». Si l'acheteur ne verse pas sa part, le vendeur reste le seul redevable de l'impôt et n'a qu'un recours civil contre lui. C'est précisément pour cela que la somme se règle le jour de l'acte, chez le notaire, et non en septembre quand l'avis arrive." },
      { type: "p", text: "Cette nuance vaut la peine d'être retenue avant de signer un [compromis de vente](/blog/compromis-de-vente-delais) : ce qui n'y figure pas ne se rattrape pas ensuite auprès du fisc." },

      { type: "h2", text: "Quelle part de la taxe foncière l'acheteur rembourse-t-il, concrètement ?" },
      { type: "p", text: "**À Villeurbanne, environ la moitié de la taxe de l'année.** La date de vente médiane des appartements villeurbannais est le 9 juillet : à cette date, il reste 175 jours jusqu'au 31 décembre, soit **47,9 %** de la taxe de l'année à la charge de l'acheteur. Mais la dispersion est énorme, et c'est ce qui rend la clause importante : dans **23,1 %** des ventes, l'acheteur supporte plus des trois quarts de la taxe de l'année." },
      { type: "p", text: "Nous avons calculé cette part sur les ventes réellement enregistrées dans la commune, pas sur une moyenne nationale : **1 869 ventes d'appartements à Villeurbanne en 2025**, base DVF. Premier quartile **25,2 %**, médiane **47,9 %**, troisième quartile **72,3 %**. Tout dépend du mois de signature, et de rien d'autre — ni du prix, ni du quartier, ni du type de bien." },
      {
        type: "table",
        caption: "Part de la taxe foncière de l'année revenant à l'acheteur selon le mois de la vente — appartements, Villeurbanne, 2025",
        source: "Dates de mutation : base DVF (Etalab / data.gouv.fr), fichier de la commune 69266, millésime 2025, extraction du 10 novembre 2026 — 1 869 ventes d'appartements (une seule ligne bâtie par mutation, surface ≥ 10 m², prix au m² entre 800 et 12 000 €). Part de l'acheteur calculée selon la convention de service-public.gouv.fr : jours restants jusqu'au 31 décembre divisés par 365, le jour de la vente n'étant pas compté. Colonnes « Jours restants » et « Part à la charge de l'acheteur » calculées pour une vente signée le 15 du mois.",
        headers: ["Mois de la vente", "Ventes 2025", "Part des ventes", "Jours restants", "Part à la charge de l'acheteur"],
        rows: [
          ["Janvier", "127", "6,8 %", "350", "95,9 %"],
          ["Février", "139", "7,4 %", "319", "87,4 %"],
          ["Mars", "162", "8,7 %", "291", "79,7 %"],
          ["Avril", "158", "8,5 %", "260", "71,2 %"],
          ["Mai", "108", "5,8 %", "230", "63,0 %"],
          ["Juin", "189", "10,1 %", "199", "54,5 %"],
          ["Juillet", "226", "12,1 %", "169", "46,3 %"],
          ["Août", "96", "5,1 %", "138", "37,8 %"],
          ["Septembre", "202", "10,8 %", "107", "29,3 %"],
          ["Octobre", "159", "8,5 %", "77", "21,1 %"],
          ["Novembre", "131", "7,0 %", "46", "12,6 %"],
          ["Décembre", "172", "9,2 %", "16", "4,4 %"],
        ],
      },
      { type: "p", text: "Juillet est le mois où l'on signe le plus à Villeurbanne (12,1 % des ventes de l'année) et c'est aussi celui où l'enjeu est le plus faible : la taxe se partage presque en deux parts égales. Les ventes de janvier à mars, elles, représentent **22,9 %** des ventes de l'année et mettent de 80 % à 96 % de la taxe du côté de l'acheteur. Ce sont celles où l'absence de clause coûte le plus cher au vendeur — et aussi celles où l'acheteur a le plus d'intérêt à demander le montant avant de s'engager." },
      { type: "p", text: "Le chiffre à retenir du côté vendeur : une vente sur quatre se signe assez tôt dans l'année pour que plus de 75 % de la taxe soit théoriquement à la charge de l'acheteur. C'est une somme qui ne revient au vendeur que si la clause est bien écrite." },

      { type: "h2", text: "Sur quelle année de taxe foncière le prorata se calcule-t-il ?" },
      { type: "p", text: "**Sur le dernier avis connu, c'est-à-dire en pratique celui de l'année précédente.** Au moment de l'acte, l'avis de l'année en cours n'existe pas encore, puisqu'il ne part qu'en septembre. Le notaire calcule donc la part de l'acheteur sur le dernier avis de taxe foncière connu : c'est la base que retient service-public.gouv.fr." },
      { type: "p", text: "L'exemple chiffré que donne la fiche officielle est le plus clair : une vente signée chez le notaire le 21 mai 2025, avec une taxe foncière 2024 de 1 500 €. Il reste 224 jours jusqu'au 31 décembre, l'acheteur rembourse donc 1 500 × 224 / 365 = **920,55 €**, versés d'avance le jour de la vente. Le vendeur, lui, paiera la taxe 2025 en entier quand l'avis arrivera en septembre 2025." },
      { type: "p", text: "Cette base a une conséquence qu'il vaut mieux régler dans la clause, et que presque personne n'écrit : si la taxe de l'année en cours s'avère plus élevée que celle sur laquelle le prorata a été calculé, la différence reste pour le vendeur. Comme le prorata n'est imposé par aucun texte, sa régularisation ne l'est pas davantage — elle n'existe que si la clause la prévoit." },

      { type: "h2", text: "La clause du compromis suffit-elle à garantir le remboursement ?" },
      { type: "p", text: "**Pas n'importe quelle clause. La formule la plus répandue dans les actes a déjà été contestée en justice, et le vendeur ne l'a emporté que grâce à des preuves extérieures au contrat.** « Vérifiez que le prorata est prévu » ne suffit donc pas : ce qui compte est que la clause nomme le prorata, sa date de départ et sa date de fin." },
      { type: "p", text: "Les actes de vente prévoient fréquemment que l'acquéreur s'oblige à acquitter, à compter du jour de l'acte, tous les impôts, contributions et autres charges de toute nature auxquels l'immeuble est assujetti. Dans l'affaire jugée par la Cour de cassation le 9 mai 2001, l'acquéreur — une commune — s'est appuyé sur le sens littéral de cette clause pour refuser de rembourser : prise à la lettre, elle ne l'engageait que pour l'avenir, pas pour une taxe déjà établie au nom du vendeur." },
      { type: "p", text: "Le vendeur a obtenu le remboursement, mais la Cour ne s'est pas fondée sur la seule clause : elle a retenu un faisceau d'indices — des courriers et les premières conclusions déposées en appel — faisant apparaître la véritable intention des parties. La clause usuelle n'a donc pas suffi à elle seule, et l'ANIL note que la position aurait pu être différente dans d'autres circonstances." },
      { type: "p", text: "D'où la rédaction que des auteurs recommandent, rapportée par l'ANIL, pour fermer la discussion avant qu'elle n'ait lieu : « l'acquéreur remboursera au vendeur le prorata de la taxe foncière couru de la date fixée pour l'entrée en jouissance au 31 décembre suivant ». Une clause qui se contente de transférer les charges à compter de l'acte laisse, elle, place au débat." },

      { type: "h2", text: "Comment sécuriser le prorata de taxe foncière avant de signer ?" },
      { type: "p", text: "**En trois gestes : obtenir le dernier avis avant le compromis, faire écrire une clause qui nomme le prorata et sa période, et faire régler la somme chez le notaire le jour de l'acte.** Les cinq étapes ci-dessous sont celles que nous vérifions sur chaque dossier de vente." },
      { type: "p", text: "Sécuriser le prorata de taxe foncière d'une vente immobilière, dans l'ordre du calendrier de la vente :" },
      {
        type: "steps",
        name: "Sécuriser le prorata de taxe foncière d'une vente immobilière",
        items: [
          { name: "Demander le dernier avis de taxe foncière", text: "Avant la signature du compromis, l'acheteur demande au vendeur son dernier avis de taxe foncière. C'est la base sur laquelle le prorata sera calculé, et le seul moyen de savoir de quel montant on parle avant de s'engager." },
          { name: "Faire écrire la clause en nommant le prorata", text: "La clause doit viser expressément le remboursement au prorata, avec sa date de départ et sa date de fin, et non se contenter de transférer les charges à compter de l'acte. La formule rapportée par l'ANIL fait référence : rembourser le prorata de la taxe foncière couru de la date fixée pour l'entrée en jouissance au 31 décembre suivant." },
          { name: "Fixer la base de calcul dans la clause", text: "Préciser que le calcul se fait sur le dernier avis connu, et dire ce qui se passe si la taxe de l'année en cours s'avère différente : régularisation ou pas. Sans cette précision, l'écart reste à la charge du vendeur." },
          { name: "Faire régler la somme le jour de l'acte", text: "Le notaire porte le décompte dans l'acte et la somme est versée d'avance, le jour de la signature. Attendre l'arrivée de l'avis en septembre, c'est devoir réclamer à quelqu'un qui n'a plus aucune raison de répondre vite." },
          { name: "Conserver l'avis payé et le décompte", text: "Le vendeur garde l'avis acquitté et le décompte signé. En cas de contestation ultérieure, ce sont les seules pièces qui établissent ce qui a été convenu et ce qui a été versé." },
        ],
      },

      { type: "h2", text: "Que faire si l'acheteur ne rembourse pas après la vente ?" },
      { type: "p", text: "**Le vendeur reste le seul redevable auprès du fisc, et son unique recours est civil, contre l'acheteur.** Un prorata impayé ne se règle pas avec l'administration : elle n'a pas à connaître l'accord entre les parties et réclame l'impôt au propriétaire du 1er janvier. Il n'y a ni réclamation fiscale à déposer, ni dégrèvement à espérer." },
      { type: "p", text: "Le vendeur doit donc agir sur le fondement de la clause — ce qui ramène à sa rédaction, et à l'arrêt de 2001 : si la clause se contente de transférer les charges à compter de l'acte, il faudra démontrer l'intention des parties par des éléments extérieurs au contrat. C'est long, incertain, et pour un montant qui dépasse rarement quelques centaines d'euros." },
      { type: "p", text: "La seule protection vraiment efficace est donc en amont : le règlement d'avance, le jour de l'acte. C'est la raison pour laquelle le notaire le propose systématiquement, et pourquoi il n'y a aucun intérêt à repousser le sujet à septembre." },

      { type: "h2", text: "Notre conseil" },
      { type: "p", text: "**Traitez le prorata de taxe foncière comme un point du compromis, pas comme une discussion de septembre.** C'est un sujet qui ne coûte rien à régler avant la signature et qui devient pénible une fois l'acte passé. Côté vendeur, demandez que la clause nomme le prorata et sa période ; côté acheteur, demandez le dernier avis avant de vous engager, parce qu'à Villeurbanne une vente sur quatre met plus de 75 % de la taxe de votre côté." },
      { type: "p", text: "Et gardez l'ordre de grandeur en tête : le prorata est un ajustement, pas un facteur de décision. Ce qui détermine ce que vous encaissez réellement, c'est le prix — [les médianes réellement signées quartier par quartier](/blog/prix-immobilier-villeurbanne-2026) sont le bon point de départ. Nous reprenons ce calcul avec vous au 04 78 37 13 67, et [notre façon de mener une vente](/vendre) est décrite étape par étape." },
      { type: "p", text: "Sources : impots.gouv.fr, « J'ai acheté / vendu un bien immobilier cette année, dois-je payer une partie de la taxe foncière ? », page modifiée le 20 juillet 2026 (redevable pour l'année entière, article 1415 du code général des impôts, portée de l'accord entre les parties) ; service-public.gouv.fr, fiche F59 « Taxe foncière sur les propriétés bâties », vérifiée le 25 septembre 2026 (envoi des avis en septembre, répartition chez le notaire, calcul sur le dernier avis connu, exemple chiffré du 21 mai 2025) ; ANIL, analyse de jurisprudence « Vente d'immeuble / Clause de répartition de la taxe foncière », Cour de cassation, 3e chambre civile, 9 mai 2001. Pages consultées le 10 novembre 2026. Dates de vente : base DVF (Etalab / data.gouv.fr), fichier de la commune 69266, millésime 2025, extraction du 10 novembre 2026." },
    ],
    faq: [
      {
        q: "Qui paie la taxe foncière l'année de la vente d'un logement ?",
        a: "Le vendeur, en totalité, s'il était propriétaire au 1er janvier. La taxe foncière est due pour l'année entière par le propriétaire au 1er janvier, l'avis est établi à son nom et lui est adressé en septembre, même si le bien a été vendu entre-temps. L'administration fiscale ne tient pas compte des changements de propriétaire en cours d'année. Sources : impots.gouv.fr (article 1415 du code général des impôts) et service-public.gouv.fr, fiche F59.",
      },
      {
        q: "L'acheteur doit-il rembourser la taxe foncière au vendeur ?",
        a: "Aucun texte ne l'y oblige. Le remboursement au prorata n'existe que si une clause du compromis ou de l'acte de vente le prévoit : c'est un accord privé entre les parties, pas une règle fiscale. S'il n'y a pas de clause, l'acheteur ne doit rien et le vendeur paie seul l'année entière. Cet accord n'est de toute façon pas opposable à l'administration fiscale, qui réclame l'impôt au propriétaire du 1er janvier.",
      },
      {
        q: "Comment se calcule le prorata de taxe foncière entre vendeur et acheteur ?",
        a: "En jours restants jusqu'au 31 décembre, divisés par 365, le jour de la vente n'étant pas compté. L'exemple officiel de service-public.gouv.fr : pour une vente signée le 21 mai 2025 et une taxe foncière 2024 de 1 500 €, il reste 224 jours, l'acheteur rembourse 1 500 × 224 / 365, soit 920,55 €, versés d'avance le jour de la vente. Le calcul est en général fait par le notaire et porté dans l'acte.",
      },
      {
        q: "Sur quelle année de taxe foncière le prorata est-il calculé ?",
        a: "Sur le dernier avis connu, donc en pratique celui de l'année précédente : au moment de l'acte, l'avis de l'année en cours n'existe pas encore, puisqu'il ne part qu'en septembre. C'est la base retenue par service-public.gouv.fr, fiche F59. Conséquence à régler dans la clause : si la taxe de l'année en cours s'avère plus élevée, la différence reste pour le vendeur, sauf si une régularisation est expressément prévue.",
      },
      {
        q: "La clause du compromis suffit-elle à obtenir le remboursement de la taxe foncière ?",
        a: "Pas n'importe quelle clause. La formule la plus répandue, par laquelle l'acquéreur s'oblige à acquitter les impôts à compter du jour de l'acte, a été contestée devant la Cour de cassation le 9 mai 2001 : l'acquéreur soutenait qu'à la lettre, elle ne l'engageait que pour l'avenir. Le vendeur a obtenu le remboursement, mais la Cour s'est appuyée sur un faisceau d'indices extérieurs au contrat, pas sur la clause seule. Mieux vaut une clause qui nomme le prorata, sa date de départ et sa date de fin. Source : analyse de jurisprudence ANIL.",
      },
      {
        q: "Quelle part de la taxe foncière l'acheteur supporte-t-il à Villeurbanne ?",
        a: "Environ la moitié de la taxe de l'année au point médian, et beaucoup plus dans un quart des cas. Sur les 1 869 ventes d'appartements enregistrées à Villeurbanne en 2025 (base DVF, millésime 2025), la date de vente médiane est le 9 juillet : il reste alors 175 jours jusqu'au 31 décembre, soit 47,9 % de la taxe à la charge de l'acheteur. Premier quartile 25,2 %, troisième quartile 72,3 %, et dans 23,1 % des ventes l'acheteur supporte plus de 75 % de la taxe de l'année.",
      },
    ],
  },
  {
    slug: "plus-value-immobiliere-calcul",
    title: "Plus-value immobilière à Villeurbanne : le calcul et le seuil d'imposition (2026)",
    metaDescription:
      "À partir de quel prix de revente la plus-value devient-elle imposable à Villeurbanne ? Le seuil quartier par quartier, calculé sur les prix signés.",
    h1: "Plus-value immobilière : le calcul et le seuil d'imposition à Villeurbanne",
    excerpt:
      "Un appartement acheté au prix médian de son quartier en 2022 et revendu au prix médian en 2025 ne dégage aucune plus-value imposable : il faudrait revendre 9,7 % à 23,9 % au-dessus du marché actuel. Le calcul, quartier par quartier.",
    date: "2026-06-11",
    updated: "2026-11-09",
    internalHref: "/vendre",
    internalLabel: "Savoir ce qu'il reste après la vente",
    blocks: [
      { type: "p", text: "**Un appartement acheté au prix médian de son quartier villeurbannais en 2022 et revendu au prix médian en 2025 ne dégage aucune plus-value imposable.** Il en dégage même l'inverse : sur la médiane communale, le prix de revente ressort environ 44 200 € en dessous du prix d'acquisition majoré des frais. La raison n'est pas fiscale, elle est locale — le prix médian au m² d'un appartement villeurbannais a reculé de 10,4 % depuis 2022, alors que le prix d'achat retenu par le fisc est, lui, majoré forfaitairement. Cette page publie le seuil de revente à partir duquel l'impôt commence, quartier par quartier, et le calcul qui y conduit." },

      { type: "h2", text: "Ai-je une plus-value à déclarer si j'ai acheté à Villeurbanne en 2022 ?" },
      { type: "p", text: "**Si vous avez acheté au prix médian de votre quartier en 2022 et que vous revendez au prix médian de ce même quartier aujourd'hui, non : il n'y a pas de plus-value, donc rien à déclarer ni à payer.** Le calcul aboutit à une moins-value dans les sept quartiers de Villeurbanne pour lesquels nous disposons d'un échantillon de ventes suffisant. L'écart va de 23 574 € à Ferrandière – Maisons-Neuves à 52 111 € à Charpennes – Tonkin, sur la surface médiane de 62 m²." },
      { type: "p", text: "Deux mouvements se combinent, et ils vont dans le même sens. D'un côté, le marché villeurbannais a reculé : la médiane est passée de 3 981 €/m² en 2022 à 3 567 €/m² en 2025, soit −10,4 %, et [le recul touche tous les quartiers](/blog/prix-immobilier-villeurbanne-2026). De l'autre, le prix d'achat que le fisc retient n'est pas le prix payé : il est majoré de 7,5 % au titre des frais d'acquisition, sans justificatif à produire. Le prix de référence monte donc pendant que le marché descend." },
      { type: "p", text: "⚠️ Ce raisonnement porte sur des **médianes de marché**, pas sur votre bien. Votre plus-value se calcule sur votre prix d'achat réel et votre prix de vente réel, pas sur une médiane de quartier. Un bien acheté sous le marché en 2022, ou rénové depuis, peut très bien dégager une plus-value quand la médiane de son quartier a baissé. Les chiffres ci-dessous donnent l'ordre de grandeur et le seuil à surveiller — ils ne remplacent pas le calcul du notaire, qui est seul à faire foi le jour de l'acte." },

      { type: "h2", text: "À partir de quel prix de revente la plus-value devient-elle imposable ?" },
      { type: "p", text: "**Pour un achat réalisé en 2022 au prix médian du quartier, l'impôt sur la plus-value ne commence qu'au-delà du seuil de la dernière colonne — soit un prix de revente supérieur de 9,7 % à 23,9 % au prix médian constaté en 2025.** Tant que la revente se fait sous ce seuil, l'assiette imposable est nulle. Ce seuil est le prix d'achat 2022 majoré du forfait de 7,5 %, ramené au mètre carré." },
      {
        type: "table",
        caption: "Seuil d'imposition de la plus-value — appartement acheté en 2022 au prix médian du quartier, revendu en 2025 (durée de détention : 3 ans)",
        source: "Calcul Markus Immobilier. Médianes 2025 et variations depuis 2022 : base DVF (Etalab / data.gouv.fr), ventes d'appartements enregistrées en 2025 à Villeurbanne (69266), découpées selon les contours de quartiers de la Métropole de Lyon. Médiane 2022 reconstituée à partir de la médiane 2025 et de la variation. Forfait de 7,5 % pour frais d'acquisition : service-public.gouv.fr, fiche F10864, mise à jour du 15 avril 2026.",
        headers: ["Quartier", "Médiane 2022", "Médiane 2025", "Seuil d'imposition", "Hausse nécessaire"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "4 003 €/m²", "3 923 €/m²", "4 303 €/m²", "+9,7 %"],
          ["Cusset – Bonnevay", "3 366 €/m²", "3 171 €/m²", "3 618 €/m²", "+14,1 %"],
          ["Cyprian – Les Brosses", "3 042 €/m²", "2 738 €/m²", "3 270 €/m²", "+19,4 %"],
          ["Gratte-Ciel – Dedieu – Charmettes", "4 302 €/m²", "3 846 €/m²", "4 625 €/m²", "+20,3 %"],
          ["Perralière – Grandclément", "3 809 €/m²", "3 375 €/m²", "4 095 €/m²", "+21,3 %"],
          ["Buers – Croix-Luizet", "3 696 €/m²", "3 271 €/m²", "3 973 €/m²", "+21,5 %"],
          ["Charpennes – Tonkin", "4 060 €/m²", "3 524 €/m²", "4 365 €/m²", "+23,9 %"],
          ["Villeurbanne (commune)", "3 981 €/m²", "3 567 €/m²", "4 280 €/m²", "+20,0 %"],
        ],
      },
      { type: "p", text: "Ferrandière – Maisons-Neuves est le quartier le plus proche du seuil, parce que c'est celui qui a le moins reculé depuis 2022 (−2,0 %). Charpennes – Tonkin en est le plus loin, parce que c'est celui qui a le plus reculé (−13,2 %). Autrement dit : **plus un quartier a baissé, plus l'impôt sur la plus-value y est hors de portée** — ce qui n'a rien de réjouissant pour le vendeur, mais change le calcul de ce qu'il encaisse." },
      { type: "p", text: "📌 **Et le recul de Charpennes – Tonkin n'est pas derrière nous : c'est le seul des sept quartiers encore en baisse sur la dernière année**, −1,3 % entre 2024 et 2025, quand les six autres remontent et que la commune gagne +1,5 %. Un propriétaire qui y a acheté en 2022 s'éloigne donc du seuil d'imposition une année de plus : le détail du marché du secteur est sur notre page [agence immobilière à Charpennes](/agence-immobiliere-charpennes)." },

      { type: "h2", text: "Comment se calcule la plus-value immobilière, étape par étape ?" },
      { type: "p", text: "**La plus-value imposable est la différence entre le prix de cession et le prix d'acquisition majoré.** Trois étapes : on majore le prix d'achat, on soustrait, puis on applique les abattements de durée de détention s'il reste quelque chose à imposer. Voici le calcul déroulé sur le cas communal villeurbannais, en 62 m², la surface médiane des appartements vendus." },
      { type: "ol", items: [
        "**Prix d'achat 2022** — 3 981 €/m² × 62 m² = **246 822 €**.",
        "**Majoration des frais d'acquisition** — forfait de 7,5 % du prix d'achat, sans justificatif : 246 822 € × 1,075 = **265 334 €**. C'est le prix d'acquisition majoré.",
        "**Majoration des travaux** — forfait de 15 % du prix d'achat, mais **réservé aux biens détenus depuis plus de 5 ans**. Sur une détention de 3 ans, il ne s'applique pas. Les travaux réels restent déductibles sur facture.",
        "**Prix de cession 2025** — 3 567 €/m² × 62 m² = **221 154 €**.",
        "**Résultat** — 221 154 € − 265 334 € = **−44 180 €**. Le résultat est négatif : c'est une moins-value, l'assiette imposable est nulle.",
        "**Abattements de durée de détention** — sans objet ici, et pour deux raisons : il n'y a rien à abattre, et les abattements ne commencent de toute façon qu'à la 6ᵉ année.",
      ] },
      { type: "p", text: "Si le résultat de l'étape 5 avait été positif, le taux à appliquer aurait été de **19 % d'impôt sur le revenu et 17,2 % de prélèvements sociaux**, soit 36,2 %, plus une surtaxe de 2 % à 6 % au-delà de 50 000 € de plus-value imposable. Le [détail de ce que le vendeur encaisse réellement, honoraires et taxe foncière comprises, est publié sur notre page vendre](/vendre)." },
      { type: "p", text: "Un point de calendrier qui compte sur une détention courte : la durée se compte **de date à date**, du jour de l'acte d'achat au jour de l'acte de vente, pas en années civiles. Un achat de novembre 2022 revendu en octobre 2026 fait 3 ans et 11 mois, pas 4 ans — et reste donc en dessous des 5 ans qui ouvrent le forfait travaux de 15 %." },

      { type: "h2", text: "Peut-on déduire une moins-value immobilière de ses impôts ?" },
      { type: "p", text: "**Non. Une moins-value immobilière n'est ni déductible ni imputable : elle ne s'impute ni sur une plus-value de même nature, ni sur le revenu global.** Les 44 180 € de perte du calcul ci-dessus ne produisent donc aucune économie d'impôt, ni l'année de la vente, ni les suivantes. C'est une asymétrie que beaucoup de vendeurs découvrent après coup : le gain est taxé, la perte n'est pas reconnue." },
      { type: "p", text: "Une seule exception existe, et elle est étroite : la vente d'un bien **acquis par fractions successives constatées par le même acte**, entre les mêmes parties. Dans ce cas seulement, les moins-values peuvent s'imputer sur les plus-values de l'opération. Si le solde reste négatif, il n'est pas pris en compte." },
      { type: "p", text: "Source : BOFiP-Impôts, BOI-RFPI-PVI-20-20, « Plus-values immobilières — Détermination de la plus-value imposable », bofip.impots.gouv.fr." },

      { type: "h2", text: "Qui n'a aucune plus-value à déclarer, quel que soit le prix de vente ?" },
      { type: "p", text: "**Le vendeur de sa résidence principale : l'exonération est totale, impôt sur le revenu comme prélèvements sociaux, sans condition de durée de détention ni de montant.** Le logement doit être l'habitation habituelle et effective du vendeur au jour de la vente — mais cette condition connaît **six assouplissements**, dont le premier couvre le cas le plus courant : celui du vendeur qui a déjà déménagé. C'est la situation de la majorité des vendeurs, et elle rend tout le calcul ci-dessus sans objet." },
      { type: "p", text: "L'impôt sur la plus-value ne concerne donc que les **résidences secondaires** et les **biens locatifs** — et, même dans ce cas, une seconde exonération existe pour qui vend afin d'acheter sa première résidence principale (voir plus bas). Si votre bien est locatif, l'ordre de grandeur de ce qu'il rapporte avant revente est détaillé dans notre analyse de [la rentabilité locative à Lyon et Villeurbanne](/blog/rentabilite-locative-lyon)." },

      { type: "h3", text: "J'ai déménagé avant d'avoir vendu : est-ce que je perds l'exonération ?" },
      { type: "p", text: "**Non, pas si la vente intervient dans un délai normal et que le logement n'a été, entre-temps, ni loué ni occupé gratuitement par un proche ou un tiers.** L'administration admet que l'exonération reste acquise lorsque le bien a été occupé par le vendeur jusqu'à sa mise en vente, et précise que « dans un contexte économique normal, un délai d'une année constitue en principe le délai maximal ». Dépasser l'année ne fait pas perdre l'exonération automatiquement : le délai normal est une question de fait, appréciée situation par situation." },
      { type: "p", text: "Quatre éléments entrent dans cette appréciation, et le premier est local :" },
      { type: "ul", items: [
        "les **conditions locales du marché immobilier** — un marché lent justifie un délai plus long ;",
        "le **prix demandé** — c'est le critère qui fait basculer les dossiers : passé le délai normal, le seul fait d'avoir mis le bien en vente ne suffit pas à justifier l'exonération, « notamment s'il apparaît que le prix demandé ne correspond pas aux prix pratiqués sur le marché immobilier local » ;",
        "les **caractéristiques particulières du bien** cédé ;",
        "les **diligences du vendeur** — annonces, mandat confié à une agence, preuves d'une mise en vente effective.",
      ] },
      { type: "p", text: "Un prix de départ trop ambitieux ne coûte donc pas seulement des mois de délai : passé un an d'inoccupation, il peut coûter l'exonération elle-même. C'est l'argument le plus concret en faveur d'un prix de mise en vente aligné sur les ventes réellement signées du quartier — les médianes du tableau ci-dessus en donnent l'ordre de grandeur, et notre [outil d'estimation gratuit](/estimation) le calcule sur votre bien." },
      { type: "p", text: "Les cinq autres assouplissements visent des situations précises : le logement occupé par le futur acquéreur avec qui un compromis est signé (§ 200), la vente par des époux séparés ou divorcés, des concubins séparés ou des partenaires ayant rompu un PACS (§ 210), le logement d'un contribuable incarcéré (§ 290), la cession d'un immeuble en cours de construction après une mutation professionnelle, une invalidité ou un décès (§ 300), et les péniches et bateaux à usage d'habitation principale (§ 320)." },

      { type: "h3", text: "La cave, le garage et la place de parking sont-ils exonérés eux aussi ?" },
      { type: "p", text: "**Oui, mais à deux conditions souvent ignorées : ils doivent être cédés simultanément au logement et former avec lui un « tout indissociable », c'est-à-dire constituer une dépendance immédiate et nécessaire.** Pour un garage, l'administration admet de ne pas écarter cette qualification lorsqu'il se situe à **moins d'un kilomètre** de la résidence principale ; pour une chambre de bonne, lorsqu'elle se trouve dans le même immeuble. À défaut, la cession est traitée comme une cession ordinaire, donc imposable." },
      { type: "p", text: "Ce kilomètre n'est pas un seuil mécanique : c'est une **présomption simple**, susceptible de preuve contraire. Le caractère de dépendance reste une question de fait. Deux précisions utiles avant l'acte : vendre à des **acquéreurs distincts** ne fait pas obstacle à l'exonération, et dans ce cas la condition de cession simultanée est réputée satisfaite si les ventes interviennent dans un délai normal." },
      { type: "p", text: "⚠️ **L'exonération de la résidence principale ne dépend pas de la forme que prend la vente : elle vaut aussi pour une vente en viager.** Le bouquet — le capital payé comptant à la signature — n'est pas un revenu, il relève du régime de la plus-value immobilière, et il en est donc exonéré quand le logement cédé est la résidence principale du vendeur. La rente, elle, ne suit pas ce régime du tout : elle s'impose comme une rente viagère à titre onéreux, pour une fraction seulement de son montant, figée selon l'âge du vendeur au premier versement. Le détail est sur [vendre en viager à Villeurbanne](/blog/vendre-en-viager-villeurbanne)." },
      { type: "p", text: "Source : BOFiP-Impôts, BOI-RFPI-PVI-10-40-10, « Exonération résultant de la cession de la résidence principale », version en vigueur du 27 juin 2023, § 1, § 190 à § 320 et § 330 à § 360." },

      { type: "h2", text: "Je vends un bien locatif pour acheter ma première résidence principale : suis-je imposé ?" },
      { type: "p", text: "**Pas nécessairement : une exonération existe pour la première cession d'un logement autre que la résidence principale, à condition de ne pas avoir été propriétaire de sa résidence principale au cours des quatre années précédentes et de remployer le prix dans les vingt-quatre mois.** Elle vise exactement le locataire qui détient un appartement locatif et le vend pour acheter son premier logement. L'exonération est proportionnelle à la fraction du prix effectivement remployée : remployer la moitié du prix de vente n'exonère que la moitié de la plus-value." },
      { type: "p", text: "Trois conditions doivent être réunies :" },
      { type: "ol", items: [
        "il s'agit de la **première cession** d'un logement intervenue depuis le 1er février 2012 ;",
        "le vendeur **n'a pas été propriétaire de sa résidence principale**, directement ou par personne interposée, au cours des **quatre années** précédant la cession — la détention d'un droit démembré ou indivis sur un tel logement suffit à écarter l'exonération ;",
        "le prix de cession est **remployé dans les vingt-quatre mois** à l'acquisition ou à la construction d'un logement affecté à l'habitation principale du vendeur.",
      ] },
      { type: "p", text: "La plus-value ainsi exonérée doit tout de même être portée sur la déclaration de revenus, en **case 3VW** de la déclaration complémentaire 2042-C. Sources : BOFiP-Impôts, BOI-RFPI-PVI-10-40-30, « Exonération de la première cession d'un logement autre que la résidence principale », version en vigueur du 7 juillet 2021 ; code général des impôts, article 150 U, II-1° bis ; impots.gouv.fr, « Plus-values imposées »." },

      { type: "h2", text: "Combien d'années faut-il garder un bien pour ne plus payer d'impôt sur la plus-value ?" },
      { type: "p", text: "**Vingt-deux ans pour être exonéré d'impôt sur le revenu, trente ans pour être exonéré de prélèvements sociaux.** L'abattement démarre à la 6ᵉ année : avant cela, aucune réduction pour durée de détention, l'assiette est pleine. C'est 6 % par an de la 6ᵉ à la 21ᵉ année puis 4 % la 22ᵉ pour l'impôt sur le revenu, et 1,65 % par an de la 6ᵉ à la 21ᵉ, 1,60 % la 22ᵉ puis 9 % par an de la 23ᵉ à la 30ᵉ pour les prélèvements sociaux." },
      { type: "p", text: "Le franchissement de la **5ᵉ année** est celui qui change le plus le calcul à court terme, et il est peu connu : ce n'est pas un abattement, c'est l'ouverture du forfait travaux de 15 %. Sur l'exemple communal, ce forfait aurait ajouté 37 023 € au prix d'acquisition majoré — davantage que n'importe quel abattement des trois premières années suivantes." },
      { type: "p", text: "Au-delà du barème, ce qui détermine votre résultat reste le prix : les [frais d'acquisition payés à l'achat](/blog/frais-de-notaire-lyon-2026) viennent majorer le prix de revient, et une estimation juste au départ évite de découvrir l'écart le jour de l'acte." },

      { type: "h2", text: "La plus-value immobilière est-elle à 17,2 % ou à 18,6 % de prélèvements sociaux en 2026 ?" },
      { type: "p", text: "**À 17,2 %. La hausse de CSG de 9,2 % à 10,6 % applicable en 2026 aux revenus du patrimoine ne concerne pas les plus-values immobilières : elles restent au taux de CSG de 9,2 %.** Le total reste donc 19 % d'impôt sur le revenu et 17,2 % de prélèvements sociaux, soit 36,2 %. La confusion est réelle, parce que la même réforme fait bien passer d'autres revenus du patrimoine à 18,6 %." },
      { type: "p", text: "Les 17,2 % se décomposent en 9,2 % de CSG, 0,5 % de CRDS et 7,5 % de prélèvement de solidarité. Restent eux aussi au taux de 9,2 % de CSG, donc à 17,2 % au total : les **revenus fonciers**, l'**assurance-vie** et l'**épargne logement**. Passent en revanche à 10,6 % de CSG, donc à 18,6 % : les dividendes, les plus-values de cession de titres et les revenus de **location meublée** — un point qui concerne directement un bailleur villeurbannais en meublé, dont les loyers sont touchés alors que sa plus-value de revente ne l'est pas." },
      { type: "p", text: "Source : DGFiP, brochure pratique « Impôt sur le revenu 2026 », fiche « Principales nouveautés — revenus 2025 », page 45 (LFSS 2026, article 12 ; code de la sécurité sociale, article L136-8). La hausse s'applique à compter des revenus 2025 déclarés en 2026 pour les revenus du patrimoine, et à compter du 1er janvier 2026 pour les produits de placement." },

      { type: "h2", text: "Faut-il déclarer une plus-value immobilière sur sa déclaration de revenus ?" },
      { type: "p", text: "**Oui, même quand le notaire a déjà tout calculé et tout payé : la plus-value imposable se reporte en case 3VZ de la déclaration complémentaire 2042-C, l'année suivant la vente.** Ce report ne déclenche aucun impôt supplémentaire et n'entre pas dans le calcul du taux de prélèvement à la source. Il sert à autre chose : faire entrer la plus-value dans le **revenu fiscal de référence**." },
      { type: "p", text: "C'est la seule démarche qui reste au vendeur — le calcul, la déclaration et le paiement de l'impôt sont faits par le notaire le jour de l'acte authentique. Mais le revenu fiscal de référence commande d'autres choses que l'impôt sur le revenu : exonérations et plafonnements de taxe foncière, accès à certaines aides, taux de CSG applicable aux pensions de retraite. Une plus-value importante peut donc faire franchir un seuil l'année suivante, et c'est précisément ce que ce report rend visible." },
      { type: "p", text: "Une plus-value totalement exonérée n'a en principe pas à être reportée. L'exception est celle exonérée au titre de la première cession d'un logement autre que la résidence principale, qui se déclare en **case 3VW**." },
      { type: "p", text: "Sources : impots.gouv.fr, « Pourquoi dois-je mentionner sur la déclaration des revenus ma plus-value immobilière alors que j'ai déjà payé l'impôt ? », page modifiée le 13 juillet 2026, et « Plus-values imposées » ; service-public.gouv.fr, fiche F10864 « Impôt sur le revenu — Plus-value immobilière », vérifiée le 15 avril 2026." },
    ],
    faq: [
      {
        q: "Ai-je une plus-value imposable si j'ai acheté un appartement à Villeurbanne en 2022 et que je revends en 2026 ?",
        a: "Si vous avez acheté au prix médian de votre quartier et que vous revendez au prix médian actuel, non : le calcul aboutit à une moins-value dans les sept quartiers de Villeurbanne mesurés, de 23 574 € à Ferrandière – Maisons-Neuves à 52 111 € à Charpennes – Tonkin sur 62 m². La médiane communale est passée de 3 981 €/m² en 2022 à 3 567 €/m² en 2025, soit −10,4 %, tandis que le prix d'achat retenu par le fisc est majoré de 7,5 % au titre des frais d'acquisition. Attention : ce raisonnement porte sur des médianes de marché et non sur votre bien, dont la plus-value se calcule sur votre prix d'achat et votre prix de vente réels.",
      },
      {
        q: "À partir de quel prix de revente la plus-value devient-elle imposable à Villeurbanne ?",
        a: "Pour un achat réalisé en 2022 au prix médian du quartier, le seuil est le prix d'achat majoré du forfait de 7,5 %, soit 4 280 €/m² en médiane communale. Par quartier : 4 303 €/m² à Ferrandière – Maisons-Neuves, 4 625 €/m² à Gratte-Ciel – Dedieu – Charmettes, 4 365 €/m² à Charpennes – Tonkin, 4 095 €/m² à Perralière – Grandclément, 3 973 €/m² à Buers – Croix-Luizet, 3 618 €/m² à Cusset – Bonnevay et 3 270 €/m² à Cyprian – Les Brosses. Cela suppose de revendre 9,7 % à 23,9 % au-dessus du prix médian constaté en 2025.",
      },
      {
        q: "Peut-on déduire une moins-value immobilière de ses impôts ?",
        a: "Non. Une moins-value immobilière ne s'impute ni sur une plus-value de même nature, ni sur le revenu global : elle ne produit aucune économie d'impôt, ni l'année de la vente, ni les suivantes. La seule exception concerne la vente d'un bien acquis par fractions successives constatées par le même acte et entre les mêmes parties, où les moins-values peuvent s'imputer sur les plus-values de l'opération ; si le solde reste négatif, il n'est pas pris en compte. Source : BOFiP-Impôts, BOI-RFPI-PVI-20-20.",
      },
      {
        q: "Comment se calcule la plus-value immobilière, étape par étape ?",
        a: "On majore d'abord le prix d'achat des frais d'acquisition (forfait de 7,5 % du prix d'achat, sans justificatif) et, si le bien est détenu depuis plus de 5 ans, des travaux (forfait de 15 %). On soustrait ce prix d'acquisition majoré du prix de cession. Si le résultat est positif, on applique les abattements de durée de détention, qui ne commencent qu'à la 6ᵉ année, puis le taux de 19 % d'impôt sur le revenu et 17,2 % de prélèvements sociaux, soit 36,2 %, plus une surtaxe de 2 % à 6 % au-delà de 50 000 € de plus-value imposable. Sur le cas médian villeurbannais en 62 m² : 246 822 € d'achat en 2022, soit 265 334 € majorés, contre 221 154 € de revente en 2025, donc un résultat de −44 180 € et une assiette nulle.",
      },
      {
        q: "La vente de ma résidence principale est-elle imposée à la plus-value ?",
        a: "Non, l'exonération est totale — impôt sur le revenu comme prélèvements sociaux — sans condition de durée de détention ni de montant. Le logement doit être votre habitation habituelle et effective au jour de la vente, mais cette condition connaît six assouplissements, dont celui du vendeur qui a déjà déménagé. Les dépendances immédiates et nécessaires (cave, garage, place de stationnement) sont exonérées à condition d'être cédées simultanément et de former avec le logement un tout indissociable ; pour un garage, l'administration admet de ne pas écarter cette qualification en dessous d'un kilomètre de distance, sous forme de présomption simple. L'impôt sur la plus-value ne concerne donc que les résidences secondaires et les biens locatifs. Source : BOFiP-Impôts, BOI-RFPI-PVI-10-40-10, version en vigueur du 27 juin 2023, § 1, § 190 à § 320 et § 330 à § 360.",
      },
      {
        q: "Le bouquet d'une vente en viager est-il imposé à la plus-value ?",
        a: "Non lorsque le logement vendu en viager est la résidence principale du vendeur, et c'est le cas le plus fréquent. Le bouquet — le capital payé comptant le jour de l'acte — n'est pas un revenu : il relève du régime de la plus-value immobilière, qui exonère totalement la cession de la résidence principale. Hors résidence principale, le régime général s'applique au bouquet, avec les mêmes taux et les mêmes abattements de durée de détention que pour une vente classique. La rente, elle, ne relève pas du tout de la plus-value : elle est imposée comme une rente viagère à titre onéreux, pour une fraction seulement de son montant, qui dépend de l'âge du vendeur au premier versement — 70 % avant 50 ans, 50 % de 50 à 59 ans, 40 % de 60 à 69 ans, 30 % au-delà de 69 ans — et qui reste figée à cette date, sans révision ultérieure.",
      },
      {
        q: "J'ai déménagé avant d'avoir vendu : est-ce que je perds l'exonération de résidence principale ?",
        a: "Non, pas si la vente intervient dans un délai normal et que le logement n'a été, entre-temps, ni loué ni occupé gratuitement par un proche ou un tiers. L'administration admet que l'exonération reste acquise lorsque le bien a été occupé jusqu'à sa mise en vente, et précise que dans un contexte économique normal, un délai d'une année constitue en principe le délai maximal. Dépasser l'année ne la fait pas perdre automatiquement : le délai normal est une question de fait, appréciée au regard des conditions locales du marché, du prix demandé, des caractéristiques du bien et des diligences du vendeur. Passé ce délai, le seul fait d'avoir mis le bien en vente ne suffit plus, notamment si le prix demandé ne correspond pas aux prix pratiqués sur le marché local. Source : BOFiP-Impôts, BOI-RFPI-PVI-10-40-10, § 190.",
      },
      {
        q: "Je vends un bien locatif pour acheter ma première résidence principale : suis-je imposé sur la plus-value ?",
        a: "Pas nécessairement : une exonération existe pour la première cession d'un logement autre que la résidence principale. Trois conditions doivent être réunies : qu'il s'agisse de la première cession d'un logement depuis le 1er février 2012, que vous n'ayez pas été propriétaire de votre résidence principale au cours des quatre années précédant la vente, et que le prix soit remployé dans les vingt-quatre mois à l'acquisition ou à la construction de votre habitation principale. L'exonération est proportionnelle à la fraction du prix effectivement remployée, et la plus-value exonérée se déclare en case 3VW de la déclaration 2042-C. Source : BOFiP-Impôts, BOI-RFPI-PVI-10-40-30, version en vigueur du 7 juillet 2021 ; CGI, article 150 U, II-1° bis.",
      },
      {
        q: "La plus-value immobilière est-elle à 17,2 % ou à 18,6 % de prélèvements sociaux en 2026 ?",
        a: "À 17,2 %. La hausse de CSG de 9,2 % à 10,6 % applicable en 2026 aux revenus du patrimoine ne concerne pas les plus-values immobilières, qui restent au taux de CSG de 9,2 % : le total reste 19 % d'impôt sur le revenu et 17,2 % de prélèvements sociaux, soit 36,2 %. Les 17,2 % se décomposent en 9,2 % de CSG, 0,5 % de CRDS et 7,5 % de prélèvement de solidarité. Restent également à 17,2 % les revenus fonciers, l'assurance-vie et l'épargne logement ; passent en revanche à 18,6 % les dividendes, les plus-values de cession de titres et les revenus de location meublée. Source : DGFiP, brochure pratique « Impôt sur le revenu 2026 », fiche « Principales nouveautés — revenus 2025 », page 45 (LFSS 2026, article 12 ; CSS, article L136-8).",
      },
      {
        q: "Faut-il déclarer une plus-value immobilière sur sa déclaration de revenus ?",
        a: "Oui, même quand le notaire a déjà tout calculé et tout payé le jour de l'acte : la plus-value imposable se reporte en case 3VZ de la déclaration complémentaire 2042-C, l'année suivant la vente. Ce report ne déclenche aucun impôt supplémentaire et n'entre pas dans le calcul du taux de prélèvement à la source ; il sert à faire entrer la plus-value dans le revenu fiscal de référence, qui commande notamment les exonérations de taxe foncière, l'accès à certaines aides et le taux de CSG applicable aux pensions de retraite. Une plus-value totalement exonérée n'a en principe pas à être reportée, sauf celle exonérée au titre de la première cession d'un logement autre que la résidence principale, qui se déclare en case 3VW. Source : impots.gouv.fr, « Pourquoi dois-je mentionner sur la déclaration des revenus ma plus-value immobilière alors que j'ai déjà payé l'impôt ? », page modifiée le 13 juillet 2026.",
      },
      {
        q: "Pourquoi la 5ᵉ année de détention compte-t-elle plus que les autres ?",
        a: "Parce qu'au-delà de 5 ans de détention, le prix d'achat peut être majoré d'un forfait de 15 % au titre des travaux, sans avoir à produire de facture. Ce n'est pas un abattement mais une majoration du prix de revient, et sur le cas médian villeurbannais elle ajouterait 37 023 € au prix d'acquisition majoré — davantage que les abattements des trois premières années qui suivent. La durée se compte de date à date, du jour de l'acte d'achat au jour de l'acte de vente, et non en années civiles.",
      },
    ],
  },
  {
    slug: "vendre-sans-agence",
    title: "Vendre sans agence à Villeurbanne : le calcul en euros",
    metaDescription:
      "Vendre seul à Villeurbanne économise 11 700 € d'honoraires au prix médian. Mais l'erreur médiane d'une estimation sur données publiques y vaut 30 225 €.",
    h1: "Vendre sans agence à Villeurbanne : ce que vous économisez, et ce que ça peut coûter",
    excerpt:
      "Au prix médian villeurbannais, vendre seul fait économiser 11 700 € d'honoraires. L'erreur médiane d'une estimation faite sur les seules données publiques y vaut 30 225 €. Le calcul complet, quartier par quartier.",
    date: "2026-05-28",
    updated: "2026-10-15",
    internalHref: "/vendre",
    internalLabel: "Être accompagné pour ma vente",
    blocks: [
      { type: "p", text: "**Vendre sans agence à Villeurbanne fait économiser 11 700 € d'honoraires au prix médian de la commune, et fait porter seul un risque de prix que nous chiffrons à 30 225 €.** Les deux montants sortent de données publiées, pas d'une estimation de principe : le premier est notre barème en ligne appliqué aux 195 000 € de prix médian des appartements vendus à Villeurbanne en 2025 ; le second est l'erreur médiane que produit une estimation faite sur les seules données publiques, mesurée sur les 1 875 ventes de cette même année." },
      { type: "p", text: "Cette page ne met pas en regard des avantages et des inconvénients. Elle met côte à côte quatre choses chiffrées ou sourcées : ce que vendre seul rapporte, ce qui reste à payer de toute façon, ce que la loi interdit précisément à un particulier de faire, et ce qu'une erreur de prix coûte en euros." },

      { type: "h2", text: "Combien économise-t-on vraiment en vendant sans agence à Villeurbanne ?" },
      { type: "p", text: "L'économie est égale aux honoraires de l'agence, et à rien d'autre. Au prix médian d'un appartement villeurbannais — **195 000 €** sur les ventes signées en 2025 — notre barème place la vente dans la tranche 170 001 à 300 000 €, soit 6 % : **11 700 €**, à la charge du vendeur. Ce prix médian vient de notre relevé des [prix au m² à Villeurbanne, quartier par quartier](/blog/prix-immobilier-villeurbanne-2026), calculé sur les ventes signées et non sur des annonces. C'est la somme exacte que vendre seul permet de garder." },
      { type: "p", text: "Sur le marché, la plupart des agences ne publient pas de barème : il faut le demander, et c'est précisément ce qui rend toute comparaison difficile — nous n'avons donc aucun taux de marché à vous citer. Le nôtre est en ligne, tranche par tranche — 9 000 € forfaitaires de 50 001 à 170 000 €, 6 % de 170 001 à 300 000 €, 5 % jusqu'à 500 000 € — et [le barème complet est consultable avant tout mandat](/honoraires)." },
      { type: "p", text: "Le détail quartier par quartier existe déjà, et nous ne le redoublons pas ici : notre page [vendre un bien à Villeurbanne](/vendre) publie, pour chacun des sept quartiers, le prix d'un 62 m² au prix médian du secteur, les honoraires correspondants, le taux effectif et le **net vendeur** qui en résulte. Deux chiffres en ressortent pour qui envisage de vendre seul : les honoraires valent 6 % du prix dans six quartiers sur sept, et seul Cyprian – Les Brosses passe sous le seuil de 170 000 €, où le forfait de 9 000 € ramène le taux effectif à 5,30 %." },

      { type: "h2", text: "Quels frais restent à votre charge quand vous vendez seul ?" },
      { type: "p", text: "Les diagnostics obligatoires, dans tous les cas : ils relèvent de votre obligation d'information de vendeur et restent à votre charge, avec ou sans agence. PAP, premier site français de vente entre particuliers, chiffre ce poste entre **200 et 700 €** selon le type de bien, sa surface et le nombre de diagnostics nécessaires (page « Vendre seul et sans agence : combien ça coûte ? », mise à jour du 15 avril 2025). Les frais d'acte notarié, eux, sont payés par l'acquéreur sauf accord particulier." },
      { type: "p", text: "Pour un appartement en copropriété — la quasi-totalité du parc villeurbannais vendu —, le dossier de diagnostic technique à remettre comprend, selon le cas, les quatorze pièces ci-dessous. Les **durées de validité** de chacune, elles, sont détaillées dans notre fiche sur [les diagnostics obligatoires pour vendre](/blog/diagnostics-obligatoires-vente) :" },
      { type: "ul", items: [
        "le **diagnostic de performance énergétique (DPE)** ;",
        "le **constat de risque d'exposition au plomb** de la partie privative ;",
        "l'**état relatif à la présence ou l'absence d'amiante** ;",
        "l'**état de l'installation intérieure d'électricité**, si l'installation de la partie privative a plus de 15 ans ;",
        "l'**état de l'installation intérieure de gaz**, même condition de 15 ans ;",
        "l'**état relatif à la présence de termites** de la partie privative ;",
        "l'**état relatif au risque de mérule**, si le bâtiment est dans une zone fixée par arrêté préfectoral — à vérifier en mairie ;",
        "l'**état des risques et pollutions** (naturels, miniers, technologiques, sismiques, radon) ;",
        "le **diagnostic bruit**, si le bien est en zone d'un plan d'exposition au bruit des aérodromes ;",
        "le **certificat de conformité d'un appareil de chauffage au bois**, si le bien est dans le périmètre d'un plan de protection de l'atmosphère ;",
        "un éventuel **arrêté de mise en sécurité ou de traitement de l'insalubrité** portant sur la partie privative ;",
        "le **carnet d'information du logement** ;",
        "la **[surface privative du lot (loi Carrez)](/blog/loi-carrez-surface)** ;",
        "l'**état de l'installation d'assainissement non collectif**, si la copropriété n'est pas raccordée au réseau public.",
      ] },
      { type: "p", text: "Deux précisions utiles, et rarement écrites. L'**état des risques** ne se paie pas : il se remplit en ligne depuis le service public Géorisques — mais il doit être remis à l'acquéreur dès la **première visite** si le logement est en zone d'exposition, faute de quoi celui-ci pourra demander la résolution de la vente ou une diminution du prix. Et l'**état daté**, qui récapitule ce que vous devez à la copropriété et ce qu'elle vous doit, est établi par le syndic à votre demande et reste à votre charge : **son prix est plafonné à 380 € TTC** par le décret n° 2020-153 du 21 février 2020, et toute facturation supérieure peut être contestée. Nous détaillons [ce que le syndic peut facturer et ce qui se répartit entre vendeur et acquéreur](/blog/charges-copropriete)." },
      { type: "p", text: "Si un document du dossier de diagnostic technique manque le jour de l'acte, vous devez garantir le vice caché correspondant : la clause d'exclusion de garantie ne joue plus. Source : service-public.gouv.fr, fiche « Vente d'un logement en copropriété », vérifiée le 21 août 2025. Côté acheteur, le montant des frais d'acquisition est détaillé dans notre calcul des [frais de notaire à Villeurbanne et Lyon](/blog/frais-de-notaire-lyon-2026)." },

      { type: "h2", text: "Qu'est-ce qu'un particulier n'a pas le droit de faire lui-même dans une vente ?" },
      { type: "p", text: "Encaisser un acompte avant la fin du délai de rétractation de dix jours de l'acheteur. Exiger ou recevoir un versement — ou même un engagement de versement — avant ce terme est puni d'une **amende de 30 000 €**. Deux situations seulement y échappent : que la promesse soit conclue par l'intermédiaire d'un professionnel mandaté pour contribuer à la vente (notaire ou agent immobilier), ou que les fonds soient consignés chez un professionnel disposant d'une garantie financière dédiée au remboursement des sommes déposées." },
      { type: "p", text: "C'est la différence la plus nette entre vendre seul et vendre accompagné, et elle ne tient pas au confort : sans intermédiaire mandaté ni séquestre, un vendeur particulier ne peut sécuriser sa vente par un acompte qu'à partir du onzième jour. L'acompte se situe en général entre 5 et 10 % du prix. Source : service-public.gouv.fr, fiche « Vente d'un logement en copropriété », vérifiée le 21 août 2025." },

      { type: "h2", text: "Quels documents remettre pour que le délai de rétractation démarre ?" },
      { type: "p", text: "Sept documents de copropriété, et c'est le point que beaucoup de ventes entre particuliers découvrent trop tard : **le délai de rétractation de dix jours ne commence à courir que le lendemain du jour où l'acheteur les a tous reçus.** Un seul manquant, et l'acheteur reste libre de se retirer, sans que l'horloge ait démarré." },
      { type: "ul", items: [
        "la **fiche synthétique** des données financières et techniques de la copropriété ;",
        "le **règlement de copropriété et l'état descriptif de division**, ainsi que les actes modificatifs publiés ;",
        "les **procès-verbaux des assemblées générales des trois dernières années** ;",
        "le **montant des charges** hors budget prévisionnel et des charges courantes que vous avez payées sur les deux exercices précédant la vente ;",
        "s'il existe, le **montant de la part du fonds de travaux** rattachée au lot et la dernière cotisation versée ;",
        "les **sommes que l'acquéreur pourrait devoir** au syndicat des copropriétaires ;",
        "l'**état global des impayés de charges** du syndicat et de sa dette envers les fournisseurs.",
      ] },
      { type: "p", text: "L'annonce elle-même est encadrée, y compris entre particuliers : elle doit indiquer le prix, le nombre de lots de la copropriété, la situation géographique, la superficie, la composition et l'état du bien, le **montant annuel des charges du budget prévisionnel** que vous payez, les **dépenses prévisibles énumérées par le DPE**, l'existence éventuelle de procédures liées aux difficultés financières de la copropriété, et orienter l'acquéreur vers Géorisques. Si un professionnel est mandaté, elle précise en plus le montant de ses honoraires et qui les supporte." },

      { type: "h2", text: "Combien coûte une erreur de prix, comparée à la commission économisée ?" },
      { type: "p", text: "Dans la tranche 170 001 – 300 000 €, nos honoraires valent exactement 6 % du prix. **Une erreur de prix de 6 % annule donc, à l'euro près, l'économie réalisée en vendant seul.** Or l'erreur médiane d'une estimation faite sur les seules données publiques est, à Villeurbanne, de **15,5 %** — soit 30 225 € sur un bien à 195 000 €, c'est-à-dire 2,6 fois les honoraires économisés." },
      { type: "p", text: "Ce chiffre n'est pas un argument de vente : c'est le résultat d'un test que nous avons fait sur les 1 875 ventes d'appartements de 2025. Pour chacune, nous avons calculé le prix qu'aurait donné la méthode de base de toute estimation automatique — prix médian du quartier × surface — puis comparé au prix réellement signé chez le notaire." },
      { type: "ul", items: [
        "**18 % des ventes** tombent à moins de 5 % du prix réel ;",
        "**36 %** à moins de 10 % — soit moins de 19 500 € d'écart sur un bien à 195 000 € ;",
        "**62 %** à moins de 20 % ;",
        "l'erreur médiane est de **15,5 %**.",
      ] },
      { type: "p", text: "Deux ventes sur trois s'écartent donc de plus de 10 % — et 10 % du prix médian villeurbannais, 19 500 €, dépasse déjà largement les 11 700 € économisés. La méthode, les quartiles par quartier et l'écart en euros sont détaillés dans notre mesure de la [fiabilité d'une estimation en ligne](/blog/estimation-en-ligne-ou-agence)." },

      { type: "h2", text: "Dans quels quartiers de Villeurbanne vendre seul est-il le moins risqué ?" },
      { type: "p", text: "À Gratte-Ciel – Dedieu – Charmettes. C'est le quartier où une estimation faite au prix médian du secteur tombe le plus souvent juste : **42 % des ventes de 2025 à moins de 10 % du prix réel**, parce que le bâti y est homogène et le marché très actif (655 ventes sur l'année). À l'inverse, à Buers – Croix-Luizet et à Cyprian – Les Brosses, ce n'est le cas que dans **25 % des ventes** : une vente sur quatre." },
      { type: "ul", items: [
        "**Gratte-Ciel – Dedieu – Charmettes** : 42 % des ventes estimées à moins de 10 % près — le secteur le plus prévisible ;",
        "**Ferrandière – Maisons-Neuves** et **Perralière – Grandclément** : 35 à 37 % ;",
        "**Cusset – Bonnevay** : 33 % ;",
        "**Charpennes – Tonkin** : 28 % ;",
        "**Buers – Croix-Luizet** et **Cyprian – Les Brosses** : 25 %, les plus dispersés.",
      ] },
      { type: "p", text: "La lecture est mécanique : un quartier qui mêle petites copropriétés anciennes, immeubles récents et biens à rénover produit des prix au m² plus dispersés, donc une estimation de départ moins sûre. Si votre bien est à Buers ou à Cyprian – Les Brosses, une fourchette prise en ligne ne doit servir que de mise en route." },
      { type: "p", text: "⚠️ **Attention à ne pas confondre « le quartier où l'on se trompe le moins souvent » et « le quartier où se tromper coûte le moins cher ».** Gratte-Ciel est aussi le deuxième quartier le plus cher de Villeurbanne, **+7,8 % au-dessus de la médiane communale** : une erreur de 10 % y porte sur une somme plus élevée qu'ailleurs, même si le risque de la commettre y est le plus faible. Les médianes et le volume de ventes du secteur sont sur notre page [agence immobilière à Gratte-Ciel](/agence-immobiliere-gratte-ciel)." },

      { type: "h2", text: "Faut-il vendre sans agence ? Notre réponse" },
      { type: "p", text: "Vendre seul est raisonnable quand trois conditions sont réunies en même temps : un bien situé dans un secteur au bâti homogène, du temps à consacrer aux visites et aux documents, et une référence de prix solide — pas une moyenne de portail. Si l'une des trois manque, vous jouez une économie de 11 700 € contre un risque de 30 225 €, et le calcul cesse d'être favorable." },
      { type: "p", text: "Rien n'oblige d'ailleurs à trancher tout de suite. Vous pouvez partir d'un repère gratuit par quartier sur notre page [estimation immobilière à Villeurbanne](/estimation-immobiliere-villeurbanne), puis décider. Et si vous préférez être accompagné, [notre façon de mener une vente](/vendre) est décrite étape par étape, honoraires publiés avant tout mandat — le mandat lui-même, sa durée d'engagement réelle et les conditions pour en sortir étant traités dans [mandat simple ou exclusif](/blog/mandat-simple-ou-exclusif)." },
    ],
    faq: [
      {
        q: "Un acheteur paie-t-il moins cher un bien vendu de particulier à particulier ?",
        a: "Pas nécessairement. À Villeurbanne, nos honoraires de transaction sont à la charge du vendeur : le prix affiché par une agence n'est pas majoré d'une commission payée par l'acheteur. Ce qu'un acheteur peut espérer en achetant à un particulier, c'est un prix fixé sans référence professionnelle — ce qui joue dans les deux sens, puisque l'erreur médiane d'une estimation faite sur les seules données publiques est de 15,5 % dans la commune.",
      },
      {
        q: "Les diagnostics sont-ils à la charge du vendeur, même sans agence ?",
        a: "Oui. Les diagnostics obligatoires relèvent de l'obligation d'information du vendeur et restent à sa charge, qu'il passe ou non par une agence. PAP chiffre ce poste entre 200 et 700 € selon le type de bien, sa surface et le nombre de diagnostics nécessaires (page mise à jour le 15 avril 2025). L'état des risques, lui, est gratuit : il se remplit en ligne depuis le service public Géorisques.",
      },
      {
        q: "Peut-on demander un acompte à l'acheteur quand on vend sans agence ?",
        a: "Non, pas avant la fin du délai de rétractation de dix jours. Exiger ou recevoir un versement, ou même un engagement de versement, avant ce terme est puni d'une amende de 30 000 €. Deux exceptions seulement : une promesse conclue par l'intermédiaire d'un professionnel mandaté (notaire ou agent immobilier), ou des fonds consignés chez un professionnel disposant d'une garantie financière dédiée. Source : service-public.gouv.fr, fiche « Vente d'un logement en copropriété », vérifiée le 21 août 2025.",
      },
      {
        q: "Que risque-t-on si un document manque le jour de la signature ?",
        a: "Vous perdez la protection de la clause d'exclusion de garantie : si une pièce du dossier de diagnostic technique n'est pas remise, vous devez garantir le vice caché correspondant. Le cas de l'état des risques est plus lourd encore — s'il n'a pas été remis alors que le logement est en zone concernée, l'acquéreur peut demander l'annulation du contrat ou une diminution du prix. Et le délai de rétractation de dix jours ne démarre qu'une fois les sept documents de copropriété tous reçus. Source : service-public.gouv.fr, fiche « Vente d'un logement en copropriété », vérifiée le 21 août 2025.",
      },
      {
        q: "Combien coûtent les honoraires d'une agence pour vendre à Villeurbanne ?",
        a: "Chez nous, 9 000 € forfaitaires de 50 001 à 170 000 €, 6 % de 170 001 à 300 000 € et 5 % jusqu'à 500 000 €, à la charge du vendeur. Au prix médian d'un appartement villeurbannais — 195 000 € sur les ventes signées en 2025 — cela représente 11 700 €. Le barème complet est publié en ligne, tranche par tranche, et consultable avant tout mandat ; sur le marché, la commission se situe souvent entre 4 et 6 % du prix.",
      },
      {
        q: "Peut-on commencer à vendre seul, puis confier le bien à une agence ?",
        a: "Oui, c'est fréquent et ce n'est pas un échec : un bien mis en vente seul pendant quelques semaines donne une information utile, le nombre de contacts obtenus au prix affiché. Le point de vigilance est le prix de départ : un bien resté en ligne plusieurs semaines sans offre envoie un signal aux acheteurs, et le rattraper coûte souvent plus que les honoraires économisés. Mieux vaut donc vérifier le prix avant la mise en ligne qu'après.",
      },
    ],
  },
  {
    slug: "home-staging-vendre-plus-cher",
    title: "Home staging : est-ce que ça fait vraiment vendre plus cher ?",
    metaDescription:
      "Aucune étude publiée en France n'établit le gain de prix d'un home staging. Ce que la FNAIM a réellement publié, ce que mesure la seule enquête à méthode connue, et à partir de quel gain la dépense est remboursée au prix médian de Villeurbanne.",
    h1: "Home staging : est-ce que ça fait vraiment vendre plus cher ?",
    excerpt:
      "Le « +7 % » attribué à une étude FNAIM de janvier 2024 sur 1 820 transactions ne se retrouve pas chez la FNAIM : son seul contenu sur le sujet est une note du 15 avril 2014, sans méthode et sans aucun pourcentage de gain de prix. La seule enquête qui publie sa méthode est américaine, et 12 % de ses répondants ne constatent aucun effet. Le calcul de rentabilité au prix médian villeurbannais, et les huit gestes qui restent utiles.",
    date: "2026-05-14",
    updated: "2026-11-14",
    internalHref: "/vendre",
    internalLabel: "Préparer la vente de mon bien",
    blocks: [
      { type: "p", text: "**Aucune étude publiée en France n'établit qu'un home staging fait vendre plus cher, et le « +7 % » que reprennent la plupart des pages sur le sujet ne se retrouve nulle part chez la fédération à laquelle il est attribué.** Ce qui est documenté, c'est un effet sur le délai de vente, et un effet de prix nettement plus modeste mesuré aux États-Unis : 29 % des agents interrogés par la National Association of Realtors en 2025 déclarent une hausse de 1 à 10 % du montant proposé par les acheteurs, et 12 % des agents d'acheteurs ne constatent aucun effet." },
      { type: "p", text: "Cette page donne les sources que nous avons pu lire **à la source**, et elles sont deux : une note de revue de presse de la FNAIM du **15 avril 2014**, et le rapport **« 2025 Profile of Home Staging »** de la NAR du **6 mai 2025**. La première ne contient aucun pourcentage de gain de prix ; la seconde publie sa méthode. Vient ensuite le seul calcul qui tranche pour un vendeur villeurbannais : à partir de quel gain la prestation est remboursée. Les huit gestes concrets sont en fin de page." },

      { type: "h2", text: "Le home staging fait-il vraiment vendre plus cher ?" },
      { type: "p", text: "**Rien ne permet de l'affirmer avec un chiffre, en France.** Aucune étude française publiée avec sa méthode ne mesure l'écart de prix entre un bien mis en scène et le même bien vendu en l'état. Ce qui est mieux établi, c'est l'effet sur le **délai de vente** et sur la **marge de négociation** : deux grandeurs que l'on peut observer sans avoir besoin de vendre deux fois le même logement." },
      { type: "p", text: "C'est la limite de fond du sujet, et elle explique l'absence de chiffre solide : un logement ne se vend qu'une fois, dans un marché donné. L'écart de prix attribué à la mise en scène ne s'observe donc jamais directement — il se déduit toujours d'une comparaison entre des biens différents, ou d'une comparaison entre le prix obtenu et une estimation de départ, qui est elle-même une opinion." },
      { type: "p", text: "C'est aussi pourquoi le titre de cette page a changé en novembre 2026. Elle s'intitulait « 8 gestes qui font vendre plus cher » : c'était une promesse de résultat que nous ne savons pas sourcer, et nous préférons la retirer que la laisser en l'air." },

      { type: "h2", text: "D'où vient le chiffre de « +7 % » que l'on lit partout ?" },
      { type: "p", text: "**D'une étude attribuée à la FNAIM, datée de janvier 2024 et portant sur 1 820 transactions — que nous n'avons pas pu retrouver chez la FNAIM.** Le chiffre circule sous plusieurs formes incompatibles entre elles, toutes rattachées à la même étude : « environ +7 % au-dessus de l'estimation initiale contre +1,2 % en l'état », mais aussi « 8 à 12 % plus cher et 30 % plus vite », ou encore « une hausse de valeur de 5 à 15 % »." },
      { type: "p", text: "Quand une même source est créditée de trois fourchettes différentes, c'est en général que personne ne l'a lue. Recherche faite sur le site de la fédération, **le seul contenu de la FNAIM consacré au home staging que nous ayons trouvé est une note de revue de presse du 15 avril 2014**, et elle ne contient aucun pourcentage de gain de prix (son contenu exact est détaillé au paragraphe suivant)." },
      { type: "p", text: "Nous ne reprenons donc pas le « +7 % », et nous conseillons de se méfier de toute page qui l'avance sans lien vers le document d'origine. C'est le même réflexe que pour les prix au m² : nous avons déjà montré, chiffres en main, que [les prix au m² affichés en ligne pour Villeurbanne dépassent de 16 à 45 % les prix réellement signés](/blog/investir-locatif-lyon). Un chiffre sans source vérifiable n'est pas une donnée, c'est un argument commercial." },

      { type: "h2", text: "Qu'a réellement publié la FNAIM sur le home staging ?" },
      { type: "p", text: "**Trois éléments, dans une note de revue de presse datée du 15 avril 2014 : un propriétaire qui recourt au home staging « vend son bien en moins d'un mois, contre 127 jours dans le cadre d'une vente classique », « le coût du home staging varie entre 1 % et 4 % du prix de vente », et ce coût reste selon elle « moins onéreux qu'une négociation ».** La note ne donne ni taille d'échantillon, ni méthode, ni période d'observation." },
      { type: "p", text: "Deux précautions s'imposent avant de s'en servir. D'abord, ces chiffres ont **douze ans** : le délai de vente moyen a varié plusieurs fois entre 2014 et 2026, et un ordre de grandeur de délai vieillit vite. Ensuite — et c'est l'erreur de lecture la plus répandue — le « 1 % à 4 % » est un **coût**, pas un gain. Plusieurs pages le présentent comme une hausse de prix, ce qui inverse le sens de la phrase." },
      { type: "p", text: "C'est ce délai, et non le prix, que les sources publiées mesurent le plus mal : les durées de vente que l'on trouve pour Lyon vont de 26 à 202 jours selon la source consultée, et nous avons repris chacune pour dire ce qu'elle compte réellement dans [ce que les délais de vente publiés mesurent vraiment](/blog/vendre-vite-lyon)." },
      { type: "p", text: "Paradoxalement, c'est pourtant le seul des trois chiffres qui serve directement à décider, parce qu'il donne le ticket d'entrée. C'est celui que nous reprenons dans le calcul ci-dessous, en le datant." },

      { type: "h2", text: "Que dit la seule enquête sur le sujet dont la méthode est publiée ?" },
      { type: "p", text: "**Le rapport « 2025 Profile of Home Staging » de la National Association of Realtors, publié le 6 mai 2025, est à notre connaissance la seule enquête sur le home staging qui publie sa méthode. Elle est américaine, et son résultat sur le prix est beaucoup plus modeste que ce qui circule en France : 29 % des agents déclarent une hausse de 1 à 10 % du montant proposé par les acheteurs.** Du côté des agents d'acheteurs, 17 % constatent une hausse de 1 à 5 %, et **12 % ne constatent aucun effet**." },
      { type: "p", text: "La méthode est donnée sans détour, et elle invite à la prudence : en février 2025, la NAR a sollicité **49 806 agents** tirés au hasard et a retenu **1 266 réponses exploitables**, soit un taux de réponse de **2,5 %**, pour une marge d'erreur de ± 2,75 % à 95 % de confiance. Il s'agit donc d'une enquête d'**opinion de professionnels** : les agents rapportent ce qu'ils ont observé, pas un écart de prix calculé sur des transactions appariées." },
      { type: "p", text: "Deux limites à garder en tête avant de transposer ces chiffres à Villeurbanne : le marché américain pratique le home staging bien plus systématiquement que le marché français, et il porte majoritairement sur des maisons individuelles. Les résultats sur le **délai** et sur la **projection de l'acheteur** se transposent plus volontiers que ceux sur le prix." },
      {
        type: "table",
        caption: "Ce que mesure réellement le rapport 2025 Profile of Home Staging",
        source:
          "National Association of Realtors, « 2025 Profile of Home Staging », publié le 6 mai 2025. Enquête menée en février 2025 : 49 806 agents sollicités, 1 266 réponses exploitables (taux de réponse 2,5 %), marge d'erreur ± 2,75 % à 95 % de confiance. Relevé le 14 novembre 2026.",
        headers: ["Ce qui est observé", "Résultat publié"],
        rows: [
          ["Hausse du montant proposé par les acheteurs", "1 à 10 %, selon 29 % des agents"],
          ["Hausse constatée par les agents d'acheteurs", "1 à 5 %, selon 17 % d'entre eux"],
          ["**Aucun effet** sur le regard de l'acheteur", "**12 % des agents d'acheteurs**"],
          ["Effet sur le délai de vente", "49 % des agents de vendeurs constatent une réduction (30 % légère, 19 % forte)"],
          ["Projection de l'acheteur dans le logement", "Facilitée, selon 83 % des agents d'acheteurs"],
          ["Visite d'un bien déjà vu en ligne", "31 % des agents d'acheteurs notent des acheteurs plus enclins à visiter"],
          ["Coût médian d'une prestation", "1 500 $ (500 $ quand l'agent la réalise lui-même)"],
        ],
      },

      { type: "h2", text: "À partir de quel gain un home staging est-il remboursé à Villeurbanne ?" },
      { type: "p", text: "**Au prix médian d'un appartement villeurbannais — 195 000 € en 2025 — la fourchette de coût de 1 % à 4 % publiée par la FNAIM représente 1 950 € à 7 800 €. Il faut donc que la mise en scène fasse gagner au moins 1 % du prix pour rembourser la prestation la moins chère, et 4 % pour rembourser la plus chère.** C'est le seul calcul qui tranche, et il se fait avant de dépenser le premier euro." },
      { type: "p", text: "Le tableau ci-dessous convertit chaque point de pourcentage en euros sur ce prix médian, puis retranche les deux bornes de coût. Il n'a pas de ligne « +0 % » parce qu'elle se lit toute seule : sans effet sur le prix, vous perdez le coût de la prestation — et c'est le cas que rapportent 12 % des agents d'acheteurs interrogés par la NAR." },
      {
        type: "table",
        caption: "Ce que vaut chaque point de pourcentage sur un appartement villeurbannais au prix médian",
        source:
          "Calcul sur le prix médian d'un appartement vendu à Villeurbanne en 2025 (195 000 €), médiane DVF recalculée par Markus Immobilier. Bornes de coût : 1 % et 4 % du prix de vente, fourchette publiée par la FNAIM le 15 avril 2014.",
        headers: ["Gain de prix", "En euros sur 195 000 €", "Reste après un coût de 1 950 € (1 %)", "Reste après un coût de 7 800 € (4 %)"],
        rows: [
          ["+1 %", "1 950 €", "0 €", "− 5 850 €"],
          ["+2 %", "3 900 €", "+1 950 €", "− 3 900 €"],
          ["+3 %", "5 850 €", "+3 900 €", "− 1 950 €"],
          ["+5 %", "9 750 €", "+7 800 €", "+1 950 €"],
          ["+10 %", "19 500 €", "+17 550 €", "+11 700 €"],
        ],
      },
      { type: "p", text: "Et le calcul change avec la typologie, parce que le pourcentage porte sur un prix, pas sur une surface. Sur un **T1**, dont le prix médian villeurbannais est de **115 000 €**, la même fourchette de coût représente 1 150 € à 4 600 € — mais chaque point de pourcentage ne vaut plus que **1 150 €**. Sur un **T4** à **255 000 €**, le point vaut **2 550 €**, et un même devis de 3 000 € se rembourse donc plus facilement. **Plus le bien est petit, plus une prestation payante est difficile à rentabiliser**, et plus les gestes gratuits comptent." },

      { type: "h2", text: "Quels gestes de home staging comptent sur un appartement à Villeurbanne ?" },
      { type: "p", text: "**Ceux qui portent sur la lumière, le volume perçu, le rangement et les photos — parce qu'ici, l'immense majorité des logements vendus sont des appartements.** Sur les ventes de 2025, [95,7 % des logements vendus à Villeurbanne étaient des appartements](/blog/compromis-de-vente-delais), et la surface médiane vendue est de **62 m²**. Or une bonne moitié des conseils de home staging que l'on trouve en ligne portent sur ce qu'un appartement n'a pas : façade, allée, portail, jardin, boîte aux lettres, numéro de rue." },
      { type: "p", text: "Les huit gestes ci-dessous sont donc triés pour un appartement, et ils sont tous réalisables sans prestataire. Trois d'entre eux s'appuient sur des constats de l'enquête NAR citée plus haut : les pièces à traiter en priorité, la projection de l'acheteur et le poids des photos en ligne." },
      { type: "p", text: "Préparer un appartement avant les photos et les visites, geste par geste :" },
      {
        type: "steps",
        name: "Préparer un appartement avant les photos et les visites",
        items: [
          { name: "Désencombrer, pièce par pièce", text: "Sortez tout ce qui ne sert pas chaque jour : l'objectif n'est pas de ranger, c'est de rendre le volume lisible. Dans un 62 m², c'est le levier le plus efficace, et il est gratuit. Les surfaces planes — table basse, plan de travail, rebord de fenêtre, dessus de commode — sont celles qui se voient le plus sur une photo." },
          { name: "Dépersonnaliser sans vider", text: "Retirez photos de famille, diplômes, collections et objets personnels. L'enquête NAR relève que 83 % des agents d'acheteurs jugent la projection de l'acheteur facilitée par la mise en scène : c'est exactement ce que la dépersonnalisation sert à obtenir. Un logement entièrement vide, à l'inverse, se lit mal — gardez de quoi donner l'échelle des pièces." },
          { name: "Traiter en priorité le séjour, la chambre principale et la cuisine", text: "Ce sont les trois pièces que le rapport NAR 2025 identifie comme les plus souvent mises en scène, les chambres d'enfants et d'amis étant les moins prioritaires. Si votre temps est limité, c'est l'ordre à suivre." },
          { name: "Réparer les petits défauts visibles", text: "Poignée qui tourne dans le vide, joint de salle de bain noirci, interrupteur cassé, peinture écaillée, chasse d'eau qui coule. Pris séparément ce sont des détails ; accumulés, ils donnent l'impression d'un bien mal entretenu — et un argument de négociation gratuit." },
          { name: "Neutraliser les couleurs fortes", text: "Un mur rouge ou une pièce sombre fait travailler l'acheteur contre vous : il calcule des travaux. Des tons clairs et neutres sont le choix par défaut, et un pot de peinture reste la dépense la moins chère de cette liste." },
          { name: "Maximiser la lumière", text: "Rideaux et volets ouverts, vitres propres, ampoules de même température de couleur dans une même pièce, et une lampe d'appoint dans les angles sombres. Sur un appartement, la lumière remplace ce que la vue sur jardin apporte à une maison." },
          { name: "Nettoyer à fond, et neutraliser les odeurs", text: "Cuisine et salle de bain d'abord : ce sont les deux pièces où la saleté se lit immédiatement. Pour les odeurs, aérez longuement plutôt que de parfumer — un désodorisant fort est lu comme une tentative de masquer quelque chose. Tabac et animaux demandent un traitement en amont, pas le jour de la visite." },
          { name: "Soigner les photos avant la mise en ligne", text: "C'est la première impression, et elle précède la visite : le rapport NAR 2025 note que 31 % des agents d'acheteurs voient des acheteurs plus enclins à visiter un bien qu'ils ont déjà vu en ligne. Photographiez de jour, depuis l'angle de la pièce, à hauteur de poitrine, sans grand-angle déformant — un volume exagéré sur la photo se paie en déception à la visite." },
        ],
      },

      { type: "h2", text: "Faut-il faire le home staging avant ou après avoir fixé le prix ?" },
      { type: "p", text: "**Après avoir vérifié le prix, toujours. Aucune mise en scène ne rattrape un bien affiché au-dessus de son marché :** la seule enquête à méthode publiée mesure un effet de prix de l'ordre de quelques points, alors qu'un prix de départ surévalué de 10 ou 15 % est d'un tout autre ordre de grandeur. Dépenser 3 000 € de présentation pour corriger une erreur de prix de 25 000 € n'a pas de sens." },
      { type: "p", text: "À Villeurbanne, le prix médian d'un appartement vendu en 2025 est de **195 000 €** pour **62 m²**, soit **3 567 €/m²** — mais la médiane va de **2 738 €/m² à Cyprian – Les Brosses** à **3 923 €/m² à Ferrandière – Maisons-Neuves**, soit **43 % d'écart** entre les deux extrêmes de la commune. [Les chiffres par quartier](/blog/prix-immobilier-villeurbanne-2026) sont recalculés sur les ventes réellement signées, et notre [outil d'estimation](/estimation) part des ventes proches de votre adresse en moins de deux minutes." },
      { type: "p", text: "L'ordre qui fonctionne est donc : vérifier le prix, préparer le bien, photographier, publier. Les étapes de la vente elle-même sont détaillées dans [vendre son appartement à Lyon](/blog/vendre-appartement-lyon-etapes), et la question du mandat dans [mandat simple ou exclusif](/blog/mandat-simple-ou-exclusif)." },
    ],
    faq: [
      {
        q: "Le home staging fait-il vendre plus cher ?",
        a: "Aucune étude publiée en France ne l'établit avec un chiffre vérifiable. La seule enquête sur le sujet qui publie sa méthode est le rapport « 2025 Profile of Home Staging » de la National Association of Realtors, publié le 6 mai 2025 : 29 % des agents y déclarent une hausse de 1 à 10 % du montant proposé par les acheteurs, 17 % des agents d'acheteurs une hausse de 1 à 5 %, et 12 % d'entre eux aucun effet. C'est une enquête d'opinion de professionnels américains, pas une mesure de prix sur des transactions appariées.",
      },
      {
        q: "D'où vient le chiffre de +7 % attribué à une étude FNAIM ?",
        a: "Nous ne l'avons pas retrouvé chez la FNAIM. Le chiffre est présenté par plusieurs sites comme venant d'une étude de janvier 2024 portant sur 1 820 transactions, mais il circule sous des formes incompatibles entre elles (+7 % contre +1,2 %, « 8 à 12 % », « 5 à 15 % ») et aucune page ne renvoie au document d'origine. Recherche faite sur le site de la fédération, le seul contenu de la FNAIM consacré au home staging que nous ayons trouvé est une note de revue de presse du 15 avril 2014, qui ne contient aucun pourcentage de gain de prix.",
      },
      {
        q: "Combien coûte un home staging ?",
        a: "La seule fourchette française que nous ayons pu lire à la source est celle de la FNAIM, publiée le 15 avril 2014 : entre 1 % et 4 % du prix de vente. Au prix médian d'un appartement villeurbannais, 195 000 € en 2025, cela représente 1 950 € à 7 800 €. À titre de comparaison, le rapport NAR 2025 donne un coût médian de 1 500 $ pour une prestation, et 500 $ quand l'agent réalise la mise en scène lui-même.",
      },
      {
        q: "Le home staging fait-il vendre plus vite ?",
        a: "C'est l'effet le mieux documenté des deux. Le rapport NAR 2025 indique que 49 % des agents de vendeurs constatent une réduction du délai de vente, dont 30 % une réduction légère et 19 % une réduction forte. La FNAIM, dans sa note du 15 avril 2014, avançait une vente « en moins d'un mois, contre 127 jours dans le cadre d'une vente classique », mais sans publier ni méthode ni taille d'échantillon, et ce chiffre a aujourd'hui douze ans.",
      },
      {
        q: "Quels gestes faire en priorité sur un appartement ?",
        a: "Désencombrer pour rendre le volume lisible, puis traiter le séjour, la chambre principale et la cuisine — les trois pièces que le rapport NAR 2025 identifie comme les plus souvent mises en scène. Viennent ensuite la lumière, la réparation des petits défauts visibles et les photos. À Villeurbanne, où 95,7 % des logements vendus en 2025 étaient des appartements pour une surface médiane de 62 m², les conseils portant sur la façade, l'allée ou le jardin ne s'appliquent pas.",
      },
      {
        q: "Faut-il faire le home staging avant ou après avoir fixé le prix ?",
        a: "Après avoir vérifié le prix. L'effet de prix mesuré par la seule enquête à méthode publiée se compte en quelques points, alors qu'une surévaluation de départ se compte souvent en dizaines de milliers d'euros : la mise en scène ne corrige pas une erreur de prix. À Villeurbanne, la médiane d'un appartement va de 2 738 €/m² à Cyprian – Les Brosses à 3 923 €/m² à Ferrandière – Maisons-Neuves, soit 43 % d'écart : le quartier pèse davantage que la présentation.",
      },
    ],
  },
  {
    slug: "mandat-simple-ou-exclusif",
    title: "Mandat simple ou exclusif : durée, résiliation et pénalité",
    metaDescription:
      "Mandat simple ou exclusif : la durée d'engagement réelle, comment résilier après trois mois, le délai de rétractation de 14 jours et le plafond de la clause pénale.",
    h1: "Mandat simple ou exclusif : lequel choisir ?",
    excerpt:
      "Le mandat simple ouvre à plusieurs agences, l'exclusif en confie une seule. Durée d'engagement réelle, résiliation après trois mois, rétractation de 14 jours et plafond de la clause pénale, texte en main.",
    date: "2026-04-30",
    updated: "2026-12-06",
    internalHref: "/vendre",
    internalLabel: "Discuter de la vente de mon bien",
    blocks: [
      { type: "p", text: "**Le mandat simple vous laisse confier le bien à plusieurs agences et le vendre vous-même ; le mandat exclusif le confie à une seule agence.** Mais la différence qui compte le jour de la signature n'est pas celle-là : c'est que l'exclusivité fait entrer le mandat dans le régime de l'article 78 du décret du 20 juillet 1972 — droit de sortie après trois mois, préavis de quinze jours par lettre recommandée, et clause pénale plafonnée. Ce que ce régime dit exactement est repris ci-dessous, texte en main. Et si l'option qui vous tente est de vendre sans mandat du tout, le calcul chiffré est sur [vendre sans agence à Villeurbanne](/blog/vendre-sans-agence)." },

      { type: "h2", text: "Mandat simple ou mandat exclusif : qu'est-ce qui change concrètement ?" },
      { type: "p", text: "**Le mandat simple vous laisse signer avec plusieurs agences en même temps et vendre vous-même sans rien devoir ; le mandat exclusif réserve la vente à une seule agence.** Le reste des différences ne vient pas de l'étiquette du mandat mais des clauses qu'il contient : exclusivité, clause pénale, honoraires dus même sans l'intervention de l'agence. Ce sont ces clauses, et elles seules, qui déclenchent le régime protecteur de l'article 78." },
      { type: "table",
        caption: "Ce que chaque type de mandat implique réellement",
        source: "Décret n° 72-678 du 20 juillet 1972, article 78, version en vigueur depuis le 1er juillet 2015. Barème : barème public de l'agence.",
        headers: ["", "Mandat simple", "Mandat exclusif"],
        rows: [
          ["Nombre d'agences mandatées", "Plusieurs, en même temps", "Une seule"],
          ["Vendre vous-même à un acheteur que vous avez trouvé", "Libre, aucun honoraire dû", "Des honoraires peuvent rester dus si le mandat contient une clause « honoraires dus même sans l'intervention de l'intermédiaire »"],
          ["Droit de dénoncer après trois mois (préavis 15 jours, LRAR)", "Seulement si le mandat contient une clause d'exclusivité, une clause pénale ou une clause d'honoraires dus sans intervention", "Oui, par l'effet même de la clause d'exclusivité"],
          ["Clause pénale", "Possible, et alors plafonnée aux honoraires stipulés", "Possible, et alors plafonnée aux honoraires stipulés"],
          ["Nos honoraires de transaction", "Barème par tranches de prix", "Le même barème, aucune ligne distincte"],
        ],
      },

      { type: "h2", text: "Combien de temps suis-je engagé par un mandat exclusif ?" },
      { type: "p", text: "**Aucun texte n'impose une durée de trois mois. Ce que la loi fixe, c'est le moment où votre droit de sortie s'ouvre : passé un délai de trois mois à compter de la signature, chacune des deux parties peut dénoncer le mandat à tout moment, à condition d'en prévenir l'autre au moins quinze jours à l'avance par lettre recommandée avec demande d'avis de réception.** C'est l'article 78, alinéa 2, du décret n° 72-678 du 20 juillet 1972." },
      { type: "p", text: "La nuance change tout en pratique. On lit presque partout que « le mandat exclusif est de trois mois » : c'est un usage de marché, pas une règle. Un mandat peut parfaitement être signé pour six mois ou un an — cela ne vous enferme pas pour autant, puisque le droit de dénonciation s'ouvre de toute façon au bout de trois mois. Et il est réciproque : l'agence peut elle aussi s'en libérer dans les mêmes formes." },
      { type: "p", text: "Trois situations échappent à ce régime, et le décret les énumère limitativement : les mandats donnés pour la vente d'immeubles par lots, pour la souscription ou la première cession de parts ou d'actions de sociétés immobilières donnant vocation à l'attribution de locaux, et pour la location par fractions de locaux commerciaux d'un même ensemble commercial. Pour la vente d'un appartement ou d'une maison par un particulier, le régime des trois mois s'applique." },

      { type: "h2", text: "Comment résilier un mandat exclusif ?" },
      { type: "p", text: "**La résiliation suppose quatre vérifications et un courrier recommandé : la date de signature, les mentions de l'acte, la remise de votre exemplaire, puis la lettre avec avis de réception et quinze jours de préavis.** Aucune autre forme ne fait courir le préavis." },
      { type: "p", text: "Résilier un mandat exclusif de vente, dans l'ordre : les quatre vérifications, puis la lettre." },
      { type: "steps",
        name: "Résilier un mandat exclusif de vente",
        items: [
          { name: "Vérifier la date de signature", text: "Le droit de dénonciation de l'article 78 ne s'ouvre qu'une fois passé un délai de trois mois à compter de la signature du mandat. Avant ce terme, votre sortie dépend des clauses du contrat et non du décret." },
          { name: "Relire les modalités de dénonciation dans l'acte", text: "Elles doivent y figurer en caractères très apparents, tout comme la clause pénale. La Cour de cassation juge que cette exigence est posée à peine de nullité du mandat (1re chambre civile, 24 mai 1989, pourvoi n° 88-10.126)." },
          { name: "Vérifier que votre exemplaire vous a bien été remis", text: "L'article 78 ne donne effet à la clause d'exclusivité, à la clause pénale et à la clause d'honoraires dus sans intervention que si elles résultent d'une stipulation expresse d'un mandat dont un exemplaire a été remis au mandant. Sans cette remise, la clause ne produit pas d'effet." },
          { name: "Envoyer la dénonciation par lettre recommandée avec avis de réception", text: "Le texte impose cette forme et un préavis d'au moins quinze jours. Un courriel, un appel ou un courrier simple ne font pas courir le préavis." },
          { name: "Compter le préavis et conserver l'avis de réception", text: "Le mandat prend fin au terme des quinze jours. L'avis de réception est la seule pièce qui date le point de départ du préavis : gardez-le jusqu'à la vente." },
        ],
      },

      { type: "h2", text: "Puis-je me rétracter dans les quatorze jours après avoir signé un mandat ?" },
      { type: "p", text: "**Cela dépend d'un seul élément : l'endroit où vous avez signé. Un mandat signé chez vous est un contrat conclu hors établissement, et vous disposez alors de quatorze jours pour vous rétracter sans motif et sans frais. Un mandat signé dans les locaux de l'agence n'ouvre, lui, aucun droit de rétractation.** Le délai est fixé par l'article L221-18 du code de la consommation et court, pour une prestation de services, à compter de la conclusion du contrat." },
      { type: "p", text: "C'est le point que l'on lit le plus souvent à l'envers, sous la forme « quatorze jours uniquement en cas de démarchage ». L'article L221-1, 2° a) du code de la consommation définit le contrat hors établissement comme tout contrat conclu dans un lieu qui n'est pas celui où le professionnel exerce son activité en permanence ou de manière habituelle, **même à la suite d'une sollicitation du consommateur**. Avoir vous-même demandé à l'agent de passer chez vous ne vous prive donc pas du délai." },
      { type: "p", text: "Dernière précision utile : si l'information sur le droit de rétractation ne vous a pas été donnée, le délai est prolongé de douze mois. Et si l'information vous parvient pendant cette prolongation, un nouveau délai de quatorze jours court à compter de sa réception." },

      { type: "h2", text: "Que risque-t-on en vendant soi-même pendant un mandat exclusif ?" },
      { type: "p", text: "**Une somme contractuelle, et elle est plafonnée : la clause pénale ne peut pas prévoir un montant supérieur aux honoraires stipulés pour l'opération.** C'est écrit à l'article 78, alinéa 1, du décret du 20 juillet 1972. Autrement dit, le pire des cas est de payer les honoraires que vous auriez payés en vendant par l'agence — jamais davantage." },
      { type: "p", text: "Encore faut-il que la clause soit valable, et le texte pose trois conditions cumulatives : une stipulation expresse, la remise d'un exemplaire du mandat au mandant, et une mention en caractères très apparents. L'arrêt du 24 mai 1989 ajoute une conséquence rarement rappelée : la nullité de l'obligation principale entraîne celle de la clause pénale. Une rémunération qui n'est pas déterminable à la seule lecture du mandat — par simple renvoi à un tarif affiché, par exemple — fait donc tomber la pénalité avec elle." },

      { type: "h2", text: "Et le mandat semi-exclusif ?" },
      { type: "p", text: "**Le mandat semi-exclusif n'est pas défini par la loi : c'est un mandat exclusif dont une clause réserve au propriétaire le droit de vendre lui-même.** Il n'existe donc aucun régime juridique « semi-exclusif » à invoquer. Ce qui s'applique à vous dépend uniquement des clauses réellement écrites dans votre acte." },
      { type: "p", text: "La conséquence pratique est simple : lisez les clauses, pas l'étiquette. Un mandat intitulé « semi-exclusif » qui contient une clause d'honoraires dus même sans l'intervention de l'agence vous expose exactement comme un exclusif classique." },

      { type: "h2", text: "À Villeurbanne, le type de mandat change-t-il le prix de vente ?" },
      { type: "p", text: "**Non. Le mandat fixe qui a le droit de vendre et pendant combien de temps il ne peut pas être dénoncé ; il n'a aucun effet sur le prix auquel les acheteurs signent.** Ce que les acheteurs ont effectivement signé à Villeurbanne en 2025, c'est une médiane de 3 567 €/m² sur 1 875 ventes d'appartements, pour un prix médian de 195 000 € et une surface médiane de 62 m². Source : base DVF (demandes de valeurs foncières), Etalab / data.gouv.fr, commune 69266, dernière année complète publiée." },
      { type: "p", text: "**La médiane communale ne suffit pourtant pas à juger le prix inscrit dans un mandat, parce que l'écart entre quartiers villeurbannais atteint 43 %.** Sur les sept quartiers dont nous publions la médiane 2025, elle va de 2 738 €/m² à Cyprian – Les Brosses (53 ventes) à 3 923 €/m² à Ferrandière – Maisons-Neuves (187 ventes), avec entre les deux Gratte-Ciel – Dedieu – Charmettes à 3 846 €/m² (655 ventes), Charpennes – Tonkin à 3 524 €/m² (200 ventes), Perralière – Grandclément à 3 375 €/m² (330 ventes), Buers – Croix-Luizet à 3 271 €/m² (223 ventes) et Cusset – Bonnevay à 3 171 €/m² (213 ventes). Une fourchette donnée pour la commune entière part donc au-dessus de la médiane de cinq de ces sept quartiers dès qu'elle commence à 3 800 €/m², et son haut dépasse la médiane des sept dès qu'il atteint 4 500 €/m²." },
      { type: "p", text: "**C'est à cet endroit que le délai de trois mois de l'article 78 cesse d'être une formalité : pendant ces trois mois, le mandat exclusif ne peut pas être dénoncé, et le prix qui y est écrit ne change que par un avenant signé des deux parties.** Un contrat ne se modifie en effet que du consentement mutuel des parties, ou pour les causes que la loi autorise (code civil, article 1193). La question à trancher avant de signer n'est donc pas « simple ou exclusif », c'est « à quelle médiane de quartier mon prix se compare-t-il » : [les sept médianes de quartier, et l'ordre de grandeur qu'elles donnent pour un T2 et un T3](/estimation-immobiliere-villeurbanne)." },
      { type: "h2", text: "Le type de mandat change-t-il le montant des honoraires ?" },
      { type: "p", text: "**Chez nous, non : notre barème de transaction ne dépend que du prix de vente.** 9 000 € forfaitaires de 50 001 à 170 000 €, 6 % de 170 001 à 300 000 €, 5 % jusqu'à 500 000 € — et aucune ligne « mandat simple » ou « mandat exclusif ». [Le barème complet](/honoraires) est publié tranche par tranche et consultable avant toute signature." },
      { type: "p", text: "C'est une vérification à faire partout, et pas seulement chez nous : rien n'interdit à une agence de tarifer différemment les deux mandats. Posez la question avant de signer, et demandez le barème écrit." },

      { type: "h2", text: "Notre conseil" },
      { type: "p", text: "**L'exclusivité se justifie quand elle achète de l'engagement, pas quand elle achète du temps.** Une agence qui obtient l'exclusivité concentre ses moyens sur un seul bien, et c'est tout l'intérêt du dispositif. Mais à Villeurbanne, le levier qui décide d'une vente reste le prix de départ, pas le type de mandat : [les médianes réellement signées par quartier](/blog/prix-immobilier-villeurbanne-2026) sont le vrai point de départ de la discussion." },
      { type: "p", text: "Avant de signer, trois vérifications suffisent : que les modalités de dénonciation figurent en caractères très apparents, que votre exemplaire vous soit remis le jour même, et que le barème ne dépende pas du type de mandat. Nous en parlons volontiers au 04 78 37 13 67, et [notre façon de mener une vente](/vendre) est décrite étape par étape." },
      { type: "p", text: "Sources : décret n° 72-678 du 20 juillet 1972, article 78, dans sa version en vigueur depuis le 1er juillet 2015 (décret n° 2015-724 du 24 juin 2015) ; code de la consommation, articles L221-1 et L221-18 ; Cour de cassation, 1re chambre civile, 24 mai 1989, pourvoi n° 88-10.126 ; code civil, article 1193 ; base DVF (demandes de valeurs foncières), Etalab / data.gouv.fr, ventes d'appartements enregistrées en 2025 sur la commune de Villeurbanne (69266). Textes consultés sur Légifrance le 8 novembre 2026, article 1193 vérifié à la source le 6 décembre 2026." },
    ],
    faq: [
      {
        q: "Combien de temps suis-je engagé par un mandat exclusif ?",
        a: "Aucun texte n'impose une durée de trois mois. Passé un délai de trois mois à compter de la signature, chacune des deux parties peut dénoncer le mandat à tout moment, en prévenant l'autre au moins quinze jours à l'avance par lettre recommandée avec demande d'avis de réception. Un mandat signé pour six mois ou un an ne vous enferme donc pas au-delà de ce terme. Source : décret n° 72-678 du 20 juillet 1972, article 78, alinéa 2.",
      },
      {
        q: "Comment résilier un mandat exclusif de vente ?",
        a: "Par lettre recommandée avec avis de réception, avec un préavis d'au moins quinze jours, une fois passé le délai de trois mois suivant la signature. Un courriel, un appel ou un courrier simple ne font pas courir le préavis. Vérifiez au préalable que les modalités de dénonciation figurent dans l'acte en caractères très apparents : la Cour de cassation juge cette exigence posée à peine de nullité du mandat (1re chambre civile, 24 mai 1989, n° 88-10.126).",
      },
      {
        q: "Peut-on se rétracter dans les 14 jours après avoir signé un mandat de vente ?",
        a: "Cela dépend de l'endroit où vous avez signé. Un mandat signé chez vous est un contrat conclu hors établissement et ouvre un délai de rétractation de quatorze jours, sans motif ni frais, à compter de la conclusion du contrat. Un mandat signé dans les locaux de l'agence n'ouvre aucun droit de rétractation. Avoir vous-même demandé à l'agent de se déplacer ne vous prive pas du délai : le code de la consommation vise le contrat conclu hors des locaux du professionnel même à la suite d'une sollicitation du consommateur. Sources : code de la consommation, articles L221-1, 2° a) et L221-18.",
      },
      {
        q: "Que risque-t-on en vendant soi-même pendant un mandat exclusif ?",
        a: "Le paiement de la clause pénale prévue au mandat, qui ne peut pas excéder les honoraires stipulés pour l'opération. Le pire des cas est donc de payer les honoraires que vous auriez payés en vendant par l'agence, jamais davantage. Cette clause n'a d'effet qu'à trois conditions cumulatives : une stipulation expresse, la remise d'un exemplaire du mandat au mandant, et une mention en caractères très apparents. Source : décret n° 72-678 du 20 juillet 1972, article 78, alinéa 1.",
      },
      {
        q: "Qu'est-ce qu'un mandat semi-exclusif ?",
        a: "C'est un mandat exclusif dont une clause réserve au propriétaire le droit de vendre lui-même. Le mandat semi-exclusif n'est pas défini par la loi : il n'existe aucun régime juridique propre à invoquer, et ce qui s'applique dépend uniquement des clauses réellement écrites dans l'acte. Un mandat intitulé « semi-exclusif » qui contient une clause d'honoraires dus même sans l'intervention de l'agence expose comme un exclusif classique.",
      },
      {
        q: "Le mandat simple ou exclusif change-t-il le montant des honoraires d'agence ?",
        a: "Chez Markus Immobilier, non : le barème de transaction ne dépend que du prix de vente — 9 000 € forfaitaires de 50 001 à 170 000 €, 6 % de 170 001 à 300 000 €, 5 % jusqu'à 500 000 € — et ne comporte aucune ligne distinguant mandat simple et mandat exclusif. Rien n'interdit toutefois à une autre agence de tarifer différemment les deux mandats : demandez le barème écrit avant de signer.",
      },
      {
        q: "Le mandat exclusif permet-il de vendre plus cher à Villeurbanne ?",
        a: "Non. Le type de mandat fixe qui a le droit de vendre et pendant combien de temps le mandat ne peut pas être dénoncé ; il n'a pas d'effet sur le prix auquel les acheteurs signent. À Villeurbanne, les ventes d'appartements enregistrées dans la base DVF en 2025 donnent une médiane de 3 567 €/m² sur 1 875 ventes, et cette médiane va de 2 738 €/m² à Cyprian – Les Brosses à 3 923 €/m² à Ferrandière – Maisons-Neuves, soit 43 % d'écart entre quartiers. Ce qu'un mandat exclusif engage, c'est le prix écrit dans l'acte : pendant les trois mois où il ne peut pas être dénoncé, ce prix ne change que par un avenant signé des deux parties (code civil, article 1193).",
      },
    ],
  },
  {
    slug: "compromis-de-vente-delais",
    title: "Compromis de vente : délais, rétractation et points de vigilance",
    metaDescription:
      "Le délai de rétractation de 10 jours ne part pas de votre signature, et un document de copropriété manquant ne le reporte pas toujours : ce que disent L271-1, L721-3 et la Cour de cassation.",
    h1: "Compromis de vente : délais et rétractation",
    excerpt:
      "L'avant-contrat qui engage vendeur et acheteur. Le délai de rétractation de 10 jours ne commence ni à la signature ni à la réception de la lettre, mais le lendemain de sa PREMIÈRE PRÉSENTATION — même si l'acheteur ne va jamais la retirer (Cour de cassation, 14 février 2018). Et contrairement à ce que publient la plupart des pages, tous les documents de copropriété ne reportent pas ce délai : seuls ceux des 1° et 2° du II de l'article L721-2 le font. À Villeurbanne, où 95,7 % des logements vendus en 2025 étaient des appartements, cette distinction décide du calendrier de presque chaque vente.",
    date: "2026-04-16",
    updated: "2026-11-12",
    internalHref: "/acheter",
    internalLabel: "Acheter avec un accompagnement",
    blocks: [
      { type: "p", text: "**Le compromis de vente est l'avant-contrat qui engage vendeur et acheteur ; l'acheteur non professionnel dispose ensuite de 10 jours calendaires pour se rétracter sans justification ni pénalité.** Ce délai ne part pas de la signature : il commence le lendemain de la première présentation de la lettre recommandée qui notifie l'acte à l'acquéreur. Et il peut être repoussé si le vendeur n'a pas remis certains documents de copropriété — mais pas tous, contrairement à ce que publient la plupart des pages sur le sujet." },
      { type: "p", text: "Cette page expose ce que disent les textes et la jurisprudence au 12 novembre 2026 : l'**article L271-1 du code de la construction et de l'habitation** (version en vigueur depuis le 25 novembre 2018), l'**article L721-3** du même code (en vigueur depuis le 29 août 2015), l'**article L313-41 du code de la consommation** (en vigueur depuis le 1ᵉʳ juillet 2016), deux arrêts publiés au bulletin de la Cour de cassation, et les fiches service-public.gouv.fr **F2965** (vérifiée le 10 avril 2026) et **F37190** (vérifiée le 19 septembre 2025). Elle ajoute une donnée locale que personne d'autre ne publie sur ce sujet : la part des ventes villeurbannaises que la règle des documents de copropriété concerne réellement." },
      { type: "h2", text: "À partir de quand courent mes 10 jours de rétractation ?" },
      { type: "p", text: "**À partir du lendemain de la première présentation de la lettre recommandée qui vous notifie le compromis — pas de votre signature, et pas de la date à laquelle vous récupérez le courrier.** Si l'acte vous est remis en main propre par un professionnel mandaté pour cela, le délai court du lendemain de cette remise. Ce sont les termes exacts de l'article L271-1 du code de la construction et de l'habitation." },
      { type: "p", text: "Les 10 jours sont **calendaires** : samedis, dimanches et jours fériés comptent (fiche F2965). Si le dernier jour tombe un samedi, un dimanche ou un jour férié, il est prolongé jusqu'au premier jour ouvrable suivant, par application des articles 640 à 647-1 du code de procédure civile auxquels la fiche officielle renvoie. Pendant ces 10 jours, l'acheteur peut renoncer sans motif et sans pénalité, en notifiant sa rétractation par lettre recommandée avec avis de réception ou par un moyen offrant des garanties équivalentes pour la détermination de la date de réception." },
      { type: "h2", text: "Je n'ai pas retiré la lettre recommandée : mon délai a-t-il commencé quand même ?" },
      { type: "p", text: "**Oui. La Cour de cassation l'a jugé le 14 février 2018 : un acquéreur régulièrement avisé du passage du facteur qui s'abstient d'aller retirer son pli ne peut pas soutenir que le délai n'a jamais couru.** C'est le point de départ légal — la première présentation — qui compte, pas la réception effective. Aller chercher la lettre trois semaines plus tard ne repousse donc pas la date de fin." },
      { type: "p", text: "L'arrêt est instructif par ce qu'il a coûté. Un notaire avait notifié le compromis à deux acquéreurs ; le pli adressé à l'un d'eux n'avait jamais été retiré. Les acquéreurs ayant refusé de signer l'acte, la venderesse avait d'abord perdu son action en clause pénale faute de notification régulière, puis s'était retournée contre le notaire — et la cour d'appel lui avait donné raison. La Cour de cassation a cassé cette décision : l'acquéreur ayant été **régulièrement avisé**, la notification était valable et le notaire n'avait commis aucune faute. Source : Cour de cassation, 1ʳᵉ chambre civile, 14 février 2018, pourvoi n° 17-10.514, publié au bulletin (Bull. 2018, I, n° 28)." },
      { type: "p", text: "Conséquence pratique pour un acheteur : la date qui vous engage n'est pas celle que vous connaissez le mieux. Conservez l'avis de passage et demandez au notaire la date de **première présentation** figurant sur le suivi de l'envoi — c'est elle, et elle seule, qui fixe votre dernier jour utile." },
      { type: "h2", text: "Un document de copropriété manquant repousse-t-il vraiment mon délai ?" },
      { type: "p", text: "**Seuls deux des sept blocs de documents exigibles ont cet effet.** L'article L721-3 du code de la construction et de l'habitation est explicite : si les documents et informations mentionnés **aux 1° et 2° du II de l'article L721-2** ne sont pas remis au plus tard à la signature de la promesse, le délai de rétractation de l'article L271-1 ne court qu'à compter du lendemain de leur communication. Les 3° à 7° — carnet d'entretien, notice d'information, diagnostic technique global, plan pluriannuel de travaux — sont obligatoires, mais leur absence ne remet pas l'horloge à zéro." },
      { type: "p", text: "C'est une nuance que presque toutes les pages du sujet écrasent en écrivant « tant que tous les documents n'ont pas été remis ». Comptés pièce par pièce, les documents des 1° et 2° font exactement **sept** — trois pour l'organisation de l'immeuble, quatre pour les informations financières — et ce sont eux, et eux seuls, dont la remise commande le point de départ du délai. Nous en donnons la liste détaillée, du côté des obligations du vendeur, dans [notre page sur les diagnostics et documents obligatoires](/blog/diagnostics-obligatoires-vente). Depuis le 1ᵉʳ janvier 2024, le II de l'article L721-2 compte en revanche **sept blocs numérotés**, dont le plan pluriannuel de travaux issu de la loi du 22 août 2021 : les blocs 3° à 7° sont obligatoires, mais leur absence ne décale rien." },
      {
        type: "table",
        caption: "Les sept blocs du II de l'article L721-2, et ceux qui reportent réellement le délai de rétractation",
        source: "Articles L721-2 (version en vigueur depuis le 1ᵉʳ janvier 2024, modifié par la loi n° 2021-1104 du 22 août 2021, art. 171) et L721-3 du code de la construction et de l'habitation, Légifrance, consultés le 12 novembre 2026.",
        headers: ["Bloc", "Contenu", "Reporte le délai de rétractation ?"],
        rows: [
          ["1°", "Organisation de l'immeuble : fiche synthétique de la copropriété, règlement de copropriété et état descriptif de division publiés, procès-verbaux d'assemblée générale des trois dernières années", "Oui"],
          ["2°", "Informations financières : charges courantes et hors budget payées par le vendeur sur les deux exercices précédents, sommes dues au syndicat par l'acquéreur, état global des impayés et de la dette fournisseurs, part de fonds de travaux rattachée au lot", "Oui"],
          ["3°", "Carnet d'entretien de l'immeuble", "Non"],
          ["4°", "Notice d'information sur les droits et obligations des copropriétaires", "Non"],
          ["5°", "Conclusions du diagnostic technique global, le cas échéant", "Non"],
          ["6°", "Plan pluriannuel de travaux", "Non"],
          ["7°", "À défaut, projet de plan pluriannuel de travaux s'il a été élaboré", "Non"],
        ],
      },
      { type: "p", text: "Deux précisions que le texte ajoute et qui changent des situations concrètes. Les documents des 1° et 3° à 7° **ne sont pas exigibles** si l'acquéreur est déjà propriétaire d'au moins un lot dans la même copropriété — cas fréquent quand un propriétaire rachète le studio voisin. Et pour un **lot annexe** (cave, garage, parking), seuls restent dus la fiche synthétique, le règlement et l'état descriptif de division, ainsi que les informations financières : le reste tombe. Les montants eux-mêmes du 2° sont ceux que nous détaillons dans [notre page sur les charges de copropriété](/blog/charges-copropriete)." },
      { type: "p", text: "🟢 **Et voici pourquoi cette distinction compte particulièrement ici.** Sur les **1 961 logements vendus à Villeurbanne en 2025**, **1 876 étaient des appartements, soit 95,7 %**, contre 85 maisons (4,3 %). Un appartement est, sauf cas rares, un lot de copropriété : la règle de l'article L721-3 gouverne donc le point de départ du délai de rétractation dans **plus de dix-neuf ventes de logement sur vingt** dans la commune. Source : base DVF (data.gouv.fr / Etalab), commune 69266, extraction du 12 novembre 2026, ventes à une seule ligne de logement, surface ≥ 10 m², prix au m² retenu entre 800 et 12 000 €." },
      { type: "h2", text: "Le vendeur peut-il se rétracter, lui ?" },
      { type: "p", text: "**En principe non : il est définitivement engagé à vendre dès qu'il signe le compromis.** La seule exception est une clause de faculté de rétractation ou de dédit inscrite à son profit dans l'acte lui-même — elle se négocie avant la signature, jamais après. Source : service-public.gouv.fr, fiche F2965 « Promesse de vente d'un logement existant : promesse unilatérale ou compromis », vérifiée le 10 avril 2026." },
      { type: "p", text: "Le droit de rétractation est asymétrique parce qu'il protège l'acquéreur **non professionnel** d'un logement, pas les deux parties. Et l'obligation d'informer l'acquéreur de ce droit n'est pas décorative : l'article L271-1 prévoit une amende administrative dont le montant « ne peut excéder 3 000 euros pour une personne physique et 15 000 euros pour une personne morale » en cas de manquement. Côté vendeur, le décompte à surveiller n'est donc pas sa propre signature mais une date de notification qu'il ne maîtrise pas — nous le détaillons sous l'angle du vendeur sur [ce qu'il reste vraiment au vendeur](/vendre)." },
      { type: "h2", text: "Que se passe-t-il si ma banque refuse le prêt ?" },
      { type: "p", text: "**La vente est annulée et tout ce que vous avez versé vous est rendu — « immédiatement et intégralement », « sans retenue ni indemnité ».** Ce sont les mots de l'article L313-41 du code de la consommation : dès que le compromis indique que le prix est payé, même partiellement, à l'aide d'un prêt, la vente est conclue sous condition suspensive de son obtention. Le même article impose une durée minimale : cette condition ne peut pas être ouverte **moins d'un mois** à compter de la signature de l'acte, ou de son enregistrement lorsqu'un acte sous seing privé doit être enregistré sous peine de nullité." },
      { type: "p", text: "Un mois est le plancher légal, pas la pratique : les compromis prévoient le plus souvent 45 à 60 jours, ce qui correspond au temps réel d'instruction d'un dossier bancaire. ⚠️ **Négocier un délai plus court n'achète rien de sûr** : si la condition n'est pas réalisée dans le temps imparti, c'est l'acheteur qui doit démontrer avoir fait les démarches conformes aux caractéristiques inscrites au compromis (montant, taux, durée). Vérifiez donc que ces caractéristiques correspondent à ce que votre banque peut réellement financer — et pas à un chiffre optimiste." },
      { type: "p", text: "🟡 **Le piège symétrique, celui de l'acheteur qui n'emprunte pas.** Quand l'acquéreur déclare se passer de prêt, la loi exige en principe une mention écrite de sa main : à défaut, le contrat est réputé conclu sous condition suspensive de prêt, ce qui lui permet de sortir. Mais la Cour de cassation a jugé le 18 mars 2021 que cette formalité **ne s'applique pas à une promesse de vente reçue en la forme authentique par un notaire**. Dans cette affaire, la renonciation était dactylographiée et non manuscrite ; les acquéreurs réclamaient la restitution de 129 600 € d'indemnité d'immobilisation, et la cour d'appel leur avait donné raison avant d'être censurée. Source : Cour de cassation, 3ᵉ chambre civile, 18 mars 2021, pourvoi n° 20-16.354, publié au bulletin." },
      { type: "h2", text: "Combien de temps entre le compromis et la signature chez le notaire ?" },
      { type: "p", text: "**Aucun délai légal ne s'impose : « les parties fixent librement ce délai », écrit la fiche F2965.** En pratique, comptez 2 à 3 mois, le temps des vérifications et du financement. Le seul endroit de France où la loi plafonne vraiment ce délai est l'Alsace-Moselle — un compromis sous signature privée doit y être suivi d'un acte authentique dans les 6 mois — et le Rhône n'en fait pas partie." },
      { type: "p", text: "Côté vendeur, la signature du compromis est la dernière des sept étapes d'une vente, et ce sont les six précédentes qui décident de la date à laquelle on y arrive : prix de départ, mandat, DPE, mentions de l'annonce, visites, offre écrite. Elles sont posées dans l'ordre, avec ce que chacune impose, sur [les étapes pour vendre un appartement à Lyon et Villeurbanne](/blog/vendre-appartement-lyon-etapes)." },
      { type: "p", text: "Mais trois délais, eux, ne se négocient pas, et ce sont eux qui expliquent le calendrier plutôt que la lenteur supposée des notaires : les **10 jours** de rétractation, le **mois** minimum de la condition suspensive de prêt, et les **deux mois** du droit de préemption urbain à compter de la déclaration d'intention d'aliéner. Ce dernier concerne toutes les ventes villeurbannaises, et il est tenu non par la Ville mais par la Métropole de Lyon ; une simple demande de pièces complémentaires peut le suspendre et l'allonger. Nous le détaillons, avec les actes qui le fondent, sur [vendre un logement loué et le droit de préemption à Villeurbanne](/blog/vendre-logement-loue-droit-preemption-villeurbanne)." },
      { type: "h2", text: "Quand verse-t-on le dépôt de garantie, et que devient-il ?" },
      { type: "p", text: "**Il n'est pas obligatoire, se situe en général entre 5 et 10 % du prix, et il ne doit pas vous être réclamé avant la fin du délai de rétractation.** La fiche F37190 est nette sur ce point : exiger ou recevoir un paiement avant l'expiration de ce délai est passible d'une amende de 30 000 €, sauf lorsque la somme est maniée par un professionnel disposant d'une garantie financière affectée — ce qui est le cas du compte séquestre d'un notaire ou d'une agence." },
      { type: "p", text: "Si vous vous rétractez après avoir versé un acompte, le professionnel qui le détient doit vous le restituer dans un **délai maximum de 21 jours**, compté à partir du lendemain de la date de la rétractation. Et si c'est une condition suspensive qui ne se réalise pas, la restitution est intégrale, sans retenue ni indemnité (article L313-41 pour la condition de prêt). Source : service-public.gouv.fr, fiche F37190 « Achat d'un logement en copropriété », vérifiée le 19 septembre 2025." },
      { type: "h2", text: "Comment calculer soi-même la date de fin de mon délai de rétractation ?" },
      { type: "p", text: "**Quatre informations suffisent, et une seule est difficile à obtenir : la date de première présentation du pli.** Le reste est mécanique. Voici le décompte, dans l'ordre où il se fait." },
      { type: "p", text: "Calculer la date de fin de son délai de rétractation après un compromis de vente, en cinq temps :" },
      {
        type: "steps",
        name: "Calculer la date de fin de son délai de rétractation après un compromis de vente",
        items: [
          { name: "Récupérer la date de première présentation", text: "Demandez au notaire ou à l'agence la date de première présentation de la lettre recommandée qui vous notifie le compromis — pas la date d'envoi, pas celle du retrait. Elle figure sur le suivi de l'envoi. Si l'acte vous a été remis en main propre par un professionnel mandaté, retenez la date de cette remise." },
          { name: "Vérifier si les documents des 1° et 2° étaient joints", text: "Contrôlez que la fiche synthétique de la copropriété, le règlement de copropriété et l'état descriptif de division publiés, les procès-verbaux des trois dernières années et les informations financières du 2° vous ont bien été remis au plus tard à la signature. S'il en manque un, le délai ne court qu'à compter du lendemain de la communication du document manquant (article L721-3). L'absence du carnet d'entretien, de la notice d'information, du diagnostic technique global ou du plan pluriannuel de travaux ne change rien à ce décompte." },
          { name: "Partir du lendemain, puis compter 10 jours calendaires", text: "Le jour 1 est le lendemain de la date retenue à l'étape précédente. Comptez ensuite 10 jours en incluant samedis, dimanches et jours fériés : le délai est calendaire (fiche F2965)." },
          { name: "Décaler si le dernier jour n'est pas ouvrable", text: "Si le dixième jour tombe un samedi, un dimanche ou un jour férié, votre dernier jour utile est le premier jour ouvrable suivant, par application des articles 640 à 647-1 du code de procédure civile." },
          { name: "Envoyer la rétractation en recommandé, dans le délai", text: "Notifiez votre renoncement par lettre recommandée avec avis de réception, ou par un moyen offrant des garanties équivalentes pour la détermination de la date de réception, avant la fin de ce dernier jour. Aucun motif n'a à être donné et aucune pénalité n'est due." },
        ],
      },
      { type: "p", text: "Un acheteur qui connaît ces quatre informations ne discute plus un calendrier : il le vérifie. C'est aussi ce que nous faisons systématiquement pour les acquéreurs que nous accompagnons — relire la notification, pointer les documents des 1° et 2°, et poser la date de fin noir sur blanc avant que la question se pose." },
    ],
    faq: [
      {
        q: "Les 10 jours de rétractation sont-ils des jours ouvrés ou des jours calendaires ?",
        a: "Des jours calendaires : samedis, dimanches et jours fériés comptent dans le décompte (fiche service-public.gouv.fr F2965, vérifiée le 10 avril 2026). Seule exception au décompte brut : si le dixième jour tombe un samedi, un dimanche ou un jour férié, le délai est prolongé jusqu'au premier jour ouvrable suivant, par application des articles 640 à 647-1 du code de procédure civile.",
      },
      {
        q: "Je n'ai jamais retiré la lettre recommandée du notaire : mon délai de rétractation a-t-il couru ?",
        a: "Oui. L'article L271-1 du code de la construction et de l'habitation fait courir le délai à compter du lendemain de la PREMIÈRE PRÉSENTATION de la lettre, pas de sa réception. La Cour de cassation l'a confirmé le 14 février 2018 : un acquéreur régulièrement avisé du passage du facteur, qui s'abstient d'aller retirer son pli, ne peut pas soutenir que le délai n'a jamais commencé (1ʳᵉ chambre civile, pourvoi n° 17-10.514, publié au bulletin).",
      },
      {
        q: "Le vendeur a oublié le carnet d'entretien de l'immeuble : mon délai de rétractation repart-il à zéro ?",
        a: "Non. L'article L721-3 du code de la construction et de l'habitation ne reporte le délai que si les documents et informations des 1° et 2° du II de l'article L721-2 manquent, c'est-à-dire ceux relatifs à l'organisation de l'immeuble (fiche synthétique, règlement de copropriété et état descriptif de division publiés, procès-verbaux des trois dernières années) et les informations financières. Le carnet d'entretien relève du 3°, la notice d'information du 4°, le diagnostic technique global du 5° et le plan pluriannuel de travaux des 6° et 7° : ces documents sont obligatoires, mais leur absence ne décale pas le point de départ du délai.",
      },
      {
        q: "Puis-je me rétracter par e-mail ou par un simple courrier ?",
        a: "L'article L271-1 impose que la rétractation soit notifiée dans les mêmes formes que la notification de l'acte : par lettre recommandée avec demande d'avis de réception, ou par un moyen présentant des garanties équivalentes pour la détermination de la date de réception. Un e-mail ordinaire, dont la date de réception ne peut pas être établie avec les mêmes garanties, n'offre pas cette sécurité : la lettre recommandée reste la voie à privilégier.",
      },
      {
        q: "Que devient le dépôt de garantie si je me rétracte dans les 10 jours ?",
        a: "Il vous est restitué. Le professionnel qui le détient doit le rendre dans un délai maximum de 21 jours, compté à partir du lendemain de la date de la rétractation (fiche service-public.gouv.fr F37190, vérifiée le 19 septembre 2025). Ce dépôt n'est d'ailleurs pas obligatoire, et il ne doit pas vous être réclamé avant la fin du délai de rétractation : exiger ou recevoir un paiement pendant cette période est passible d'une amende de 30 000 €, sauf si la somme est maniée par un professionnel disposant d'une garantie financière affectée — comme le compte séquestre d'un notaire.",
      },
      {
        q: "Existe-t-il un délai maximum entre le compromis et la signature de l'acte authentique ?",
        a: "Non, pas dans le Rhône : « les parties fixent librement ce délai », indique la fiche service-public.gouv.fr F2965. En pratique, il s'établit le plus souvent entre 2 et 3 mois. Seule l'Alsace-Moselle connaît un plafond légal — un compromis sous signature privée doit y être suivi d'un acte authentique dans les 6 mois. Trois délais, en revanche, ne dépendent pas de la volonté des parties : les 10 jours de rétractation, le mois minimum de la condition suspensive de prêt (article L313-41 du code de la consommation) et les deux mois du droit de préemption urbain à compter de la déclaration d'intention d'aliéner.",
      },
    ],
  },
  {
    slug: "faire-offre-achat",
    title:
      "Offre d'achat : ce qui vous engage, et à quel prix elle est crédible à Villeurbanne",
    metaDescription:
      "Ce qu'une offre d'achat engage vraiment (articles 1113 à 1118 du code civil), combien de temps elle reste valable, et comment juger un prix demandé sur les ventes réellement signées à Villeurbanne.",
    h1: "Offre d'achat : ce qui vous engage, et à quel prix elle est crédible à Villeurbanne",
    excerpt:
      "Une offre écrite vous lie dès qu'elle parvient au vendeur et jusqu'à la date que vous y avez inscrite : aucun texte ne fixe cette durée. Et un prix ne se juge pas contre le prix demandé, mais contre les ventes signées du quartier — 230 000 € pour 59 m² sont 1,7 % sous la médiane à Ferrandière et 56,5 % au-dessus à Cyprian – Les Brosses.",
    date: "2026-04-02",
    updated: "2026-11-23",
    internalHref: "/acheter",
    internalLabel: "Trouver le bon bien avec notre équipe",
    blocks: [
      { type: "p", text: "**Une offre d'achat écrite vous lie dès qu'elle est parvenue au vendeur et jusqu'à la date limite que vous y avez inscrite : la retirer pendant cette fenêtre n'empêche pas seulement la vente de se former, cela engage votre responsabilité.** Aucun texte ne fixe cette durée de validité — c'est vous qui l'écrivez, et c'est la seule chose qui la fixe. Les 10 jours de rétractation dont tout le monde parle ne concernent pas l'offre : ils courent à partir de la notification du compromis." },
      { type: "p", text: "Le reste de cette page répond aux questions qui se posent dans l'ordre où elles arrivent — ce que l'offre engage, combien de temps, qui peut encore reculer — puis à celle que personne ne traite localement : **à quel prix une offre est crédible à Villeurbanne**, quartier par quartier, sur les ventes réellement signées. Les règles de droit citées ici sont celles du code civil dans leur rédaction en vigueur ; chaque article est nommé pour que vous puissiez le lire vous-même." },

      { type: "h2", text: "Une offre d'achat écrite m'engage-t-elle ?" },
      { type: "p", text: "**Oui, et plus tôt qu'on ne le croit : dès que votre offre est parvenue au vendeur, vous ne pouvez plus la rétracter librement.** Avant qu'elle ne lui parvienne, vous le pouvez sans aucune justification. Après, et jusqu'à l'expiration du délai que vous y avez fixé, le retrait est interdit — et s'il a lieu quand même, il empêche la vente de se former mais engage votre responsabilité." },
      { type: "p", text: "Trois articles du code civil se succèdent et disent exactement cela. L'**article 1115** : l'offre « peut être librement rétractée tant qu'elle n'est pas parvenue à son destinataire ». L'**article 1116** : elle « ne peut être rétractée avant l'expiration du délai fixé par son auteur ou, à défaut, l'issue d'un délai raisonnable », et la rétractation faite en violation de cette interdiction « empêche la conclusion du contrat » tout en engageant « la responsabilité extracontractuelle de son auteur ». Le même article en fixe aussi la limite, et elle joue en votre faveur : cette responsabilité n'oblige pas « à compenser la perte des avantages attendus du contrat » — autrement dit, le vendeur ne peut pas vous réclamer le bénéfice de la vente qui n'a pas eu lieu." },
      { type: "p", text: "C'est la raison pour laquelle une offre se rédige avec ses conditions, pas seulement avec un prix. Une offre qui mentionne votre condition d'obtention de prêt n'est pas une offre affaiblie : c'est une offre dont le périmètre est écrit. Votre enveloppe de financement se calcule avant, sur [la page consacrée à la capacité d'emprunt](/blog/capacite-emprunt-immobilier)." },

      { type: "h2", text: "Combien de temps une offre d'achat reste-t-elle valable ?" },
      { type: "p", text: "**Le temps que vous avez écrit dans l'offre, et rien d'autre : aucun texte ne fixe 5, 7 ou 10 jours.** Si vous n'inscrivez aucune durée, l'offre reste valable pendant un « délai raisonnable », notion que la loi ne chiffre pas. Passée cette échéance, elle est caduque : une acceptation qui arrive après ne forme pas la vente." },
      { type: "p", text: "L'**article 1117** du code civil énonce les trois cas de caducité, dans ses propres termes : l'offre « est caduque à l'expiration du délai fixé par son auteur ou, à défaut, à l'issue d'un délai raisonnable » ; elle l'est « également en cas d'incapacité ou de décès de son auteur, ou de décès de son destinataire »." },
      { type: "p", text: "Les durées de 5 à 10 jours que l'on lit partout sont donc un usage de marché, pas une règle. ⚠️ **La conséquence pratique est à l'inverse de l'intuition** : une offre sans date n'est pas une offre plus souple, c'est une offre dont la fin de validité devra être discutée, voire tranchée, au lieu d'être lue. Écrire une date est ce qui vous protège le plus simplement." },

      { type: "h2", text: "Le vendeur peut-il se rétracter après avoir accepté mon offre ?" },
      { type: "p", text: "**Non, s'il a accepté votre offre telle qu'elle était, sans réserve ni modification : la vente est alors formée, et il ne dispose d'aucun délai de rétractation.** Le vendeur n'a jamais, à aucun stade, l'équivalent des 10 jours de l'acquéreur. Une meilleure offre reçue après son acceptation ne lui rend pas sa liberté." },
      { type: "p", text: "Deux textes se combinent. L'**article 1113** : « le contrat est formé par la rencontre d'une offre et d'une acceptation par lesquelles les parties manifestent leur volonté de s'engager ». Et l'**article 1583**, propre à la vente : elle « est parfaite entre les parties, et la propriété est acquise de droit à l'acheteur à l'égard du vendeur, dès qu'on est convenu de la chose et du prix, quoique la chose n'ait pas encore été livrée ni le prix payé »." },
      { type: "p", text: "Encore faut-il que l'acceptation en soit une. L'**article 1118** précise que « l'acceptation non conforme à l'offre est dépourvue d'effet, sauf à constituer une offre nouvelle » : un vendeur qui accepte en changeant le prix, la durée ou une condition n'accepte pas — il vous adresse une offre, que vous êtes libre de refuser." },
      { type: "p", text: "Les 10 jours, eux, sont ailleurs : l'article L271-1 du code de la construction et de l'habitation les fait courir à compter du lendemain de la première présentation de la lettre notifiant le compromis ou la promesse, et ils ne bénéficient qu'à l'acquéreur non professionnel d'un logement. Leur décompte exact, les documents qui le décalent et ceux qui ne le décalent pas sont détaillés sur [compromis de vente : les délais réels](/blog/compromis-de-vente-delais)." },

      { type: "h2", text: "Le vendeur est-il obligé d'accepter une offre au prix demandé ?" },
      { type: "p", text: "**Cela dépend de ce qu'est l'annonce au regard du droit : une véritable offre de vente, ou une simple invitation à négocier.** La loi donne le critère, et il ne dépend ni du site ni de l'agence, mais du contenu de l'annonce elle-même. Tant que ce critère n'est pas rempli, une offre au prix reste une offre : elle peut être refusée." },
      { type: "p", text: "L'**article 1114** du code civil pose la ligne de partage : « l'offre, faite à personne déterminée ou indéterminée, comprend les éléments essentiels du contrat envisagé et exprime la volonté de son auteur d'être lié en cas d'acceptation. A défaut, il y a seulement invitation à entrer en négociation. » Une annonce adressée au public peut donc relever de la première catégorie — le texte vise expressément la personne « indéterminée » — mais seulement si elle contient les éléments essentiels et exprime cette volonté d'être lié." },
      { type: "p", text: "📌 **Ce que cela change pour vous, concrètement : ne construisez pas votre stratégie sur l'idée qu'une offre au prix s'impose au vendeur.** Elle sécurise votre place dans l'ordre d'arrivée et elle est difficile à écarter sans raison, ce qui est déjà beaucoup quand plusieurs acheteurs se présentent. Ce n'est pas la même chose qu'un droit à acheter." },

      { type: "h2", text: "Puis-je proposer moins que le prix demandé ?" },
      { type: "p", text: "**Oui, sans aucun risque juridique : une offre sous le prix demandé est une offre comme une autre, que le vendeur peut accepter, refuser, ou laisser passer sans répondre.** Aucun texte ne lui impose de répondre, et aucune pénalité ne frappe une offre jugée trop basse. Le seul risque est commercial : perdre le bien au profit d'un acheteur mieux placé." },
      { type: "p", text: "Si le vendeur revient vers vous avec un autre prix, lisez bien ce qui vient de se passer : par l'effet de l'article 1118, sa contre-proposition est **une offre nouvelle qui lui est opposable et qui éteint la vôtre**. Vous reprenez la main, et c'est désormais lui qui est tenu par le délai qu'il y inscrit. Une négociation immobilière n'est pas une discussion autour d'un prix unique : c'est une suite d'offres, dont chacune a son auteur, sa durée et son propre effet." },
      { type: "p", text: "Et une offre argumentée se défend mieux qu'une offre ronde. Les arguments qui tiennent sont ceux qu'on peut montrer : travaux votés en assemblée générale, DPE, montant réel des charges, et le prix au mètre carré des ventes signées du quartier — pas le prix affiché par les comparateurs en ligne. Ce que relève une visite, question par question, est sur [les 15 questions à poser lors d'une visite](/blog/questions-a-poser-visite)." },

      { type: "h2", text: "À quel prix une offre est-elle crédible à Villeurbanne ?" },
      { type: "p", text: "**Un prix n'est pas cher ou bon marché à Villeurbanne : il l'est dans un quartier.** Le même prix de 230 000 € pour 59 m², soit 3 898 €/m², se situe **1,7 % sous la médiane des ventes signées à Ferrandière – Maisons-Neuves** et **56,5 % au-dessus à Cyprian – Les Brosses**. C'est le premier calcul à faire avant de chiffrer une offre, et il prend une minute : divisez le prix demandé par la surface, puis comparez à la ligne du quartier." },
      { type: "p", text: "Les médianes ci-dessous sont celles des appartements réellement vendus à Villeurbanne au premier semestre 2026 — 940 ventes — avec, en regard, le prix que cette médiane donne pour la surface médiane de la commune, 59 m². La colonne de droite est une **multiplication des deux chiffres publiés**, pas une statistique de plus : elle sert à passer d'un prix au mètre carré à un ordre de grandeur en euros." },
      {
        type: "table",
        caption:
          "Médiane des ventes d'appartements signées au premier semestre 2026, et prix correspondant pour 59 m²",
        headers: ["Quartier (contour officiel)", "Médiane signée S1 2026", "Pour 59 m²", "Ventes S1 2026"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 966 €/m²", "233 994 €", "102"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 805 €/m²", "224 495 €", "320"],
          ["Charpennes – Tonkin", "3 440 €/m²", "202 960 €", "104"],
          ["Perralière – Grandclément", "3 312 €/m²", "195 408 €", "149"],
          ["Cusset – Bonnevay", "3 136 €/m²", "185 024 €", "89"],
          ["Buers – Croix-Luizet", "3 041 €/m²", "179 419 €", "144"],
          ["Cyprian – Les Brosses", "2 491 €/m²", "146 969 €", "19"],
          ["**Villeurbanne, commune entière**", "**3 500 €/m²**", "**206 500 €**", "**940**"],
        ],
        source:
          "Médianes : ventes d'appartements du premier semestre 2026, fichier brut « Valeurs foncières 2026 - Premier semestre » de la DGFiP (data.gouv.fr, mis en ligne le 12 octobre 2026), commune 69266, rattachement au quartier par la parcelle cadastrale et les contours officiels de la Métropole de Lyon ; calcul Markus Immobilier, extraction du 4 novembre 2026. Colonne « Pour 59 m² » = médiane affichée × 59, la surface médiane des ventes du semestre. Quartier Saint-Jean non publié : 10 ventes sur le semestre, échantillon trop mince.",
      },
      { type: "p", text: "Deux précautions, et elles valent pour chaque ligne. **Un semestre n'est pas une tendance** : les médianes de référence de ce site restent celles de l'année 2025 close, publiées sur [les prix au m² par quartier](/blog/prix-immobilier-villeurbanne-2026). Et **une médiane détecte un prix hors marché, elle ne vaut pas estimation** : elle ignore l'étage, l'ascenseur, le balcon, l'état du bien et le DPE, que la base DVF n'enregistre pas. Les trois quartiers les plus demandés ont chacun leur page de marché — [Gratte-Ciel](/agence-immobiliere-gratte-ciel), [Charpennes](/agence-immobiliere-charpennes) et [Cusset](/agence-immobiliere-cusset)." },
      { type: "p", text: "⚠️ **Et surtout : ne comparez pas votre prix demandé aux prix affichés par les sites de comparaison.** Nous avons mis en regard, quartier par quartier, ce qu'un de ces sites publie et ce qui se signe réellement : l'écart va de **+17,3 % à +48,8 %** selon le quartier. Prendre ces prix pour référence conduit mécaniquement à offrir trop. Le détail de ce relevé est sur [prix affichés contre prix signés](/blog/investir-locatif-lyon)." },

      { type: "h2", text: "De combien peut-on négocier un appartement à Villeurbanne ?" },
      { type: "p", text: "**Aucun chiffre publiable ne répond à cette question, et nous préférons l'écrire que d'en inventer un.** Une marge de négociation est l'écart entre le prix demandé et le prix signé. Or la base DVF, qui est la seule source publique de prix réels, enregistre **le prix signé chez le notaire et lui seul** : le prix initialement demandé n'y figure nulle part. Aucune source publique ne permet donc de calculer une marge de négociation à l'échelle de Villeurbanne." },
      { type: "p", text: "Les pourcentages de négociation que l'on trouve en ligne sont presque toujours nationaux, et construits sur des bases d'annonces dont le périmètre n'est pas celui d'une commune. Ils peuvent donner une intuition ; ils ne disent rien de votre quartier." },
      { type: "p", text: "✅ **Ce qui est mesurable, en revanche, est plus utile que ce pourcentage.** Le prix signé médian du quartier vous dit si le prix demandé est déjà dans le marché ou au-dessus — et c'est précisément cet écart-là, et non une marge théorique, qui détermine ce qu'il reste à négocier. Le tableau de la section précédente suffit à faire ce calcul sur le bien que vous visitez." },

      { type: "h2", text: "Que doit contenir une offre d'achat écrite ?" },
      { type: "p", text: "**Cinq éléments, et le quatrième est celui qu'on oublie.** Une offre courte et complète vaut mieux qu'une lettre longue : tout ce qui n'y est pas écrit se discutera plus tard, au moment où vous aurez le moins de marge." },
      { type: "ul", items: [
        "**Le bien, identifié sans ambiguïté** : adresse, étage, numéro de lot si c'est une copropriété, surface annoncée.",
        "**Le prix que vous proposez**, en chiffres et en lettres, et s'il inclut ou non le mobilier.",
        "**La date limite de validité de votre offre.** C'est elle qui fixe la fenêtre de l'article 1116 : sans elle, vous dépendez du « délai raisonnable » de l'article 1117.",
        "**Vos conditions**, à commencer par l'obtention du prêt : montant emprunté, durée, taux maximal. Une condition suspensive de prêt ne peut pas être ouverte moins d'un mois à compter de la signature du compromis.",
        "**À qui l'offre est adressée** : au vendeur. L'acceptation qui forme la vente est la sienne, pas celle d'un intermédiaire — l'article 1118 le dit, l'acceptation est « la manifestation de volonté de son auteur d'être lié dans les termes de l'offre ».",
      ] },
      { type: "p", text: "Un dernier point, souvent mal compris : **aucune somme ne doit vous être réclamée au stade de l'offre.** Le dépôt de garantie n'est pas obligatoire, et il ne peut pas être exigé avant la fin du délai de rétractation, sauf s'il est manié par un professionnel disposant d'une garantie financière affectée — le compte séquestre d'un notaire, par exemple. Le détail de cette règle et de son amende est sur [compromis de vente : les délais réels](/blog/compromis-de-vente-delais)." },
      { type: "p", text: "Si vous préparez l'ensemble du parcours et pas seulement l'offre, l'enchaînement complet — budget, surface accessible, visite, offre, compromis, acte — est détaillé sur [le calendrier et le budget réels d'un achat villeurbannais](/blog/achat-immobilier-lyon-checklist), et la traduction d'un budget en surface quartier par quartier sur [où acheter à Villeurbanne](/blog/ou-acheter-villeurbanne-quartiers)." },

      { type: "h2", text: "Nos sources" },
      { type: "p", text: "**Droit de l'offre et de l'acceptation** : code civil, articles **1113, 1114, 1115, 1116, 1117, 1118** et **1583**, dans leur rédaction en vigueur, relus le 23 novembre 2026. Les articles 1113 à 1116 et 1118 sont issus de l'ordonnance n° 2016-131 du 10 février 2016, article 2 ; l'article 1117 a été modifié par la loi n° 2018-287 du 20 avril 2018, article 4 ; l'article 1583 est de rédaction originelle (loi du 6 mars 1804). **Délai de rétractation de l'acquéreur** : article L271-1 du code de la construction et de l'habitation. **Prix** : fichier brut des valeurs foncières de la DGFiP, ressource « Valeurs foncières 2026 - Premier semestre » publiée le 12 octobre 2026 sur data.gouv.fr ; calcul Markus Immobilier, extraction du 4 novembre 2026." },
    ],
    faq: [
      {
        q: "Combien de temps mon offre d'achat reste-t-elle valable si je n'ai pas mis de date ?",
        a: "Pendant un « délai raisonnable », que la loi ne chiffre pas. L'article 1117 du code civil rend l'offre caduque « à l'expiration du délai fixé par son auteur ou, à défaut, à l'issue d'un délai raisonnable ». Aucun texte ne fixe 5, 7 ni 10 jours : ces durées sont un usage de marché. Inscrire une date limite dans l'offre est donc la seule façon de rendre sa fin de validité lisible plutôt que discutable.",
      },
      {
        q: "Puis-je retirer mon offre d'achat avant que le vendeur ne réponde ?",
        a: "Librement tant qu'elle ne lui est pas parvenue (article 1115 du code civil), plus librement ensuite. L'article 1116 interdit la rétractation avant l'expiration du délai que vous avez fixé : si vous la retirez quand même, la vente ne se forme pas, mais votre responsabilité extracontractuelle est engagée. Le même article en limite la portée : le vendeur ne peut pas vous réclamer la compensation des avantages qu'il attendait de la vente.",
      },
      {
        q: "Le vendeur peut-il accepter une autre offre après avoir accepté la mienne ?",
        a: "Non, s'il a accepté la vôtre sans réserve ni modification. La vente est alors formée : l'article 1113 du code civil la forme par la rencontre de l'offre et de l'acceptation, et l'article 1583 la rend parfaite dès l'accord sur la chose et sur le prix. Le vendeur ne dispose d'aucun délai de rétractation. En revanche, s'il a « accepté » en changeant le prix ou une condition, il n'y a pas eu acceptation mais une offre nouvelle (article 1118).",
      },
      {
        q: "Les 10 jours de rétractation commencent-ils à mon offre d'achat ?",
        a: "Non. Les 10 jours de l'article L271-1 du code de la construction et de l'habitation courent à compter du lendemain de la première présentation de la lettre qui vous notifie le compromis ou la promesse de vente, et ils ne bénéficient qu'à l'acquéreur non professionnel d'un logement. Au stade de l'offre, ce délai n'existe pas encore.",
      },
      {
        q: "Le vendeur est-il obligé d'accepter une offre au prix de l'annonce ?",
        a: "Pas automatiquement. L'article 1114 du code civil distingue l'offre véritable — celle qui « comprend les éléments essentiels du contrat envisagé et exprime la volonté de son auteur d'être lié en cas d'acceptation », même adressée à une personne indéterminée — de la simple « invitation à entrer en négociation ». Tant qu'une annonce relève de la seconde catégorie, une offre au prix reste une offre, et elle peut être refusée. Elle sécurise votre place dans l'ordre d'arrivée, elle ne crée pas un droit à acheter.",
      },
      {
        q: "De combien peut-on négocier le prix d'un appartement à Villeurbanne ?",
        a: "Aucun chiffre publiable ne répond à cette question, et nous n'en inventons pas. Une marge de négociation suppose de connaître le prix demandé et le prix signé ; or la base DVF, seule source publique de prix réels, n'enregistre que le prix signé chez le notaire. Ce qui est mesurable est plus utile : au premier semestre 2026, la médiane des appartements vendus va de 2 491 €/m² à Cyprian – Les Brosses à 3 966 €/m² à Ferrandière – Maisons-Neuves, sur 940 ventes. Comparer le prix demandé à la médiane de son quartier dit ce qu'il reste à négocier mieux qu'un pourcentage national.",
      },
      {
        q: "Un prix de 230 000 € pour 59 m² est-il élevé à Villeurbanne ?",
        a: "Cela dépend entièrement du quartier : 230 000 € pour 59 m² font 3 898 €/m², soit 1,7 % sous la médiane des ventes signées de Ferrandière – Maisons-Neuves (3 966 €/m²) et 56,5 % au-dessus de celle de Cyprian – Les Brosses (2 491 €/m²). Sur la commune entière, la médiane du premier semestre 2026 est de 3 500 €/m², soit 206 500 € pour 59 m². Source : fichier brut des valeurs foncières de la DGFiP du 12 octobre 2026, calcul Markus Immobilier.",
      },
      {
        q: "Dois-je verser un acompte au moment de l'offre d'achat ?",
        a: "Non. Aucune somme ne doit vous être réclamée au stade de l'offre : le dépôt de garantie n'est pas obligatoire et il ne peut pas être exigé avant la fin du délai de rétractation, sauf s'il est manié par un professionnel disposant d'une garantie financière affectée, comme le compte séquestre d'un notaire.",
      },
    ],
  },
  {
    slug: "capacite-emprunt-immobilier",
    title: "Capacité d'emprunt : combien pouvez-vous acheter ?",
    metaDescription:
      "Capacité d'emprunt : ce que dit le texte du HCSF (35 %, 25 ans) et ce que l'ACPR mesure vraiment. 16,2 % des prêts de 2025 dépassaient 35 %.",
    h1: "Capacité d'emprunt : combien pouvez-vous acheter ?",
    excerpt:
      "La règle des 35 % n'est pas une interdiction : c'est un plafond posé à la production des banques, avec une marge de 20 %. En 2025, 16,2 % des prêts accordés en France dépassaient 35 % de taux d'effort (ACPR, juillet 2026). Le calcul, les revenus réellement pris en compte, et ce que votre capacité achète à Villeurbanne.",
    date: "2026-03-19",
    updated: "2026-12-08",
    internalHref: "/acheter",
    internalLabel: "Définir mon projet d'achat",
    blocks: [
      { type: "p", text: "**Votre capacité d'emprunt est le capital qu'une mensualité plafonnée à 35 % de vos revenus permet d'emprunter sur une durée donnée.** Avec 3 500 € de revenus mensuels nets avant impôt et aucun autre crédit, la mensualité maximale est de 1 225 €, ce qui représente environ **252 700 € sur 25 ans** au taux moyen constaté en mars 2026 (3,2 %). Ce plafond de 35 % vient d'une décision du Haut Conseil de stabilité financière, et il ne dit pas tout à fait ce qu'on lui prête." },
      { type: "p", text: "Cet article lit le texte lui-même — la [décision n° D-HCSF-2021-7 du 29 septembre 2021](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044178669), entrée en vigueur le 1er janvier 2022 — et les chiffres que l'Autorité de contrôle prudentiel et de résolution (ACPR) publie sur les prêts réellement accordés. Les deux disent des choses que les simulateurs ne disent pas." },

      { type: "h2", text: "Comment calculer sa capacité d'emprunt, concrètement ?" },
      { type: "p", text: "**Le calcul tient en trois opérations : votre mensualité maximale (35 % de vos revenus nets avant impôt, moins vos crédits en cours), puis la conversion de cette mensualité en capital selon la durée et le taux, puis le retrait de l'assurance emprunteur.** Cette dernière étape est celle que presque tous les simulateurs escamotent, et elle coûte cher." },
      {
        type: "steps",
        name: "Calculer sa capacité d'emprunt immobilier",
        items: [
          { name: "Additionnez vos revenus annuels nets avant impôt", text: "Le dénominateur du taux d'effort est le revenu annuel net avant impôt de l'emprunteur ou du foyer fiscal, apprécié au moment de l'octroi. Ce n'est donc pas votre revenu après prélèvement à la source." },
          { name: "Recensez vos crédits en cours", text: "Le numérateur comprend les charges d'emprunt de l'endettement total, prêt projeté inclus, et tous les emprunts en cours quelle qu'en soit leur nature : auto, travaux, crédit à la consommation, prêt étudiant." },
          { name: "Prenez 35 % du revenu et retranchez ces charges", text: "Le solde est la mensualité maximale disponible pour le nouveau prêt. Sur 3 500 € de revenu mensuel, 35 % représentent 1 225 € ; un crédit auto de 250 € par mois la ramène à 975 €." },
          { name: "Convertissez la mensualité en capital", text: "À taux et durée donnés, une mensualité correspond à un capital unique. À 3,2 %, une mensualité de 1 225 € emprunte environ 216 900 € sur 20 ans et 252 700 € sur 25 ans." },
          { name: "Déduisez l'assurance emprunteur", text: "L'assurance est comprise dans les 35 %, donc elle se prend sur la mensualité maximale et pas en plus. À 3,2 % sur 25 ans, chaque 50 € d'assurance mensuelle retire environ 10 300 € de capacité d'emprunt." },
        ],
      },
      {
        type: "table",
        caption: "Capital empruntable selon le revenu, à 3,2 % et sans autre crédit",
        headers: ["Revenu mensuel", "Sur 20 ans", "Sur 25 ans"],
        rows: [
          ["2 500 €", "155 000 €", "180 500 €"],
          ["3 000 €", "186 000 €", "216 600 €"],
          ["3 500 €", "216 900 €", "252 700 €"],
          ["4 000 €", "247 900 €", "288 900 €"],
          ["4 500 €", "278 900 €", "325 000 €"],
        ],
        source:
          "Calcul Markus Immobilier : capital d'un prêt amortissable à mensualité constante, au taux de 3,2 % — taux moyen à l'octroi constaté en mars 2026 (ACPR, Analyses et synthèses n° 183, « Le financement de l'habitat en 2025 », achevé de rédiger le 15 juillet 2026). Hors assurance emprunteur, qui s'impute sur la mensualité maximale. Un taux différent déplace tout le tableau : nous ne publions aucune prévision de taux.",
      },
      { type: "p", text: "Les mensualités correspondantes, à 35 % du revenu, sont de 875 €, 1 050 €, 1 225 €, 1 400 € et 1 575 €. Ce tableau n'est pas une offre et ne vaut pas accord de prêt : il montre l'ordre de grandeur qu'ouvre un revenu, au taux du moment. **Deux emprunteurs au même revenu peuvent obtenir des capacités très différentes**, parce que la durée accordée, le coût de l'assurance et l'appréciation du reste à vivre appartiennent à la banque, pas au plafond réglementaire." },

      { type: "h2", text: "La règle des 35 % interdit-elle vraiment d'emprunter au-delà ?" },
      { type: "p", text: "**Non. Le plafond de 35 % ne s'adresse pas à l'emprunteur, il s'adresse à la banque : c'est un critère que l'établissement doit appliquer à sa production de crédits, avec une marge de dérogation pouvant aller jusqu'à 20 % de la production de chaque trimestre civil.** Autrement dit, une banque peut accorder un prêt au-delà de 35 % — elle doit seulement rester sous ce quota, et le justifier dans une politique écrite." },
      { type: "p", text: "Ce n'est pas une théorie. **En 2025, 16,2 % des prêts à l'habitat accordés en France dépassaient 35 % de taux d'effort**, soit environ un prêt sur six, contre 15,3 % en 2024 et 27,9 % en 2020. Au total, la part de la production qui dépassait l'un des seuils du HCSF s'est élevée à 16,6 % sur l'année, pour une marge autorisée de 20 %. Ces chiffres sont ceux de l'ACPR, qui collecte mensuellement la production des banques françaises." },
      { type: "p", text: "La conséquence pratique est simple : **un dossier à 36 ou 37 % n'est pas hors-la-loi, il est hors-norme**, ce qui est très différent. Le quota se calcule sur la production d'un trimestre civil : ce qui est disponible pour votre dossier dépend donc de ce que l'établissement a déjà accordé hors critères depuis le début du trimestre. C'est aussi pourquoi présenter le même dossier à deux banques peut donner deux réponses opposées sans qu'aucune des deux ne se trompe." },

      { type: "h2", text: "Sur quels revenus les 35 % se calculent-ils exactement ?" },
      { type: "p", text: "**Sur le revenu annuel net avant impôt de l'emprunteur ou du foyer fiscal.** C'est la définition retenue par le HCSF et reprise au glossaire de l'ACPR. La formule largement répandue de « 35 % des revenus nets » est donc imprécise : le revenu de référence se prend avant impôt, et il s'apprécie à l'octroi." },
      { type: "p", text: "Le numérateur mérite la même attention. Il comprend **les charges annuelles d'emprunt maximales sur l'ensemble de la période d'amortissement du crédit**, et pas seulement la première échéance. Un prêt à paliers, ou un prêt à taux zéro assorti d'un différé, ne se juge donc pas sur sa mensualité de départ mais sur son point le plus haut. Y entrent également tous les emprunts en cours de l'emprunteur et de ses co-emprunteurs, « quelle qu'en soit leur nature »." },
      {
        type: "ul",
        items: [
          "**Ce qui pèse** : le prêt projeté, l'assurance emprunteur, et chaque crédit en cours — immobilier, auto, travaux, consommation, renouvelable.",
          "**Ce qui ne change pas le ratio** : l'épargne disponible, qui joue sur l'apport et sur le reste à vivre mais pas sur le taux d'effort lui-même.",
          "**Ce que le texte ne définit pas** : le reste à vivre. Ce critère existe et il est décisif, mais il relève de la politique de chaque banque, pas de la décision du HCSF.",
        ],
      },

      { type: "h2", text: "Peut-on emprunter sur plus de 25 ans ?" },
      { type: "p", text: "**La maturité du crédit ne doit pas excéder 25 ans, avec une seule exception, qui porte le maximum à 27 ans.** Cette exception ne s'applique que lorsque l'entrée dans le logement est postérieure à l'octroi du prêt, et dans deux situations précises : l'achat sur plan (vente en l'état futur d'achèvement, contrat de construction de maison individuelle, contrat de promotion), ou l'achat d'un bien existant accompagné de travaux représentant **au moins 25 % du coût total de l'opération**." },
      { type: "p", text: "Deux limites encadrent cette tolérance, et elles sont souvent oubliées : le différé d'amortissement doit être d'une durée analogue au décalage d'entrée dans les lieux, et **la période d'amortissement elle-même ne peut pas dépasser 25 ans**. Les 27 ans ne sont donc pas 27 ans de remboursement, mais au maximum 2 ans de différé suivis de 25 ans d'amortissement." },
      { type: "p", text: "Dans les faits, les durées longues restent minoritaires : **7,0 % des prêts accordés en 2025 dépassaient 25 ans**, en baisse de 0,5 point sur un an, et la durée moyenne à l'octroi s'établissait à 22,4 ans. Allonger la durée augmente la capacité, mais pas gratuitement : emprunter 250 000 € à 3,2 % coûte environ 88 800 € d'intérêts sur 20 ans et 113 500 € sur 25 ans, soit **près de 24 700 € de plus pour étaler le remboursement sur 5 ans de plus**." },

      { type: "h2", text: "Qui a réellement accès à la marge de dérogation des banques ?" },
      { type: "p", text: "**Pas tout le monde dans les mêmes proportions. Depuis le 1er juillet 2023, au moins 70 % de la marge de flexibilité est réservée aux acquéreurs de leur résidence principale, dont au moins 30 % aux primo-accédants ; les 30 % restants, soit 6 % de la production trimestrielle, sont libres d'usage.** Cette répartition est la vraie clé de lecture d'un refus." },
      { type: "p", text: "Traduit en pratique : la production non conforme réalisée hors résidence principale ne peut pas dépasser 6 % de la production totale d'une banque. **Un investisseur locatif à 37 % de taux d'effort se dispute donc une porte trois fois plus étroite qu'un primo-accédant au même ratio.** C'est une contrainte d'allocation, pas un jugement sur la qualité du dossier — et c'est pourquoi un même profil peut passer pour une résidence principale et être refusé pour un locatif." },
      { type: "p", text: "Une précision honnête, parce qu'elle va contre l'idée reçue : **ce quota de 6 % n'était pas saturé en 2025**. La production non conforme hors résidences principales a représenté 3,2 % de la production totale sur l'année, contre 3,5 % en 2024. Le plafond est donc plus étroit, mais il reste de la place — ce qui veut dire qu'un refus sur un dossier locatif à 37 % tient plus souvent à la politique de la banque qu'au quota réglementaire lui-même." },
      { type: "p", text: "Le contexte joue aussi dans l'autre sens : les primo-accédants ont représenté **43,7 % de la production de 2025**, en hausse de 3,1 points sur un an, pendant que l'investissement locatif reculait à 12,0 %. La part réservée n'est donc pas une faveur théorique, elle correspond à la structure réelle de la demande." },

      { type: "h2", text: "Un prêt relais entre-t-il dans le calcul des 35 % ?" },
      { type: "p", text: "**Non : les crédits relais sont expressément exclus du champ de la décision du HCSF, au même titre que les crédits renégociés, les rachats de prêts souscrits auprès d'un autre établissement et les regroupements de crédits.** Le plafond de 35 % et la durée de 25 ans ne s'appliquent donc pas à un prêt relais en tant que tel." },
      { type: "p", text: "Pour un vendeur qui achète avant d'avoir vendu, c'est une information utile — et il faut en mesurer la portée exacte. L'exclusion porte sur **le champ de la norme réglementaire, pas sur l'analyse de la banque** : l'établissement continue d'apprécier votre solvabilité, et la charge du relais pèse sur votre trésorerie pendant toute la période d'attente. Ce que l'exclusion change, c'est qu'un relais ne consomme pas le quota de dérogation, donc qu'il ne se heurte pas au même rationnement." },
      { type: "p", text: "La part des prêts relais dans la production s'est d'ailleurs réduite à **6,4 % en 2025** (contre 7,0 % en 2024), dans un marché que l'ACPR décrit comme « devenu plus fluide » — les transactions dans l'ancien ont progressé de 12,5 % sur l'année. Si votre projet suppose cet enchaînement, le calendrier compte autant que le financement : nos [délais réels entre compromis et acte](/blog/compromis-de-vente-delais) donnent le cadrage." },

      { type: "h2", text: "Faut-il 10 % d'apport pour obtenir un prêt immobilier ?" },
      { type: "p", text: "**Aucun texte n'impose de taux d'apport minimum : ni la décision du HCSF, ni la loi. C'est une politique d'établissement.** Dans les faits, en 2025, **17,5 % des crédits accordés présentaient un prêt principal supérieur à 100 % de la valeur d'achat du bien** (hors droits de mutation), contre 16,3 % en 2024." },
      { type: "p", text: "Pour autant, la plupart des emprunteurs mettent une part du prix : le prêt principal couvrait en moyenne **79,9 % de la valeur du bien** financé en 2025 (hors droits de mutation), ce qui laisse environ un cinquième du prix à couvrir autrement — épargne, prêt aidé ou prêt complémentaire. Cette proportion a toutefois progressé, de 77,7 % en 2024 à 79,9 % en 2025 : **la part financée par le prêt principal augmente**, et le montant moyen emprunté suit, à **193 948 €** en 2025 contre 183 354 € un an plus tôt." },
      { type: "p", text: "La vraie question n'est donc pas « combien d'apport », mais **quelle trésorerie reste disponible après la signature**. À Villeurbanne, les frais d'acquisition d'un appartement ancien représentent 7 à 8 % du prix et ne sont finançables par le prêt que dans certains montages : le [calcul détaillé poste par poste](/blog/frais-de-notaire-lyon-2026) chiffre ce qu'il faut réunir en plus du prix." },

      { type: "h2", text: "À quoi ressemble un dossier de prêt moyen en France ?" },
      { type: "p", text: "**En 2025, le prêt immobilier moyen accordé en France portait sur 193 948 €, sur 22,4 ans, avec un taux d'effort de 30,4 % et un taux d'intérêt moyen de 3,08 % en décembre.** Ces repères servent à situer un dossier : un taux d'effort de 33 % n'est pas « à la limite », il est simplement au-dessus de la moyenne." },
      {
        type: "table",
        caption: "Les critères d'octroi réellement constatés sur la production de 2024 et 2025",
        headers: ["Indicateur", "2024", "2025"],
        rows: [
          ["Prêt moyen", "183 354 €", "193 948 €"],
          ["Durée moyenne", "22,25 ans", "22,41 ans"],
          ["Taux d'effort moyen", "30,7 %", "30,4 %"],
          ["Prêts au-dessus de 35 %", "15,3 %", "16,2 %"],
          ["Prêts au-delà de 25 ans", "7,5 %", "7,0 %"],
          ["LTV moyenne", "77,7 %", "79,9 %"],
          ["Flexibilité utilisée", "15,6 %", "16,6 %"],
        ],
        source:
          "Source : ACPR, Analyses et synthèses n° 183, « Le financement de l'habitat en 2025 », tableau « Chiffres clés », achevé de rédiger le 15 juillet 2026. Chiffres repris tels que publiés, sans recalcul.",
      },
      { type: "p", text: "Deux lectures de ce tableau. D'abord, **les conditions se sont détendues sans dérapage** : la production annuelle de crédits est passée de 132,7 à 171,3 milliards d'euros, soit une hausse de 29,1 %, et l'usage de la marge de dérogation n'a progressé que de 0,9 point, en restant sous le plafond de 20 %. Ensuite, le taux d'effort moyen a légèrement baissé alors que les montants empruntés montaient, ce qui s'explique par la baisse des taux amorcée mi-2024." },

      { type: "h2", text: "Combien de mètres carrés votre capacité d'emprunt achète-t-elle à Villeurbanne ?" },
      { type: "p", text: "**Avec 250 000 €, vous achetez environ 65 m² à Gratte-Ciel et 91 m² à Cyprian – Les Brosses** : 27 m² d'écart pour le même budget, dans la même commune. Une capacité d'emprunt ne veut rien dire tant qu'on ne l'a pas traduite en surface : à budget constant, passer d'un quartier à l'autre fait varier la surface accessible de 40 %, bien davantage que n'importe quel ajustement de taux." },
      { type: "p", text: "Pour emprunter ces 250 000 € sur 25 ans à 3,2 %, la mensualité est d'environ **1 212 €**, ce qui suppose un revenu mensuel net avant impôt d'au moins **3 460 €** pour rester sous 35 % sans autre crédit. Sur 20 ans, la même somme demande 1 412 € par mois, donc environ **4 030 €** de revenu : **la durée déplace le seuil d'entrée de 570 € de revenu mensuel**, à budget identique." },
      { type: "p", text: "Nous avons converti trois budgets types en [surface accessible quartier par quartier](/blog/ou-acheter-villeurbanne-quartiers), à partir des ventes réellement signées à Villeurbanne en 2025, et le détail des [médianes par quartier et par typologie](/blog/prix-immobilier-villeurbanne-2026) dit sur quelles ventes ces surfaces reposent. Le budget total d'un achat, frais compris, est chiffré sur notre page [acheter à Villeurbanne](/acheter)." },

      { type: "h2", text: "Que ne dit pas ce calcul ?" },
      { type: "p", text: "**Une capacité d'emprunt calculée au plafond réglementaire est un maximum théorique, pas une prévision d'accord.** Trois limites doivent être posées, parce qu'elles expliquent l'essentiel des écarts entre un simulateur et une réponse de banque." },
      {
        type: "ul",
        items: [
          "**Le taux est une hypothèse, pas une donnée.** Les chiffres de cet article utilisent 3,2 %, taux moyen à l'octroi de mars 2026. Un demi-point d'écart déplace la capacité de 5 à 6 %, et nous ne publions aucune prévision de taux.",
          "**Le reste à vivre n'est pas plafonné par le texte.** Deux dossiers à 34 % de taux d'effort ne se valent pas si l'un a trois enfants à charge et l'autre aucun : cette appréciation appartient à la banque.",
          "**Les 35 % ne garantissent rien en dessous.** Rester sous le plafond ne crée aucun droit au crédit ; la stabilité des revenus, l'ancienneté professionnelle et la tenue des comptes pèsent lourd, et aucun de ces critères n'apparaît dans la décision du HCSF.",
        ],
      },
      { type: "p", text: "Un dernier point, propre à l'achat : votre capacité d'emprunt conditionne la **condition suspensive de prêt** inscrite au compromis, et son montant doit être cohérent avec votre dossier réel. Surestimer sa capacité au moment de l'offre, c'est risquer de perdre le bien deux mois plus tard. L'ordre dans lequel se déroule un achat — et le moment où le financement doit être bouclé — est détaillé dans notre [calendrier d'un achat immobilier](/blog/achat-immobilier-lyon-checklist)." },
      { type: "p", text: "Si votre projet est une vente avant un achat, la question se renverse : ce qui compte d'abord est ce que votre bien actuel vaut réellement. Notre [estimation en ligne](/estimation) donne cette fourchette en moins de deux minutes, et nos conseillers la confrontent au terrain." },
    ],
    faq: [
      {
        q: "Comment calculer sa capacité d'emprunt immobilier ?",
        a: "Prenez 35 % de vos revenus mensuels nets avant impôt, retirez les mensualités de vos crédits en cours, puis convertissez le solde en capital selon la durée et le taux. Avec 3 500 € de revenu et aucun autre crédit, la mensualité maximale est de 1 225 €, ce qui correspond à environ 216 900 € sur 20 ans et 252 700 € sur 25 ans au taux de 3,2 %. Il faut encore retrancher l'assurance emprunteur, qui est comprise dans les 35 % : chaque 50 € d'assurance mensuelle retire environ 10 300 € de capacité sur 25 ans.",
      },
      {
        q: "Peut-on dépasser 35 % de taux d'endettement ?",
        a: "Oui. Le plafond de 35 % s'impose à la banque et non à l'emprunteur : la décision n° D-HCSF-2021-7 du 29 septembre 2021 autorise les établissements à y déroger dans la limite de 20 % de la production de nouveaux crédits immobiliers de chaque trimestre civil. En 2025, 16,2 % des prêts à l'habitat accordés en France dépassaient 35 % de taux d'effort, selon l'ACPR. Un dossier au-dessus de 35 % n'est donc pas interdit : il dépend de la place restante dans le quota de dérogation de la banque.",
      },
      {
        q: "Les 35 % se calculent-ils sur le revenu net ou le revenu net avant impôt ?",
        a: "Sur le revenu annuel net avant impôt de l'emprunteur ou du foyer fiscal. C'est la définition du taux d'effort retenue par le HCSF et reprise au glossaire de l'ACPR. Le numérateur comprend les charges annuelles d'emprunt maximales sur l'ensemble de la période d'amortissement, prêt projeté inclus, ainsi que tous les emprunts en cours quelle qu'en soit leur nature.",
      },
      {
        q: "Quelle est la durée maximale d'un prêt immobilier ?",
        a: "25 ans, portée à 27 ans dans un seul cas : lorsque l'entrée dans le logement est postérieure à l'octroi du prêt, pour un achat sur plan (VEFA, contrat de construction de maison individuelle, contrat de promotion) ou pour l'achat d'un bien existant avec des travaux représentant au moins 25 % du coût total de l'opération. Dans ce cas, le différé d'amortissement doit correspondre au décalage d'entrée dans les lieux et la période d'amortissement elle-même ne peut pas dépasser 25 ans. En 2025, 7,0 % des prêts accordés dépassaient 25 ans et la durée moyenne à l'octroi était de 22,4 ans.",
      },
      {
        q: "Un prêt relais est-il soumis à la règle des 35 % ?",
        a: "Non. L'article 3 de la décision du HCSF exclut expressément les crédits relais de son champ d'application, de même que les crédits renégociés, les rachats de prêts souscrits auprès d'un autre établissement et les regroupements de crédits. Le plafond de 35 % et la durée de 25 ans ne s'y appliquent donc pas. La banque continue néanmoins d'apprécier votre solvabilité et la charge du relais pèse sur votre trésorerie jusqu'à la vente.",
      },
      {
        q: "Faut-il 10 % d'apport pour acheter un appartement ?",
        a: "Aucun texte n'impose de taux d'apport minimum : c'est une politique propre à chaque banque. En 2025, 17,5 % des crédits accordés en France présentaient un prêt principal supérieur à 100 % de la valeur d'achat du bien hors droits de mutation, selon l'ACPR. Le prêt principal couvrait toutefois en moyenne 79,9 % de cette valeur. À Villeurbanne, les frais d'acquisition d'un appartement ancien représentent 7 à 8 % du prix et ne sont finançables par le prêt que dans certains montages.",
      },
      {
        q: "Quel revenu faut-il pour emprunter 250 000 € à Villeurbanne ?",
        a: "Environ 3 460 € de revenu mensuel net avant impôt pour un prêt sur 25 ans au taux de 3,2 %, ce qui donne une mensualité de 1 212 € hors assurance, soit 35 % du revenu. Sur 20 ans, la mensualité monte à 1 412 € et le revenu nécessaire à environ 4 030 €. Avec un budget de 250 000 € hors frais d'acquisition, on achète environ 65 m² à Gratte-Ciel et 91 m² à Cyprian – Les Brosses, aux prix médians des ventes de 2025.",
      },
      {
        q: "Un investisseur locatif a-t-il les mêmes chances de dépasser 35 % ?",
        a: "Non. Depuis le 1er juillet 2023, au moins 70 % de la marge de flexibilité des banques est réservée aux acquéreurs de leur résidence principale, dont au moins 30 % aux primo-accédants. La production non conforme réalisée hors résidence principale est donc limitée à 6 % de la production totale, contre 20 % pour l'ensemble. À taux d'effort égal, un investisseur locatif se dispute une part beaucoup plus étroite du quota de dérogation.",
      },
    ],
  },
  {
    slug: "charges-copropriete",
    title:
      "Charges de copropriété : la répartition, et qui paie l'année de la vente",
    metaDescription:
      "Comment se répartissent les charges de copropriété, qui les paie l'année de la vente, ce que coûte l'état daté (380 € TTC) et depuis quand votre copropriété doit tenir un plan pluriannuel de travaux.",
    h1: "Charges de copropriété : la répartition, et qui paie l'année de la vente",
    excerpt:
      "Les charges générales se répartissent à la quote-part du lot, celles d'équipement selon l'utilité objective. À la vente, le vendeur doit la provision du trimestre en cours et ne récupère pas son fonds de travaux. L'état daté reste plafonné à 380 € TTC.",
    date: "2026-03-05",
    updated: "2026-12-04",
    internalHref: "/acheter",
    internalLabel: "Acheter en toute sérénité",
    blocks: [
      { type: "p", text: "**Les charges de copropriété se répartissent selon deux règles, pas une : les charges générales à la quote-part de parties communes de votre lot, les charges de services collectifs et d'équipements communs selon l'utilité objective qu'ils présentent pour lui.** C'est le règlement de copropriété qui fixe ces clés. Le reste de cette page répond aux questions qui coûtent le plus cher quand on les découvre trop tard : qui paie quoi l'année de la vente, ce que devient le fonds de travaux, et ce que le syndic peut facturer." },
      { type: "p", text: "À Villeurbanne, **2 065 copropriétés sont immatriculées au registre national**, pour 165 101 lots. Nous avons extrait ce registre le 15 octobre 2026 pour établir ce que personne ne publie à cette échelle : la taille réelle de ces copropriétés et, surtout, **depuis quelle date chacune doit tenir un plan pluriannuel de travaux**. Pour les trois quarts d'entre elles, c'est seulement depuis le 1er janvier 2025." },

      { type: "h2", text: "Comment se répartissent les charges de copropriété ?" },
      { type: "p", text: "**Il existe deux catégories de charges et deux clés de répartition distinctes.** Les charges générales — administration, conservation et entretien des parties communes — sont dues par tous les copropriétaires, proportionnellement à la valeur relative de leur lot. Les charges de services collectifs et d'éléments d'équipement commun — chauffage, eau chaude, ascenseur, interphone, antenne — se répartissent, elles, selon l'utilité objective que ces services présentent pour chaque lot." },
      { type: "p", text: "La différence est très concrète. Un parking en sous-sol ne participe ni au chauffage ni à l'antenne collective, parce que ces équipements ne lui sont d'aucune utilité. Pour l'ascenseur, la charge varie selon l'étage desservi et la superficie du lot : un rez-de-chaussée paie moins qu'un cinquième étage. En revanche, un copropriétaire ne peut pas refuser de payer sa part d'ascenseur au motif qu'il ne s'en sert jamais — **le critère est l'utilité objective, pas l'usage réel.**" },
      { type: "p", text: "Trois dépenses échappent à toute répartition et restent imputables à un seul copropriétaire : les frais de recouvrement engagés contre lui, les prestations personnelles du syndic qu'il a demandées, et les travaux d'intérêt collectif réalisés sur ses parties privatives." },

      { type: "h3", text: "Qu'est-ce qu'un tantième, et où trouver le mien ?" },
      { type: "p", text: "**Le tantième est la fraction de la copropriété attachée à votre lot, exprimée en millièmes ou en dix-millièmes, et il figure dans l'état descriptif de division annexé au règlement de copropriété.** Il est fixé selon la consistance, la superficie et la situation du lot — jamais selon son usage ni le nombre d'occupants. Il sert à deux choses : votre part de charges générales, et votre poids de vote en assemblée générale." },

      { type: "h2", text: "Quand les charges sont-elles appelées, et que se passe-t-il en fin d'année ?" },
      { type: "p", text: "**Chaque année, l'assemblée générale vote un budget prévisionnel pour les dépenses courantes, et le syndic appelle des provisions exigibles le premier jour de chaque trimestre**, sauf si l'assemblée a fixé une autre période — mensuelle, par exemple. Ces appels ne sont pas le montant définitif de vos charges : ce sont des avances." },
      { type: "p", text: "À la clôture de l'exercice, le syndic compare les provisions encaissées aux dépenses réellement engagées. Un moins-perçu donne lieu à un appel complémentaire, qui n'est exigible qu'après l'approbation des comptes par l'assemblée. Un trop-perçu est reversé aux copropriétaires selon leur quote-part. **Cette date d'approbation des comptes compte beaucoup à la vente** : c'est elle, et non la date de l'acte, qui désigne qui encaisse ou qui règle la régularisation." },

      { type: "h2", text: "Qui paie les charges de copropriété l'année de la vente ?" },
      { type: "p", text: "**La règle légale ne proratise rien : le vendeur doit la provision du budget prévisionnel dès lors qu'elle était exigible avant la vente, et les dépenses hors budget prévisionnel incombent à celui qui est copropriétaire au jour où le paiement est demandé.** Un vendeur qui signe le 5 avril reste donc redevable de tout le trimestre entamé le 1er avril. Vendeur et acquéreur peuvent convenir d'une autre répartition dans l'acte — les notaires le prévoient presque systématiquement, au prorata du temps de détention — mais cet accord ne vaut qu'entre eux." },
      {
        type: "table",
        caption:
          "Qui doit quoi, l'année de la vente d'un lot de copropriété",
        headers: ["Somme en jeu", "Qui la doit, à défaut d'accord", "Ce qui déclenche l'obligation"],
        rows: [
          ["Provision du budget prévisionnel", "Le vendeur", "L'exigibilité au 1er jour du trimestre, ou de la période votée"],
          ["Dépense hors budget prévisionnel", "Le copropriétaire du jour de l'appel", "La date à laquelle le paiement est demandé"],
          ["Appel de fonds pour travaux votés", "Le vendeur si l'appel est émis avant la vente, l'acquéreur s'il est émis après", "Le calendrier d'appel voté, pas la date du vote ni le début du chantier"],
          ["Régularisation annuelle, en trop ou en moins", "Le copropriétaire en place à l'approbation des comptes", "La date d'approbation des comptes"],
          ["Cotisation déjà versée au fonds de travaux", "Acquise au syndicat : elle n'est pas remboursée au vendeur", "La vente ne rouvre pas le fonds"],
        ],
        source:
          "Décret n° 67-223 du 17 mars 1967, articles 6-2 (règle générale) et 6-3 (accord entre les parties). Fiche service-public.gouv.fr F32920, vérifiée le 13 février 2026.",
      },
      { type: "p", text: "**Ce que la répartition conventionnelle ne change pas : elle n'est pas opposable au syndic.** Le syndic continue d'appeler les charges auprès du propriétaire inscrit, à charge pour celui qui a payé de se retourner contre l'autre. Si l'acquéreur compte sur un remboursement du vendeur, mieux vaut que la somme soit séquestrée chez le notaire que promise dans une clause." },
      { type: "p", text: "📌 **La même mécanique joue sur l'autre ligne du décompte de vente, avec une règle différente.** Pour [la taxe foncière de l'année de la vente](/blog/taxe-fonciere-vente-qui-paie), ce n'est pas l'exigibilité qui décide mais la propriété au 1er janvier : le vendeur en est redevable pour l'année entière, et le remboursement au prorata n'existe que si une clause le prévoit. À Villeurbanne, la part qui revient à l'acheteur est de **47,9 % en médiane**, mesurée sur les 1 869 ventes d'appartements de 2025." },
      { type: "p", text: "⚠️ **Le cas qui surprend le plus souvent est celui des travaux votés avant la vente mais appelés après.** Ils sont dus par l'acquéreur, même si le vote a eu lieu des mois avant son arrivée dans l'immeuble et même si le chantier n'a pas commencé. C'est précisément pour cela que les procès-verbaux des trois dernières assemblées générales se lisent avant de signer, et non après." },

      { type: "h2", text: "Le fonds de travaux est-il perdu quand on vend ?" },
      { type: "p", text: "**Oui : les sommes versées au fonds de travaux sont définitivement acquises au syndicat et ne sont pas remboursées au vendeur.** Elles restent attachées au lot, dont elles augmentent la valeur — c'est la logique même du dispositif. Depuis 2023, le texte prévoit expressément que l'acquéreur peut consentir à verser au vendeur un montant équivalent à ces sommes, en sus du prix de vente. Ce n'est pas automatique : cela se négocie et s'écrit." },
      { type: "p", text: "Le montant en jeu n'est pas symbolique. La cotisation annuelle au fonds ne peut être inférieure à **5 % du budget prévisionnel** et, si l'assemblée a adopté un plan pluriannuel de travaux, elle ne peut non plus être inférieure à **2,5 % du montant des travaux que ce plan prévoit**. L'assemblée peut toujours voter davantage. La part du fonds rattachée au lot et le montant de la dernière cotisation versée font partie des informations financières que le vendeur doit remettre à l'acquéreur avant la signature : c'est là qu'on en lit le montant exact." },

      { type: "h2", text: "Combien coûte l'état daté, et qui le paie ?" },
      { type: "p", text: "**L'état daté est plafonné à 380 € TTC et il est à la charge du vendeur.** Seul le syndic peut l'établir ; il le transmet au notaire, qui le demande au moment de préparer l'acte. Le plafond est fixé par le décret n° 2020-153 du 21 février 2020, et toute facturation supérieure peut être contestée — y compris lorsque la vente porte sur plusieurs lots." },
      { type: "p", text: "Le document se lit en trois parties : ce que le vendeur doit au syndicat (provisions exigibles, charges impayées, avances de trésorerie, quote-part d'un emprunt collectif), ce que le syndicat doit au vendeur, et ce qui sera à la charge de l'acquéreur (provisions non encore exigibles, reconstitution des avances). Une annexe récapitule les charges et travaux des deux derniers exercices ainsi que les procédures judiciaires en cours." },
      { type: "p", text: "**Ce plafond a été attaqué, et il a tenu.** Deux chambres FNAIM — Grand Paris et Alpes-Maritimes — demandaient au Premier ministre de réexaminer les 380 €, qu'elles jugeaient déconnectés des coûts réels. **Le Conseil d'État a rejeté leur requête le 17 mars 2026, par sa décision n° 499299**, retenant notamment que la seule hausse générale des coûts et de l'inflation ne démontre pas que le plafond ne couvre plus la prestation, et relevant un avis de l'Autorité de la concurrence selon lequel l'établissement d'un état daté représente, dans la plupart des cas, environ une heure de travail. Le plafond de 380 € TTC reste donc en vigueur." },
      { type: "p", text: "⚠️ **Une vigilance subsiste, et elle porte un autre nom.** Le plafond ne couvre que l'état daté lui-même. Certains syndics facturent en plus un « pré-état daté », établi au stade du compromis, qui n'entre pas dans le champ du décret et n'est donc pas plafonné. Si cette ligne apparaît sur un devis, elle se discute — et elle ne remplace pas l'état daté, qui restera dû." },

      { type: "h2", text: "Quels documents de copropriété doit-on recevoir avant d'acheter ?" },
      { type: "p", text: "**Le vendeur doit remettre à l'acquéreur un dossier de copropriété au plus tard à la signature de la promesse de vente, et le délai de rétractation de dix jours ne commence pas à courir tant que ce dossier n'est pas reçu.** C'est la sanction la plus utile à connaître : un dossier incomplet ne bloque pas la vente, il repousse le point de départ du délai pendant lequel l'acquéreur peut encore renoncer." },
      { type: "p", text: "Les pièces d'organisation et de fonctionnement sont les suivantes :" },
      { type: "ul", items: [
        "**La fiche synthétique de la copropriété** : son organisation et ses données techniques et financières.",
        "**Le règlement de copropriété et l'état descriptif de division**, avec les actes qui les ont modifiés. C'est là que figurent vos tantièmes et les clés de répartition.",
        "**Les procès-verbaux des assemblées générales des trois dernières années**, où se lisent les travaux votés et les litiges en cours.",
        "**Le carnet d'entretien de l'immeuble.**",
        "**Les conclusions du diagnostic technique global (DTG)**, s'il en existe un.",
        "**Le plan pluriannuel de travaux**, ou son projet.",
        "**Une notice d'information** sur les droits et obligations des copropriétaires et le fonctionnement du syndicat.",
      ] },
      { type: "p", text: "S'y ajoutent quatre informations financières, et ce sont elles qui engagent votre budget :" },
      { type: "ul", items: [
        "**Le montant des charges courantes du budget prévisionnel et des charges hors budget prévisionnel** payées par le vendeur au titre des deux exercices comptables précédant la vente.",
        "**La part du fonds de travaux rattachée au lot** et le montant de la dernière cotisation versée.",
        "**Les sommes que l'acquéreur pourrait devoir au syndicat**, une avance de trésorerie par exemple.",
        "**L'état global des impayés de charges dans la copropriété et de la dette du syndicat envers ses fournisseurs.** C'est l'indicateur de santé le plus direct de l'immeuble, et le plus souvent survolé.",
      ] },
      { type: "p", text: "Deux pièces arrivent plus tard, par le notaire : **l'état daté**, et un **certificat du syndic de moins d'un mois** attestant que le vendeur est quitte de toute dette envers le syndicat. Le dossier de diagnostic technique du logement lui-même — DPE, amiante, plomb, électricité, gaz, termites, état des risques — suit une liste distincte, dont nous détaillons [le contenu et les durées de validité pièce par pièce](/blog/diagnostics-obligatoires-vente). La surface privative du lot, elle, relève de [la loi Carrez](/blog/loi-carrez-surface)." },

      { type: "h2", text: "Combien de copropriétés compte Villeurbanne, et de quelle taille sont-elles ?" },
      { type: "p", text: "**2 065 copropriétés sont immatriculées à Villeurbanne, pour 165 101 lots au total, dont 73 582 lots d'habitation.** La copropriété villeurbannaise médiane compte 44 lots. C'est une ville de copropriétés moyennes et petites : 429 d'entre elles, soit 20,8 %, comptent moins de dix lots à usage de logement, de bureau ou de commerce." },
      { type: "p", text: "⚠️ **Et voici la distinction qui décide de vos obligations : le « nombre de lots » qui compte juridiquement n'est pas le nombre total de lots.** La loi raisonne sur les seuls lots à usage de logements, de bureaux ou de commerces : elle ne compte ni les caves, ni les parkings, ni les celliers. À Villeurbanne, ce compteur légal totalise **79 797 lots contre 165 101 lots en tout**, et **1 744 copropriétés sur 2 065, soit 84,5 %, ont un compteur légal inférieur à leur nombre total de lots** — pour la copropriété médiane, il en représente la moitié. Une résidence de 60 lots sur le papier peut n'en compter que 25 au sens de la loi, et basculer ainsi dans une autre catégorie d'obligations." },
      {
        type: "table",
        caption:
          "Les 2 065 copropriétés de Villeurbanne par taille au sens de la loi, et la date depuis laquelle chacune doit tenir un plan pluriannuel de travaux",
        headers: ["Lots à usage de logement, bureau ou commerce", "Copropriétés", "Part", "Lots concernés", "Obligation depuis le"],
        rows: [
          ["Plus de 200", "36", "1,7 %", "11 317", "1er janvier 2023"],
          ["De 51 à 200", "432", "20,9 %", "37 597", "1er janvier 2024"],
          ["50 au plus", "1 597", "77,3 %", "30 883", "1er janvier 2025"],
          ["**Ensemble**", "**2 065**", "**100 %**", "**79 797**", "—"],
        ],
        source:
          "Registre national d'immatriculation des copropriétés (RNIC, Anah / data.gouv.fr), fichier à actualisation quotidienne extrait le 15 octobre 2026, copropriétés de code commune 69266. Le registre est déclaratif : il reflète ce que les syndics et les notaires y ont déclaré. Les parts sont arrondies au dixième et la somme des trois valeurs affichées vaut 99,9 %.",
      },
      { type: "p", text: "Ces trois dates ne sont pas un détail de calendrier : elles disent depuis quand votre assemblée générale aurait dû voter un plan pluriannuel de travaux et ajuster la cotisation au fonds. **Pour 1 597 copropriétés villeurbannaises sur 2 065, l'obligation n'est entrée en vigueur que le 1er janvier 2025.** C'est récent, et cela explique qu'autant de petites copropriétés n'aient encore ni plan voté ni cotisation réévaluée. Un acquéreur qui réclame le plan pluriannuel d'une résidence de trente lots à Villeurbanne pose donc une question parfaitement légitime, mais souvent sans réponse écrite à ce jour." },

      { type: "h2", text: "Qu'est-ce que le plan pluriannuel de travaux, et qui doit en avoir un ?" },
      { type: "p", text: "**Tout immeuble à destination partielle ou totale d'habitation soumis à la loi de 1965 doit faire établir un projet de plan pluriannuel de travaux à l'expiration d'un délai de quinze ans à compter de la réception des travaux de construction.** Le plan programme les travaux sur dix ans et s'actualise tous les dix ans. L'obligation est entrée en vigueur par paliers selon la taille de la copropriété : le 1er janvier 2023 au-delà de 200 lots, le 1er janvier 2024 de 51 à 200 lots, le 1er janvier 2025 pour 50 lots au plus." },
      { type: "p", text: "Le projet recense les travaux nécessaires à la sauvegarde de l'immeuble, à la santé et à la sécurité des occupants, aux économies d'énergie et à la réduction des émissions de gaz à effet de serre ; il estime le niveau de performance atteignable, chiffre sommairement les coûts, les hiérarchise et propose un échéancier sur dix ans. Les travaux retenus et leur échéancier sont ensuite intégrés au carnet d'entretien de l'immeuble." },
      { type: "p", text: "**Une dispense existe** : si un diagnostic technique global ne fait apparaître aucun besoin de travaux dans les dix années suivant son élaboration, le syndicat est dispensé d'établir le projet de plan. C'est l'une des raisons de demander le DTG, quand il existe, avant de s'inquiéter de l'absence de plan." },

      { type: "h2", text: "Que vérifier avant d'acheter en copropriété à Villeurbanne ?" },
      { type: "ol", items: [
        "**Le montant réel des charges sur deux exercices**, et non celui annoncé dans l'annonce. Le vendeur doit vous le remettre pour les deux exercices précédant la vente, en distinguant charges courantes et charges hors budget prévisionnel.",
        "**Les procès-verbaux des trois dernières assemblées**, en cherchant précisément les travaux votés dont les appels de fonds n'ont pas encore été émis : ceux-là seront à votre charge.",
        "**L'état global des impayés et la dette fournisseurs.** Dans une copropriété où les impayés sont élevés, les charges des copropriétaires à jour finissent par absorber la défaillance des autres.",
        "**Le plan pluriannuel de travaux et la part du fonds rattachée au lot** — et, à défaut de plan, depuis quand l'obligation s'applique à une résidence de cette taille (voir le tableau ci-dessus).",
        "**Les équipements qui pèsent durablement** : ascenseur, chauffage collectif, gardiennage, espaces verts. Ce sont eux, et non la surface du lot, qui expliquent l'essentiel des écarts de charges d'un immeuble à l'autre.",
      ] },
      { type: "p", text: "Un dernier repère villeurbannais, utile pour savoir à qui s'adresser : **parmi les 1 480 copropriétés de la commune qui déclarent au registre le type de leur syndic, 95,5 % ont un syndic professionnel et 4,5 % un syndic bénévole.** Les 585 autres n'ont pas renseigné ce champ, ce qui ne veut pas dire qu'elles sont sans syndic." },
      { type: "p", text: "📌 **La rémunération de ce syndic est un forfait annuel voté en assemblée générale, propre à chaque copropriété : elle ne figure dans aucun barème public, y compris le nôtre.** Le contrat type imposé par le décret du 26 mars 2015 enferme en outre dans une liste limitative les prestations particulières qui peuvent être facturées en plus de ce forfait. Nous expliquons [pourquoi aucun tarif de syndic ne peut être affiché à l'avance, et quand une copropriété peut remettre le sien en concurrence](/faire-gerer) : la mise en concurrence n'est plus triennale depuis le 1er juin 2020, contrairement à ce que beaucoup de pages publient encore." },

      { type: "h2", text: "Où sont écrites ces règles ?" },
      { type: "p", text: "**La répartition des charges est à l'article 10 de la loi n° 65-557 du 10 juillet 1965, le fonds de travaux à son article 14-2-1, le plan pluriannuel de travaux à son article 14-2 et les frais d'état daté à son article 10-1.** La répartition entre vendeur et acquéreur relève des articles 6-2 et 6-3 du décret n° 67-223 du 17 mars 1967, et le contenu de l'état daté de son article 5. Le plafond de 380 € TTC est fixé par le décret n° 2020-153 du 21 février 2020. Les documents à remettre à l'acquéreur sont aux articles L721-1 à L721-3 du code de la construction et de l'habitation, les délais de rétractation et de réflexion aux articles L271-1 à L271-3 du même code." },
      { type: "p", text: "Les éléments de cette page ont été vérifiés le 15 octobre 2026 sur les sources suivantes : les fiches service-public.gouv.fr « Charges de copropriété » (F2590) et « Faut-il un état daté pour vendre un logement dans une copropriété ? » (F37294), toutes deux vérifiées le 18 février 2026 ; « Qui paie les charges de copropriété l'année de la vente du logement ? » (F32920), vérifiée le 13 février 2026 ; « Vente d'un logement en copropriété » (F2604), vérifiée le 21 août 2025 ; les fiches de l'Institut national de la consommation sur le fonds de travaux (vérifiée le 11 février 2026) et sur le plan pluriannuel de travaux (vérifiée le 26 juin 2026) ; et la décision n° 499299 du Conseil d'État du 17 mars 2026 sur le plafonnement de l'état daté. Les données locales proviennent du registre national d'immatriculation des copropriétés, extrait le 15 octobre 2026." },
    ],
    faq: [
      {
        q: "Qui paie les charges de copropriété l'année de la vente, le vendeur ou l'acheteur ?",
        a: "Selon la loi, le vendeur doit la provision du budget prévisionnel dès lors qu'elle était exigible avant la vente : un vendeur qui signe le 5 avril reste redevable de tout le trimestre entamé le 1er avril, sans prorata. Les dépenses hors budget prévisionnel incombent en revanche à celui qui est copropriétaire au jour où le paiement est demandé. Vendeur et acquéreur peuvent convenir d'un prorata dans l'acte, mais cet accord n'est pas opposable au syndic : celui-ci continue d'appeler les charges auprès du propriétaire inscrit.",
      },
      {
        q: "Récupère-t-on le fonds de travaux quand on vend son appartement ?",
        a: "Non. Les sommes versées au fonds de travaux sont définitivement acquises au syndicat et ne sont pas remboursées au vendeur : elles restent attachées au lot. Depuis 2023, l'acquéreur peut toutefois consentir à verser au vendeur un montant équivalent à ces sommes, en sus du prix de vente. Rien ne le rend automatique : cela se négocie et s'écrit dans l'acte.",
      },
      {
        q: "Combien un syndic peut-il facturer pour un état daté ?",
        a: "380 € TTC au maximum, plafond fixé par le décret n° 2020-153 du 21 février 2020, et la somme est à la charge du vendeur. Toute facturation supérieure peut être contestée, y compris si la vente porte sur plusieurs lots. Le Conseil d'État a rejeté le 17 mars 2026, par sa décision n° 499299, le recours de deux chambres FNAIM qui demandaient le relèvement de ce plafond : il reste en vigueur. Attention en revanche au « pré-état daté » parfois facturé au stade du compromis, qui n'entre pas dans le champ du décret et n'est donc pas plafonné.",
      },
      {
        q: "Les travaux votés avant la vente sont-ils à la charge du vendeur ?",
        a: "Pas nécessairement. Ce qui compte est la date d'émission de l'appel de fonds, et non la date du vote ni le début du chantier : le vendeur paie les appels émis avant la vente, l'acquéreur ceux émis après. Un acquéreur peut donc devoir financer des travaux votés plusieurs mois avant son arrivée dans l'immeuble, et même non commencés. C'est pourquoi les procès-verbaux des trois dernières assemblées générales se lisent avant de signer.",
      },
      {
        q: "Un copropriétaire du rez-de-chaussée peut-il refuser de payer l'ascenseur ?",
        a: "Non, mais sa part est plus faible. Les charges d'ascenseur se répartissent selon l'utilité objective de l'équipement pour chaque lot : elles varient avec l'étage desservi et la superficie du lot, de sorte qu'un rez-de-chaussée paie moins qu'un étage élevé. Le critère est l'utilité objective et non l'usage réel : ne jamais prendre l'ascenseur ne dispense pas d'y contribuer. En revanche, un lot qu'un équipement ne peut pas desservir n'en paie pas les charges — un parking en sous-sol ne participe ni au chauffage ni à l'antenne collective.",
      },
      {
        q: "Depuis quand une copropriété doit-elle avoir un plan pluriannuel de travaux ?",
        a: "Cela dépend de son nombre de lots à usage de logement, de bureau ou de commerce. L'obligation s'applique depuis le 1er janvier 2023 au-delà de 200 lots, depuis le 1er janvier 2024 de 51 à 200 lots, et depuis le 1er janvier 2025 pour 50 lots au plus. L'immeuble doit par ailleurs avoir plus de quinze ans depuis la réception des travaux de construction. À Villeurbanne, 1 597 des 2 065 copropriétés immatriculées relèvent du dernier palier, soit 77,3 % : pour la majorité des copropriétés de la commune, l'obligation est donc récente.",
      },
      {
        q: "Comment connaître ses tantièmes de charges de copropriété ?",
        a: "Ils figurent dans l'état descriptif de division annexé au règlement de copropriété, que le vendeur doit vous remettre au plus tard à la signature de la promesse de vente. Les tantièmes sont fixés selon la consistance, la superficie et la situation du lot, et non selon son usage ou le nombre d'occupants. Ils déterminent à la fois votre part de charges générales et votre poids de vote en assemblée générale.",
      },
    ],
  },
  {
    slug: "preavis-depot-garantie-location-villeurbanne",
    title:
      "Préavis et dépôt de garantie à Villeurbanne : les règles de la zone tendue",
    metaDescription:
      "Villeurbanne est en zone tendue : le préavis du locataire passe de 3 mois à 1 mois, mais seulement si la lettre de congé le mentionne. Plafonds du dépôt de garantie, délais de restitution et pénalité de retard, sourcés.",
    h1: "Préavis de départ et dépôt de garantie à Villeurbanne : ce que change la zone tendue",
    excerpt:
      "Villeurbanne figure à l'annexe du décret qui liste les communes en zone tendue — décret n° 2025-1267 du 22 décembre 2025 pour un bail signé, reconduit ou renouvelé depuis le 24 décembre 2025. Le préavis du locataire d'un logement vide y tombe de 3 mois à 1 mois, mais ce n'est PAS automatique : la lettre de congé doit indiquer l'adresse du logement et le fait de bénéficier du préavis réduit, sinon le délai de 3 mois s'applique — soit 1 810 € de loyer en plus au loyer médian villeurbannais (905 €/mois HC pour 62 m²). Côté dépôt de garantie : plafond de 1 mois de loyer hors charges en logement vide, 2 mois en meublé, interdit si le loyer est payable d'avance au trimestre et en bail mobilité, non augmentable en cours de bail ni au renouvellement ; restitution sous 1 mois si les deux états des lieux concordent, 2 mois sinon, provision de charges de copropriété plafonnée à 20 % du dépôt, et retard majoré de 10 % du loyer mensuel hors charges par mois entamé (90,50 € ici). Points que les guides nationaux publient faux : le départ à la retraite, la démission et la fin de droits au chômage donnent 3 mois et non 1 ; seule la perte d'emploi donne 1 mois. Et la fin de l'encadrement des loyers le 23 novembre 2026 ne supprimerait pas le préavis d'un mois, qui repose sur un autre texte.",
    date: "2026-10-28",
    updated: "2026-11-21",
    internalHref: "/gestion-locative",
    internalLabel: "Confier la gestion de mon bien",
    blocks: [
      { type: "p", text: "**Villeurbanne est en zone tendue, et le préavis du locataire d'un logement vide y est donc de 1 mois au lieu de 3.** Mais cette réduction n'est pas automatique, et c'est le point que presque toutes les pages consultées sur cette question publient à l'envers : la lettre de congé doit **indiquer l'adresse du logement et le fait de bénéficier du préavis réduit à un mois**. Si elle ne le fait pas, le délai de 3 mois s'applique — au loyer médian villeurbannais, cela représente **1 810 € de loyer payés pour rien**." },
      { type: "p", text: "Cette page réunit les deux sujets qui décident de la fin d'un bail : le **préavis** (sa durée, ses conditions de forme, son point de départ) et le **dépôt de garantie** (son plafond, son délai de restitution, ce qui peut en être retenu). Tous les chiffres sont sourcés, fiche par fiche, avec leur date de vérification. Côté bailleur, les obligations correspondantes sont détaillées sur [notre page gestion locative](/gestion-locative)." },

      { type: "h2", text: "Villeurbanne est-elle en zone tendue en 2026 ?" },
      { type: "p", text: "**Oui.** Villeurbanne figure à l'annexe du décret qui fixe la liste des communes en zone tendue, et le décret en vigueur est le **décret n° 2025-1267 du 22 décembre 2025** pour un bail signé, reconduit ou renouvelé **depuis le 24 décembre 2025**. Ce classement ouvre deux droits distincts, qu'il ne faut pas confondre : le **préavis réduit à un mois pour le locataire** et l'**encadrement des loyers**." },
      { type: "p", text: "La liste se lit **à la date du bail**, et non à la date du départ : trois textes se succèdent selon que le bail a été signé, reconduit ou renouvelé avant le 27 août 2023, entre le 27 août 2023 et le 24 décembre 2025, ou depuis le 24 décembre 2025. **Villeurbanne est classée dans les trois cas**, mais la liste a bel et bien bougé dans la Métropole de Lyon le 24 décembre 2025 : Oullins et Pierre-Bénite en sont sorties en tant que communes distinctes, et la commune née de leur fusion, **Oullins-Pierre-Bénite**, y est entrée." },
      { type: "p", text: "⚠️ **Et sur ce point précis, deux pages officielles du même site se contredisaient encore au 28 octobre 2026.** Le simulateur « Savoir si un logement est situé en zone tendue » (vérifié le 15 janvier 2026) annonce être conforme au **décret n° 2023-822 du 25 août 2023**, qu'il présente comme « le dernier décret en vigueur », alors que le simulateur « Délai de préavis du locataire » (vérifié le 20 janvier 2026) cite bien le **décret n° 2025-1267 du 22 décembre 2025**. Un locataire qui vérifie sa commune sur le premier consulte donc une liste périmée. Pour Villeurbanne, la conclusion est la même dans les deux cas ; pour une commune fusionnée de la Métropole, elle peut différer." },

      { type: "h2", text: "Le préavis d'un mois en zone tendue est-il automatique ?" },
      { type: "p", text: "**Non, et c'est l'erreur la plus coûteuse de ce sujet.** Le préavis n'est de 1 mois **qu'à la condition d'indiquer dans la lettre de congé** l'adresse du logement loué et le fait de bénéficier d'un délai réduit à un mois, au titre de l'**article 15 de la loi n° 89-462 du 6 juillet 1989** et du décret listant les communes en zone tendue. **À défaut de cette mention, le délai de préavis est de 3 mois.**" },
      { type: "p", text: "La fiche officielle répète la même formule pour chacun des motifs de réduction, sans exception : « Si vous ne le faites pas, le délai de préavis est de 3 mois. » Autrement dit, le droit existe mais il ne se déclenche pas tout seul : **il se réclame, par écrit, dans le congé lui-même.** Un congé déjà envoyé sans la mention ne se rattrape pas en téléphonant à l'agence." },
      { type: "p", text: "**Ce que cela coûte, en euros, à Villeurbanne.** Au loyer médian communal de 14,6 €/m² hors charges, un appartement de 62 m² — la surface médiane des ventes villeurbannaises — se loue **905 € par mois hors charges**. Deux mois de préavis supplémentaires représentent donc **1 810 € hors charges**, soit davantage qu'une année complète de gestion locative déléguée sur le même bien." },

      { type: "p", text: "Rédiger un congé qui ouvre réellement le préavis d'un mois à Villeurbanne demande sept précautions, dans cet ordre :" },
      {
        type: "steps",
        name: "Rédiger un congé qui ouvre réellement le préavis d'un mois à Villeurbanne",
        items: [
          { name: "Écrivez un congé, pas un e-mail", text: "Le congé est un acte écrit. Il se donne par lettre recommandée avec demande d'avis de réception, par acte de commissaire de justice, ou par remise en main propre contre récépissé ou émargement. Un simple e-mail ou un appel ne fait pas courir le préavis." },
          { name: "Faites figurer l'adresse du logement loué", text: "C'est l'une des deux mentions exigées pour le préavis réduit : l'adresse complète du logement que vous quittez, celle qui permet de vérifier que la commune est bien classée en zone tendue." },
          { name: "Réclamez expressément le préavis d'un mois", text: "Indiquez noir sur blanc que vous bénéficiez d'un délai de préavis réduit à un mois, conformément à l'article 15 de la loi n° 89-462 du 6 juillet 1989 et au décret fixant la liste des communes en zone tendue. Sans cette mention, le préavis est de 3 mois." },
          { name: "Comptez le délai depuis la réception, pas depuis l'envoi", text: "Le préavis court à partir du jour où le bailleur reçoit la lettre. Un préavis d'un mois dont la lettre est reçue le 5 septembre expire à minuit le 5 octobre." },
          { name: "Payez le loyer jusqu'au terme du préavis", text: "Le loyer et les charges restent dus à la date convenue jusqu'à la fin du bail. Déduire le dépôt de garantie du dernier loyer est illégal, même si vous partez dans quelques jours." },
          { name: "Organisez un état des lieux de sortie comparable à celui d'entrée", text: "C'est la pièce qui décide du sort du dépôt de garantie, et elle décide aussi du délai de restitution : un mois si les deux états des lieux concordent, deux mois sinon." },
          { name: "Donnez votre nouvelle adresse et votre RIB à la remise des clés", text: "C'est à ce moment que part le délai de restitution. Et si le retard de restitution vient de ce que vous n'avez pas communiqué votre nouvelle adresse, la pénalité de 10 % par mois entamé ne s'applique pas." },
        ],
      },

      { type: "h2", text: "Quels motifs donnent un préavis d'un mois en dehors de la zone tendue ?" },
      { type: "p", text: "Hors zone tendue, le préavis du locataire d'un logement vide est de **3 mois**, sauf situation particulière ouvrant droit à 1 mois. Ces situations sont limitativement énumérées, et **chacune suppose d'être mentionnée dans le congé avec un justificatif**, faute de quoi les 3 mois s'appliquent. Un logement meublé, lui, relève d'un préavis de 1 mois quelle que soit la zone." },
      { type: "p", text: "🔴 **Et c'est ici que les guides nationaux se trompent le plus souvent.** Plusieurs d'entre eux rangent la retraite ou la démission parmi les motifs de réduction : la fiche officielle dit l'inverse." },
      {
        type: "table",
        caption: "Durée du préavis du locataire d'un logement vide, selon la situation",
        source:
          "Source : service-public.gouv.fr, fiche F1168 « Préavis et formalités du congé donné par le locataire », vérifiée le 16 avril 2026. Article 15 de la loi n° 89-462 du 6 juillet 1989.",
        headers: ["Situation du locataire", "Préavis", "Mention + justificatif exigés"],
        rows: [
          ["Logement situé en zone tendue (dont Villeurbanne)", "1 mois", "Oui — adresse du logement et mention du préavis réduit"],
          ["Logement meublé, quelle que soit la zone", "1 mois", "Non"],
          ["Obtention d'un logement social", "1 mois", "Oui"],
          ["Bénéficiaire du RSA ou de l'AAH", "1 mois", "Oui"],
          ["État de santé incompatible avec le logement", "1 mois", "Oui — certificat médical"],
          ["Victime de violences au sein du couple", "1 mois", "Oui"],
          ["Obtention d'un premier emploi", "1 mois", "Oui"],
          ["Changement de lieu de travail (mutation)", "1 mois", "Oui — sans condition d'éloignement"],
          ["Perte d'emploi, rupture conventionnelle, fin de CDD", "1 mois", "Oui"],
          ["Départ à la retraite", "3 mois", "—"],
          ["Démission ou abandon de poste", "3 mois", "—"],
          ["Fin de droits à l'assurance chômage", "3 mois", "—"],
          ["Cessation d'activité d'un indépendant ou libéral", "3 mois", "—"],
          ["Logement en péril ou insalubre", "Aucun préavis", "Bailleur préalablement averti et mis en demeure d'agir"],
        ],
      },
      { type: "p", text: "Deux précisions que la fiche apporte et qu'on trouve rarement ailleurs. D'abord, une **simple fatigue physique ou psychique, même médicalement constatée, ne suffit pas** : le préavis reste de 3 mois, le motif de santé supposant que le logement ne soit plus compatible avec l'état du locataire. Ensuite, un **nouvel emploi consécutif à une perte d'emploi** ouvre le préavis d'un mois seulement si la perte et le nouvel emploi interviennent **au cours du même bail** : si le locataire était déjà au chômage à la signature, le préavis reste de 3 mois." },

      { type: "h2", text: "Quel est le plafond du dépôt de garantie à Villeurbanne ?" },
      { type: "p", text: "**Le dépôt de garantie ne peut pas dépasser 1 mois de loyer hors charges pour un logement vide, et 2 mois hors charges pour un meublé.** Le montant doit figurer dans le bail, et le bailleur **ne peut l'augmenter ni en cours de bail, ni au renouvellement**. Ces plafonds sont nationaux : la zone tendue ne les modifie pas." },
      { type: "p", text: "Entre vide et meublé, la différence ne s'arrête pas au dépôt de garantie et au préavis. Le meublé a son propre statut, son propre régime d'imposition des loyers et ses propres obligations déclaratives, y compris auprès de la mairie. Nous les avons réunis sur [notre page sur la location meublée et le LMNP](/blog/lmnp-location-meublee)." },
      { type: "p", text: "Deux cas d'interdiction pure et simple, que beaucoup de bailleurs ignorent : lorsque le **loyer est payable d'avance par trimestre**, le dépôt de garantie est **interdit** ; il l'est également dans un **bail mobilité**. En revanche, un loyer payable d'avance chaque mois ou tous les deux mois autorise le dépôt, dans la limite des plafonds ci-dessus." },
      {
        type: "table",
        caption: "Plafond du dépôt de garantie, et ce que cela représente au loyer médian villeurbannais (62 m² à 14,6 €/m² hors charges, soit 905 €/mois)",
        source:
          "Source : service-public.gouv.fr, fiche F31269 « Dépôt de garantie dans un bail d'habitation », onglets Logement vide et Logement meublé, vérifiée le 9 juin 2026. Article 22 de la loi n° 89-462 du 6 juillet 1989. Montants en euros : calcul Markus Immobilier sur le loyer médian communal.",
        headers: ["Type de bail et paiement du loyer", "Plafond légal", "Soit, sur un 62 m² villeurbannais"],
        rows: [
          ["Logement vide, loyer payé d'avance chaque mois ou tous les 2 mois", "1 mois de loyer hors charges", "905 €"],
          ["Logement meublé, loyer payé d'avance chaque mois ou tous les 2 mois", "2 mois de loyer hors charges", "1 810 €"],
          ["Logement vide ou meublé, loyer payable d'avance au trimestre", "Dépôt interdit", "0 €"],
          ["Bail mobilité", "Dépôt interdit", "0 €"],
        ],
      },

      { type: "h2", text: "Dans quel délai le dépôt de garantie doit-il être rendu ?" },
      { type: "p", text: "**Un mois si l'état des lieux de sortie est conforme à celui d'entrée, deux mois s'il révèle des dégradations imputables au locataire.** Le délai court **à partir du jour où le locataire rend les clés**, en main propre ou par lettre recommandée avec avis de réception — pas à partir de la fin du bail. C'est donc la remise des clés qu'il faut dater, et l'état des lieux qui fixe lequel des deux délais s'applique." },
      { type: "p", text: "Le montant rendu peut être inférieur au montant versé, pour deux raisons qu'il faut distinguer. Une **retenue** correspond à une somme restant due — loyer ou charges impayés, réparations locatives non faites — et le bailleur doit remettre les justificatifs correspondants (états des lieux, photos, devis ou factures, lettre de réclamation restée sans réponse). Une **provision** est différente : lorsque le logement est en copropriété, le bailleur peut conserver une somme jusqu'à l'arrêté annuel des comptes de l'immeuble, **dans la limite de 20 % du dépôt de garantie**, puis doit régulariser et rendre le solde **dans le mois qui suit l'approbation définitive des comptes**." },
      { type: "p", text: "**En cas de retard, le dépôt dû au locataire est majoré de 10 % du loyer mensuel hors charges par mois de retard commencé** — soit **90,50 € par mois entamé** sur notre 62 m² à 905 €. La pénalité se réclame par lettre recommandée de mise en demeure. ⚠️ **Une exception à connaître des deux côtés** : elle ne s'applique pas lorsque le retard vient de ce que le locataire n'a pas communiqué sa nouvelle adresse lors de la remise des clés." },

      { type: "h2", text: "Peut-on ne pas payer le dernier mois de loyer puisque le bailleur garde le dépôt ?" },
      { type: "p", text: "**Non, c'est illégal, et la fiche officielle le dit sans nuance.** Le locataire doit payer l'intégralité du loyer et des charges à la date convenue jusqu'à la fin du bail, et il lui est interdit de déduire du dernier loyer le montant du dépôt de garantie. Le dépôt garantit d'éventuels manquements constatés **après** le départ : il n'est pas une avance sur loyer." },
      { type: "p", text: "Les conséquences sont concrètes. Le bailleur **ne délivre pas de quittance de loyer** — document indispensable pour obtenir une aide au logement —, il peut faire pratiquer une **saisie conservatoire** sur le compte bancaire du locataire **sans passer devant un juge**, et il peut demander au juge la condamnation au paiement du loyer impayé." },

      { type: "h2", text: "La fin de l'encadrement des loyers supprimerait-elle le préavis d'un mois à Villeurbanne ?" },
      { type: "p", text: "**Non, et c'est une confusion fréquente : les deux règles ne reposent pas sur le même texte.** Le préavis réduit à un mois découle de l'article 15 de la loi du 6 juillet 1989 et du décret qui liste les communes en zone tendue — le décret n° 2025-1267 du 22 décembre 2025. L'encadrement des loyers, lui, est une **expérimentation distincte** (article 140 de la loi ELAN du 23 novembre 2018, portée de 5 à 8 ans par la loi 3DS du 21 février 2022)." },
      { type: "p", text: "Cette expérimentation arrive à son **terme le 23 novembre 2026**. **Elle a été prolongée de deux ans, à périmètre constant : le texte a été adoptée définitivement par l'Assemblée nationale en deuxième lecture, sans modification, le 19 novembre 2026 (scrutin public n° 10062), après le vote du Sénat du 21 octobre 2026.** Au 21 novembre 2026, sa promulgation et sa publication au Journal officiel ne sont pas encore intervenues. 📌 À noter pour la suite : l'encadrement et le préavis réduit reposent sur deux textes distincts — même sans encadrement des loyers, Villeurbanne resterait inscrite à l'annexe du décret zone tendue, et le préavis du locataire resterait donc de un mois. Les plafonds de loyer applicables aujourd'hui, et l'arrêté préfectoral dont ils dépendent, sont détaillés sur [notre page gestion locative](/gestion-locative)." },

      { type: "h2", text: "Et le préavis du propriétaire qui veut reprendre son logement ?" },
      { type: "p", text: "**La réduction de la zone tendue ne bénéficie qu'au locataire.** Le propriétaire d'un logement vide doit, lui, faire en sorte que le locataire **reçoive la lettre de congé au moins 6 mois avant la date d'échéance du bail**. Si la lettre parvient en retard au locataire, le congé n'est pas valable — le préavis du bailleur ne se rattrape donc pas, il se planifie." },
      { type: "p", text: "Pour un bailleur, ces deux délais asymétriques — six mois pour reprendre, un mois pour se voir rendre les clés — sont précisément ce qui rend la vacance locative coûteuse à Villeurbanne. L'arbitrage chiffré entre gérer soi-même et déléguer, vacance et impayés compris, est fait sur [gestion locative à Villeurbanne : déléguer ou gérer seul](/gestion-locative), et le détail de nos prestations sur [faire gérer son bien](/faire-gerer)." },

      { type: "h2", text: "Les sources, avec leur date de vérification" },
      { type: "p", text: "Toutes les règles de cette page proviennent de fiches officielles, consultées et relevées le **28 octobre 2026** :" },
      {
        type: "ul",
        items: [
          "**Préavis du locataire** : [service-public.gouv.fr, fiche F1168](https://www.service-public.gouv.fr/particuliers/vosdroits/F1168), vérifiée le 16 avril 2026 — durée, mentions obligatoires, motifs de réduction, point de départ du délai.",
          "**Dépôt de garantie** : [service-public.gouv.fr, fiche F31269](https://www.service-public.gouv.fr/particuliers/vosdroits/F31269), vérifiée le 9 juin 2026 — plafonds, interdictions, retenues, provision de 20 %, pénalité de 10 %.",
          "**Préavis du propriétaire** : [service-public.gouv.fr, fiche F929](https://www.service-public.gouv.fr/particuliers/vosdroits/F929), vérifiée le 1er juin 2026 — délai de 6 mois en logement vide.",
          "**Liste des communes en zone tendue** : décret n° 2025-1267 du 22 décembre 2025, applicable aux baux signés, reconduits ou renouvelés depuis le 24 décembre 2025, cité par le [simulateur officiel du délai de préavis](https://www.service-public.gouv.fr/simulateur/calcul/delaiPreavisLocataire) (vérifié le 20 janvier 2026).",
          "**Textes de référence** : articles 15 et 22 de la loi n° 89-462 du 6 juillet 1989 ; article 140 de la loi ELAN du 23 novembre 2018 ; loi 3DS du 21 février 2022.",
        ],
      },
      { type: "p", text: "Les montants en euros sont calculés par Markus Immobilier sur le loyer médian communal hors charges (14,6 €/m², carte des loyers data.gouv.fr) appliqué à 62 m², surface médiane des ventes d'appartements villeurbannaises. Ce sont des ordres de grandeur locaux, pas le loyer de votre logement." },
    ],
    faq: [
      {
        q: "Le préavis est-il de 1 mois ou de 3 mois à Villeurbanne ?",
        a: "Villeurbanne est classée en zone tendue : le préavis du locataire d'un logement vide y est de 1 mois au lieu de 3. Mais la réduction n'est pas automatique. La lettre de congé doit indiquer l'adresse du logement loué et le fait de bénéficier d'un préavis réduit à un mois, au titre de l'article 15 de la loi du 6 juillet 1989 et du décret listant les communes en zone tendue. Sans cette mention, le délai de 3 mois s'applique.",
      },
      {
        q: "Quel décret fixe aujourd'hui la liste des communes en zone tendue ?",
        a: "Le décret n° 2025-1267 du 22 décembre 2025, pour un bail signé, reconduit ou renouvelé depuis le 24 décembre 2025. Villeurbanne y figure, comme dans les listes précédentes. La liste se lit à la date du bail et non à la date du départ. Attention : au 28 octobre 2026, le simulateur officiel permettant de vérifier sa commune citait encore le décret n° 2023-822 du 25 août 2023 comme dernier décret en vigueur, alors que le simulateur du délai de préavis citait bien celui de 2025.",
      },
      {
        q: "À partir de quand le préavis commence-t-il à courir ?",
        a: "À partir du jour où le bailleur reçoit la lettre de congé, et non du jour de son envoi. Un préavis d'un mois dont la lettre est reçue le 5 septembre expire à minuit le 5 octobre. Le congé doit être donné par lettre recommandée avec avis de réception, par acte de commissaire de justice, ou remis en main propre contre récépissé ou émargement.",
      },
      {
        q: "Le départ à la retraite permet-il un préavis d'un mois ?",
        a: "Non. Selon la fiche F1168 de service-public.gouv.fr, le départ à la retraite, la démission ou l'abandon de poste, la fin de droits à l'assurance chômage et la cessation d'activité d'un indépendant relèvent d'un préavis de 3 mois. Seule la perte d'emploi — licenciement, rupture conventionnelle, fin de CDD — ouvre le préavis d'un mois, à condition qu'elle précède l'envoi du congé et en soit proche. À Villeurbanne, la question est de toute façon secondaire : la zone tendue ouvre déjà le préavis d'un mois pour un logement vide.",
      },
      {
        q: "Quel est le montant maximum du dépôt de garantie ?",
        a: "Un mois de loyer hors charges pour un logement vide, deux mois hors charges pour un meublé. Le montant doit être écrit dans le bail et ne peut être augmenté ni en cours de bail ni au renouvellement. Le dépôt de garantie est purement et simplement interdit lorsque le loyer est payable d'avance par trimestre, ainsi qu'en bail mobilité. La zone tendue ne modifie pas ces plafonds, qui sont nationaux.",
      },
      {
        q: "Dans quel délai le propriétaire doit-il rendre le dépôt de garantie ?",
        a: "Un mois si l'état des lieux de sortie est conforme à celui d'entrée, deux mois s'il révèle des dégradations imputables au locataire. Le délai part du jour de la remise des clés, en main propre ou par lettre recommandée avec avis de réception, et non de la fin du bail.",
      },
      {
        q: "Que peut retenir le propriétaire sur le dépôt de garantie ?",
        a: "Deux choses différentes. Les retenues correspondent à des sommes restant dues — loyers ou charges impayés, réparations locatives non faites — et le propriétaire doit en remettre les justificatifs : états des lieux, photos, devis ou factures, lettre de réclamation restée sans réponse. La provision est autre chose : en copropriété, le propriétaire peut conserver jusqu'à 20 % du dépôt dans l'attente de l'arrêté annuel des comptes de l'immeuble, puis doit régulariser et rendre le solde dans le mois suivant l'approbation définitive des comptes.",
      },
      {
        q: "Que se passe-t-il si le dépôt de garantie est rendu en retard ?",
        a: "La somme due au locataire est majorée de 10 % du loyer mensuel hors charges pour chaque mois de retard commencé, soit environ 90,50 € par mois entamé pour un 62 m² loué 905 € hors charges au loyer médian villeurbannais. Le locataire met le propriétaire en demeure par lettre recommandée avec avis de réception. Cette pénalité ne s'applique pas si le retard est dû au fait que le locataire n'a pas communiqué sa nouvelle adresse lors de la remise des clés.",
      },
      {
        q: "Peut-on utiliser le dépôt de garantie pour payer le dernier mois de loyer ?",
        a: "Non, c'est illégal. Le loyer et les charges restent dus en totalité jusqu'à la fin du bail. Un locataire qui déduit le dépôt de son dernier loyer ne reçoit pas de quittance — document indispensable pour une aide au logement — et le propriétaire peut faire pratiquer une saisie conservatoire sur son compte bancaire sans passer devant un juge, puis demander au juge sa condamnation au paiement.",
      },
      {
        q: "Si l'encadrement des loyers s'arrête le 23 novembre 2026, le préavis repasse-t-il à 3 mois ?",
        a: "Non. Les deux règles reposent sur des textes différents. L'encadrement des loyers est une expérimentation issue de la loi ELAN du 23 novembre 2018, prolongée par la loi 3DS du 21 février 2022, qui arrivait à terme le 23 novembre 2026 et a été prolongée de deux ans : le texte a été adoptée définitivement par l'Assemblée nationale en deuxième lecture, sans modification, le 19 novembre 2026 (scrutin public n° 10062), après le vote du Sénat du 21 octobre 2026, sa promulgation n'étant pas encore intervenue au 21 novembre 2026. Le préavis d'un mois, lui, découle de l'article 15 de la loi du 6 juillet 1989 et du décret listant les communes en zone tendue. Même sans encadrement des loyers, Villeurbanne resterait en zone tendue et le préavis resterait de un mois.",
      },
      {
        q: "Quel préavis le propriétaire doit-il respecter pour reprendre son logement ?",
        a: "Pour un logement vide, le locataire doit recevoir la lettre de congé au moins 6 mois avant la date d'échéance du bail. Si la lettre lui parvient en retard, le congé n'est pas valable. La réduction de préavis liée à la zone tendue ne bénéficie qu'au locataire, jamais au propriétaire.",
      },
    ],
  },
  {
    slug: "cout-gestion-locative",
    title: "Barème de gestion locative : ce que l'agence doit afficher",
    metaDescription:
      "Le taux de gestion locative est libre, mais son affichage est obligatoire — et c'est un prix maximum, négociable à la baisse depuis le 1er avril 2022. Ce que couvre le pourcentage, les frais fixes, la GLI et la déductibilité.",
    h1: "Barème de gestion locative : ce que l'agence doit afficher, et ce qui se négocie",
    excerpt:
      "Aucun barème national ne fixe le taux de gestion locative : il est libre. Ce qui est encadré, c'est son affichage — et depuis le 1er avril 2022 le prix affiché est un maximum, que le texte invite à négocier à la baisse. Chez Markus Immobilier : 6 % des encaissements, minimum 25 € par lot, plus 20 €/an de débours et 2,5 % de GLI en option.",
    date: "2026-02-19",
    updated: "2026-11-29",
    internalHref: "/faire-gerer",
    internalLabel: "Nos tarifs de gestion locative à Villeurbanne",
    blocks: [
      { type: "p", text: "**Les honoraires de gestion locative ne sont fixés par aucun barème national : ils sont libres.** Ce que la réglementation encadre, ce n'est pas leur montant mais leur publication — tout professionnel doit afficher le prix maximum de ses prestations de gestion immobilière, toutes taxes comprises, à l'entrée de son agence, en vitrine et en ligne. Chez Markus Immobilier, la gestion courante est facturée **6 % du total des encaissements mensuels par lot** (minimum 25 €) : [notre barème de gestion locative](/honoraires) est public, ligne par ligne. Leur déductibilité, en revanche, ne dépend pas de l'agence mais de votre régime d'imposition : elle n'existe qu'au régime réel, et pas au micro-foncier, où un abattement forfaitaire est censé tout couvrir — [l'arbitrage est chiffré ailleurs](/gestion-locative)." },

      { type: "h2", text: "Le taux de gestion affiché par une agence est-il négociable ?" },
      { type: "p", text: "**Oui, et c'est le texte lui-même qui le dit : le barème affiché est un maximum.** Depuis le 1er avril 2022, l'arrêté du 10 janvier 2017 n'oblige plus les professionnels de l'immobilier à afficher les prix « effectivement » pratiqués de leurs prestations, mais leurs prix « maximums » pratiqués. L'arrêté du 26 janvier 2022 a remplacé ce seul mot, et sa notice indique que le changement vise à permettre aux consommateurs qui le souhaitent de négocier à la baisse ; il corrige aussi une situation où un barème affiché pouvait être regardé comme non respecté lorsqu'il avait justement été négocié en faveur du client." },
      { type: "p", text: "Trois conséquences pratiques pour un bailleur, qui se lisent dans le même article 2. L'obligation d'affichage vise expressément la **gestion immobilière**, et pas seulement la vente et la location (I). Les prix doivent être annoncés **toutes taxes comprises** (II), ce qui interdit de comparer un taux HT à un taux TTC sans le dire. Et ils doivent être **visibles à l'entrée de l'agence, en vitrine, et accessibles en ligne** (IV) : un taux qu'il faut arracher au téléphone n'est pas un barème affiché." },
      { type: "p", text: "C'est pourquoi une réponse du type « entre 6 et 8 %, ça dépend » ne vous engage à rien et ne vous renseigne pas davantage : dans son analyse de ce texte, l'ANIL écrit que les « fourchettes » de prix ne sont pas admises. La bonne demande n'est donc pas « quel est votre taux ? » mais « envoyez-moi votre barème » — c'est un document que l'agence a déjà l'obligation d'avoir publié. Le nôtre est [en ligne, ligne par ligne](/honoraires)." },
      { type: "p", text: "Sources : arrêté du 10 janvier 2017 relatif à l'information des consommateurs par les professionnels intervenant dans une transaction immobilière, article 2, dans sa version en vigueur depuis le 1er avril 2022 ; arrêté du 26 janvier 2022 modifiant l'arrêté du 10 janvier 2017, article 1er et notice (JORF n° 0029 du 4 février 2022, texte n° 6, NOR ECOC2138946A) ; ANIL, analyse juridique n° 2017-08 « Information des candidats à la location et à l'achat : affichage des honoraires des professionnels et annonces immobilières », à jour au 20 mars 2017. Textes lus le 13 novembre 2026." },

      { type: "h2", text: "Que risque une agence qui n'affiche pas son barème de gestion ?" },
      { type: "p", text: "**Une amende administrative, plafonnée à 3 000 € lorsque le professionnel est une personne physique et à 15 000 € lorsqu'il s'agit d'une société.** La sanction ne figure pas dans l'arrêté lui-même : elle est dans le code de la consommation. Son article L131-5 punit « tout manquement aux dispositions de l'article L. 112-1 […] ainsi qu'aux dispositions des arrêtés pris pour son application », et l'arrêté du 10 janvier 2017 est précisément un arrêté pris pour l'application de cet article L112-1." },
      { type: "p", text: "La chaîne tient en trois textes, et il vaut la peine de la connaître avant de comparer des agences. L'article **L112-1** du code de la consommation pose l'obligation d'informer le consommateur sur les prix et les conditions d'exécution des services, « selon des modalités fixées par arrêtés du ministre chargé de l'économie ». L'**arrêté du 10 janvier 2017** fixe ces modalités pour les professionnels d'une transaction immobilière, et son article 2 vise expressément la gestion immobilière. L'article **L131-5** attache l'amende au manquement à l'un comme à l'autre ; elle est prononcée par l'administration, non par un juge." },
      { type: "p", text: "**Conséquence pratique : demander un barème de gestion n'est pas demander une faveur.** Une agence qui renvoie à un rendez-vous commercial plutôt qu'à un document déjà publié ne vous fait pas gagner du temps : elle vous prive du seul élément qui permet de la comparer à une autre avant même de la rencontrer. Ce document existe par obligation, et il doit être accessible en ligne." },
      { type: "p", text: "**Un barème peut en revanche comporter des paliers, et un palier n'est pas une fourchette.** Le III du même article 2 admet que le professionnel affiche des tranches de prix et les éléments de leur calcul, à condition d'en indiquer clairement le caractère cumulatif. Ce que l'ANIL écarte, ce sont les fourchettes, et la différence est pratique : un palier dit quel taux s'applique à quel montant, et permet donc de calculer ce que vous paierez avant d'appeler ; une fourchette ne dit rien et ne permet rien." },
      { type: "p", text: "Sources : code de la consommation, articles L112-1 et L131-5, dans leur version en vigueur, lus le 29 novembre 2026 sur la republication des codes de droit.org (payload XML du code de la consommation, dernière mise à jour du 20 novembre 2026) ; arrêté du 10 janvier 2017, article 2, II à IV, version en vigueur depuis le 1er avril 2022 ; ANIL, analyse juridique n° 2017-08, à jour au 20 mars 2017, qui donne la base légale de cet arrêté — les articles L111-1 et L112-1 du code de la consommation — et écarte les fourchettes de prix." },

      { type: "h2", text: "Que comprend exactement une gestion locative ?" },
      { type: "p", text: "**Une gestion locative couvre la recherche et la sélection du locataire, la rédaction du bail, les états des lieux, l'encaissement des loyers et l'émission des quittances, la gestion des sinistres et des impayés, et le suivi des obligations légales du bailleur.** C'est cette prestation-là que le pourcentage rémunère, et c'est précisément son périmètre qu'il faut comparer d'un barème à l'autre : deux taux identiques peuvent ne pas couvrir les mêmes actes." },
      { type: "p", text: "Deux frais fixes s'ajoutent au pourcentage dans notre barème, et c'est précisément ce que les fourchettes publiées ailleurs ne disent pas : **20 € par an** de frais et débours (extranet), et **45 € par lot et par an** si vous souhaitez recevoir les courriers par voie postale." },
      { type: "h2", text: "Quelles options s'ajoutent au taux de gestion locative ?" },
      { type: "p", text: "**Deux familles de prestations se facturent en dehors du taux : la garantie loyers impayés, et les interventions ponctuelles.** Aucune n'est obligatoire, et c'est là que deux barèmes de même taux se séparent vraiment." },
      { type: "p", text: "La **garantie loyers impayés (GLI)** peut s'ajouter pour sécuriser vos revenus en cas de défaut du locataire : elle est facturée **2,5 %** chez Markus Immobilier. Les interventions ponctuelles (aide à la déclaration des revenus fonciers, envoi d'un congé en recommandé, clôture de gestion, suivi de travaux) sont tarifées à part, à l'unité." },
      { type: "h2", text: "Le taux de gestion est-il le bon critère pour choisir une agence ?" },
      { type: "p", text: "**Le taux n'est pas le bon critère : le coût d'une gestion se compare au temps et au risque qu'elle évite, pas à zéro.** Sur un appartement villeurbannais de 62 m² loué au loyer médian communal, une année de gestion déléguée coûte **672 €** quand **un seul mois de vacance locative coûte 905 €**, soit 1,3 année de gestion : l'arbitrage se joue sur la vacance et les impayés, pas sur le taux. Le calcul complet est sur [notre page gestion locative](/gestion-locative)." },
      { type: "p", text: "Cet article donne le cadre de l'affichage des honoraires et nos deux frais fixes. Si votre question est **combien ça coûte en euros sur votre bien**, le calcul complet est fait sur un appartement villeurbannais réel — 62 m² loué au loyer médian communal, coût d'une année de gestion, seuil d'application du minimum, comparaison de deux taux HT et TTC — sur [ce que coûte la gestion locative à Villeurbanne](/faire-gerer)." },
      { type: "p", text: "Deux règles de fin de bail pèsent davantage sur le rendement que le taux de gestion, et elles sont souvent découvertes trop tard : à Villeurbanne, **le préavis du locataire d'un logement vide est de un mois** et non de trois, et le **dépôt de garantie est plafonné à un mois de loyer hors charges**, avec une pénalité de 10 % du loyer par mois entamé en cas de restitution tardive. Le détail, sourcé, est sur [préavis et dépôt de garantie en zone tendue](/blog/preavis-depot-garantie-location-villeurbanne)." },
    ],
    faq: [
      {
        q: "Que risque une agence qui n'affiche pas son barème de gestion locative ?",
        a: "Une amende administrative, plafonnée à 3 000 € pour une personne physique et à 15 000 € pour une personne morale. L'obligation d'information sur les prix vient de l'article L112-1 du code de la consommation ; l'arrêté du 10 janvier 2017 en fixe les modalités pour les professionnels de l'immobilier, gestion immobilière comprise ; et l'article L131-5 du même code sanctionne le manquement à l'un comme à l'autre. L'amende est prononcée par l'administration et non par un juge : un bailleur n'a donc pas de recours à exercer lui-même, mais il sait que le barème qu'il réclame est un document dû.",
      },
      {
        q: "« Entre 6 et 8 % » est-il un barème de gestion locative ?",
        a: "Non. Un barème indique un prix maximum par prestation ; une fourchette donnée au téléphone n'indique rien de vérifiable et ne permet aucune comparaison. L'ANIL écrit, dans son analyse juridique n° 2017-08, que les « fourchettes » de prix ne sont pas admises. À ne pas confondre avec les tranches de prix, que le III de l'article 2 de l'arrêté du 10 janvier 2017 autorise expressément : un palier dit quel taux s'applique à quel montant et a sa place dans un barème, une fourchette non.",
      },
      {
        q: "Deux agences affichent 6 % : comment savoir laquelle coûtera le plus cher ?",
        a: "En comparant trois choses avant le taux — le périmètre de la prestation, l'assiette du pourcentage, et les frais fixes. Deux taux identiques peuvent ne pas couvrir les mêmes actes (états des lieux, gestion des impayés, suivi des sinistres) ni porter sur la même base. Chez Markus Immobilier, le barème ajoute 20 € par an de frais et débours et 45 € par lot et par an si les courriers partent par voie postale : ce sont ces lignes-là, et non le pourcentage, qui séparent deux barèmes affichés au même taux.",
      },
      {
        q: "Le pourcentage de gestion s'applique-t-il au loyer ou à tout ce qui est encaissé ?",
        a: "C'est la question qui change le montant à taux égal, et elle se pose à chaque agence. Le barème de Markus Immobilier porte sur le total des encaissements mensuels par lot, avec un minimum de 25 €. Demandez donc si le pourcentage s'applique au loyer hors charges ou à l'ensemble des sommes encaissées, et faites-le écrire : deux barèmes à 6 % ne se comparent pas si l'un a une assiette plus large que l'autre.",
      },
      {
        q: "Un barème envoyé par e-mail sur demande suffit-il ?",
        a: "Non : l'envoi sur demande ne remplace pas la publication. Le IV de l'article 2 de l'arrêté du 10 janvier 2017 impose un affichage à l'entrée de l'agence et en vitrine, et un accès en ligne. Un taux qu'il faut obtenir par téléphone ou par courriel n'est donc pas un barème affiché, même s'il est exact, et l'absence de publication expose le professionnel à l'amende de l'article L131-5 du code de la consommation.",
      },
    ],
  },
  {
    slug: "rentabilite-locative-lyon",
    title:
      "Rentabilité locative à Villeurbanne : le rendement réel, quartier par quartier",
    metaDescription:
      "Rendement locatif brut calculé sur les prix d'appartements réellement signés à Villeurbanne en 2025 : 4,47 % à Ferrandière, 6,40 % à Cyprian – Les Brosses, 4,91 % sur la commune. Frais de notaire, passage au net et loyer plafonné.",
    h1: "Rentabilité locative à Villeurbanne : le rendement réel, quartier par quartier",
    excerpt:
      "Le rendement brut calculé sur les prix d'appartements réellement signés à Villeurbanne en 2025 : de 4,47 % à Ferrandière – Maisons-Neuves à 6,40 % à Cyprian – Les Brosses, 4,91 % sur la commune entière. Frais de notaire compris, il faut retirer au moins 0,31 à 0,45 point.",
    date: "2026-02-05",
    updated: "2026-11-21",
    internalHref: "/estimation",
    internalLabel: "Estimer un bien avant d'investir",
    blocks: [
      { type: "p", text: "**À Villeurbanne, le rendement locatif brut d'un appartement va de 4,47 % à 6,40 % selon le quartier, et il s'établit à 4,91 % sur la commune entière.** Ces chiffres croisent les prix réellement signés en 2025 (base DVF) et le loyer médian communal, 14,60 €/m² hors charges. Ils sont plus bas que la plupart des rendements affichés en ligne, pour une raison simple : ils partent des prix payés, pas des prix demandés — un écart que nous avons [mesuré source par source](/blog/investir-locatif-lyon)." },

      { type: "h2", text: "Quelle rentabilité locative peut-on vraiment espérer à Villeurbanne ?" },
      { type: "p", text: "**Entre 4,5 % et 6,4 % brut selon le quartier, et 4,9 % au niveau de la commune.** Le calcul est toujours le même : loyer annuel hors charges divisé par le prix d'achat. Ce qui change d'un tableau à l'autre, c'est le prix placé au dénominateur — ici la médiane des ventes d'appartements enregistrées à Villeurbanne en 2025 dans la base DVF, et non un prix d'annonce." },
      {
        type: "table",
        caption:
          "Rendement locatif brut par quartier de Villeurbanne, au prix médian des ventes 2025 et au loyer médian communal",
        headers: [
          "Quartier",
          "Médiane 2025",
          "Rendement brut",
          "Frais de notaire inclus",
        ],
        rows: [
          ["Cyprian – Les Brosses", "2 738 €/m²", "6,40 %", "5,95 %"],
          ["Cusset – Bonnevay", "3 171 €/m²", "5,53 %", "5,14 %"],
          ["Buers – Croix-Luizet", "3 271 €/m²", "5,36 %", "4,98 %"],
          ["Perralière – Grandclément", "3 375 €/m²", "5,19 %", "4,83 %"],
          ["Charpennes – Tonkin", "3 524 €/m²", "4,97 %", "4,62 %"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 846 €/m²", "4,56 %", "4,24 %"],
          ["Ferrandière – Maisons-Neuves", "3 923 €/m²", "4,47 %", "4,15 %"],
          ["**Villeurbanne (commune)**", "**3 567 €/m²**", "**4,91 %**", "**4,57 %**"],
        ],
        source:
          "Prix : médianes DVF 2025 (data.gouv.fr / Etalab), calcul Markus Immobilier. Loyer : 14,60 €/m² hors charges, médiane communale de la carte des loyers publiée sur data.gouv.fr. Frais de notaire : 7,5 %.",
      },
      { type: "p", text: "**Ce que ce tableau ne dit pas.** Il applique le même loyer à tous les quartiers, parce qu'il n'existe pas de loyer de référence publié à la maille du quartier. Les écarts que vous lisez ci-dessus sont donc exactement des écarts de prix, à loyer constant : un secteur où les loyers réels dépassent la médiane communale rendra un peu plus, un secteur en dessous un peu moins. Nous préférons l'écrire plutôt que de fabriquer un loyer par quartier que personne ne mesure." },
      { type: "p", text: "C'est aussi pourquoi nous ne publions pas le même tableau par nombre de pièces : un T1 se loue nettement plus cher au mètre carré qu'un T4, et un loyer unique donnerait un classement faux. Ce que nos données disent sans ambiguïté, en revanche, c'est le prix — le T1 médian s'échange à 4 000 €/m² à Villeurbanne en 2025, le T4 à 3 211 €/m² — soit 19,7 % de moins au mètre carré pour le T4, ou 24,6 % de plus pour le T1. Les deux formulations décrivent le même écart : elles ne se rapportent simplement pas à la même base." },
      { type: "p", text: "Trois de ces sept quartiers ont leur propre page de marché, où le prix au m² est repris avec le nombre de ventes qui le fonde et son évolution depuis 2022 : [Cusset – Bonnevay](/agence-immobiliere-cusset), le mieux placé des trois dans le tableau ci-dessus avec 213 ventes en 2025, [Charpennes – Tonkin](/agence-immobiliere-charpennes) (200 ventes) et [Gratte-Ciel](/agence-immobiliere-gratte-ciel) (655 ventes, le quartier le plus actif de la commune)." },

      { type: "h2", text: "Pourquoi le rendement que je calcule est-il plus bas que celui qu'on m'annonce ?" },
      { type: "p", text: "**Parce que le calcul annoncé part presque toujours d'un prix trop bas et d'un loyer trop haut.** Trois erreurs reviennent, et toutes les trois poussent le résultat dans le même sens : vers le haut. Les corriger fait perdre entre un demi-point et un point et demi." },
      { type: "ol", items: [
        "**Le prix d'annonce n'est pas le prix signé.** Un rendement calculé sur un prix demandé est un rendement que personne n'obtient. Les [prix réellement payés par quartier à Villeurbanne](/blog/prix-immobilier-villeurbanne-2026) sont publics : ils viennent de la base DVF, qui enregistre les mutations effectives.",
        "**Le loyer de référence est pris trop haut.** Démonstration au prix médian de Gratte-Ciel – Dedieu – Charmettes, 3 846 €/m² en 2025 : pour afficher 6 % de rendement brut, il faudrait louer à 19,23 €/m² hors charges, soit près de 32 % au-dessus de la médiane communale. Ce n'est pas impossible, mais ce n'est plus un cas médian — et à Villeurbanne le loyer est plafonné (voir plus bas).",
        "**Les frais d'acquisition disparaissent du dénominateur.** Une opération ne coûte pas le prix affiché, mais ce prix plus les [frais de notaire, 7 à 8 % dans l'ancien](/blog/frais-de-notaire-lyon-2026).",
      ] },

      { type: "h2", text: "Faut-il inclure les frais de notaire dans le calcul de rentabilité ?" },
      { type: "p", text: "**Oui, et cela retire au moins 0,31 à 0,45 point de rendement brut selon le quartier.** Ce qui est immobilisé dans une opération, c'est le prix plus les frais : c'est donc ce total qui doit figurer au dénominateur. Les calculs ci-dessous appliquent 7,5 %, une hypothèse volontairement basse : le [calcul poste par poste des frais de notaire à Villeurbanne](/blog/frais-de-notaire-lyon-2026) montre que les deux seuls postes exactement calculables — taxes départementales et émoluments du notaire — atteignent déjà 7,49 % à 7,72 % du prix aux niveaux villeurbannais, débours non compris. À 7,5 %, le rendement communal passe de 4,91 % à 4,57 % ; avec les frais réellement dus, il descend légèrement en dessous." },
      { type: "p", text: "L'effet est mécaniquement plus fort là où le rendement de départ est élevé : Cyprian – Les Brosses perd 0,45 point (6,40 % → 5,95 %), Ferrandière – Maisons-Neuves 0,31 point (4,47 % → 4,15 %). Le classement des quartiers, lui, ne bouge pas : des frais proportionnels n'inversent aucun ordre." },

      { type: "h2", text: "Comment passer du rendement brut au rendement net ?" },
      { type: "p", text: "**En convertissant chaque charge annuelle en points de rendement, puis en les retranchant du brut.** C'est plus fiable que de chercher un « rendement net moyen » : les charges d'un logement sont propres à ce logement. Sur le cas de référence ci-dessous, chaque tranche de 100 € de charge annuelle retire 0,055 point." },
      { type: "p", text: "**Le cas de référence.** Un T2 au prix médian villeurbannais de 2025 — **170 000 € pour 45 m²**, les deux médianes des T2 d'appartements vendus en 2025 dans la base DVF — loué au loyer médian communal, soit 657 € par mois hors charges et 7 884 € par an. Rendement brut sur le prix : 4,64 %. Sur le coût total de l'opération, frais de notaire à 7,5 % compris (182 750 €) : 4,31 %. ⚠️ Prix médian et surface médiane sont deux médianes distinctes, calculées chacune sur l'ensemble des T2 : les diviser l'une par l'autre (3 778 €/m²) ne redonne pas le prix médian au m² des T2, qui vaut 3 830 €/m² et qui est lui aussi une médiane. L'écart est normal et il n'est pas une erreur de calcul." },
      {
        type: "table",
        caption:
          "Ce que chaque poste coûte en points de rendement — T2 de 45 m² acheté 170 000 € et loué 657 €/mois HC",
        headers: ["Poste", "Montant", "Effet sur le rendement"],
        rows: [
          ["Frais de notaire (7,5 %)", "12 750 € à l'achat", "−0,32 point"],
          ["Un mois de vacance locative", "657 €", "−0,36 point"],
          ["Gestion locative déléguée (6 % des encaissements + 20 € de débours)", "493 €/an", "−0,27 point"],
          ["Garantie loyers impayés (2,5 %)", "197 €/an", "−0,11 point"],
          ["**Toute autre charge : taxe foncière, charges non récupérables, assurance PNO, entretien**", "**par tranche de 100 €/an**", "**−0,055 point**"],
        ],
        source:
          "Prix et surface : médianes DVF 2025 des T2 villeurbannais. Loyer : médiane communale, carte des loyers data.gouv.fr. Taux de gestion et GLI : barème public Markus Immobilier. Calcul Markus Immobilier, rendements rapportés au coût total de l'opération.",
      },
      { type: "p", text: "**Nous ne publions pas de montant de taxe foncière, et c'est volontaire.** Elle dépend de la valeur locative cadastrale du lot : deux appartements du même immeuble peuvent être imposés différemment, et toute « moyenne villeurbannaise » serait une invention. La seule donnée fiable est l'avis de taxe foncière du vendeur — réclamez-le avant de signer, puis reportez le montant dans la dernière ligne du tableau. Mille euros de taxe foncière, ce sont 0,55 point de rendement en moins." },
      { type: "p", text: "Ce tableau ne porte pas l'impôt sur les loyers, et pour une raison de fond : il ne dépend pas du logement mais du régime de location choisi. À loyer égal, un appartement loué meublé relève du micro-BIC et de son abattement de 50 %, un appartement loué vide du micro-foncier et de son abattement de 30 %, et les deux ne subissent pas les mêmes prélèvements sociaux. L'écart que cela représente, chiffré par tranche d'imposition sur un appartement villeurbannais, est détaillé sur [notre page sur la location meublée et le LMNP](/blog/lmnp-location-meublee)." },
      { type: "p", text: "La gestion déléguée est la seule de ces lignes dont le coût est connu à l'avance : [notre barème](/honoraires) est public et [ce qu'il couvre exactement](/blog/cout-gestion-locative) est détaillé ailleurs. L'arbitrage complet — déléguer ou gérer seul, fiscalité comprise — est traité sur [notre page gestion locative à Villeurbanne](/gestion-locative)." },

      { type: "h2", text: "Le loyer que je peux demander est-il plafonné à Villeurbanne ?" },
      { type: "p", text: "**Oui. Villeurbanne applique l'encadrement des loyers, au même titre que Lyon.** Le loyer hors charges d'un bail neuf ou renouvelé ne peut pas dépasser un plafond — le « loyer de référence majoré » — fixé par arrêté préfectoral, qui varie selon le secteur, le nombre de pièces, l'époque de construction et le caractère meublé ou vide du logement. Un rendement bâti sur un loyer supérieur à ce plafond n'est pas optimiste : il est inapplicable." },
      { type: "p", text: "Le dispositif a connu une secousse judiciaire qu'un investisseur doit connaître. Le [tribunal administratif de Lyon a annulé, le 14 octobre 2025, l'arrêté préfectoral du 29 septembre 2023](https://lyon.tribunal-administratif.fr/decisions-de-justice/dernieres-decisions/encadrement-des-loyers-a-lyon-et-villeurbanne-le-tribunal-annule-l-arrete-prefectoral-prevoyant-sa-mise-en-place) qui instaurait l'encadrement à Lyon et Villeurbanne, en jugeant que la carte annexée ne permettait pas de déterminer les contours exacts des secteurs (requête n° 2309987). L'annulation porte sur un arrêté, pas sur le principe : l'encadrement reste un dispositif légal et [Lyon et Villeurbanne figurent toujours parmi les communes concernées](https://www.service-public.gouv.fr/particuliers/vosdroits/F1314)." },
      { type: "p", text: "En pratique : avant de fixer un loyer ou d'en tirer un rendement, vérifiez le plafond applicable à la date de signature du bail dans [l'arrêté en vigueur publié par la préfecture du Rhône](https://www.rhone.gouv.fr/Actions-de-l-Etat/Amenagement-du-territoire-urbanisme-construction-logement/Logement/Encadrement-des-loyers). Nous ne reproduisons pas ces plafonds ici : ils sont révisés chaque année, et une valeur périmée coûterait plus cher qu'une absence de valeur." },
      { type: "p", text: "**Et deux arrêtés se succèdent à une semaine d'intervalle, ce qui change le calcul selon le jour de signature.** Un bail signé jusqu'au 31 octobre 2026 relève de l'arrêté n° DDT 69-2025-10-23-00004 ; un bail signé à compter du 1ᵉʳ novembre 2026 relève de l'arrêté n° DDT-69-2026-10-23-00004 du 23 octobre 2026. Dans les deux cas, le loyer de référence majoré est supérieur de 20 % au loyer de référence de la catégorie du logement, et le minoré inférieur de 30 % — et c'est une médiane de catégorie (secteur, nombre de pièces, époque de construction, vide ou meublé), jamais la médiane communale." },
      { type: "p", text: "**Dernier point, et c'est une échéance : l'encadrement des loyers est une expérimentation qui arrive à son terme le 23 novembre 2026.** Ouverte par l'article 140 de la loi ELAN du 23 novembre 2018, portée de cinq à huit ans par la loi 3DS du 21 février 2022, elle a été prolongée de deux ans à périmètre constant : le texte a été adoptée définitivement par l'Assemblée nationale en deuxième lecture, sans modification, le 19 novembre 2026 (scrutin public n° 10062), après le vote du Sénat du 21 octobre 2026, et sa promulgation n'était pas encore intervenue au 21 novembre 2026. Le plafond est donc reconduit jusqu'en novembre 2028, mais pas au-delà : un rendement projeté sur dix ans ne peut toujours pas le tenir pour acquis sur toute la période. La mécanique complète — mentions obligatoires du bail, complément de loyer, recours du locataire et sanctions du bailleur — est détaillée sur [notre page gestion locative](/gestion-locative)." },

      { type: "h2", text: "Quel quartier de Villeurbanne offre le meilleur rendement locatif ?" },
      { type: "p", text: "**Cyprian – Les Brosses, avec 6,40 % brut, devant Cusset – Bonnevay (5,53 %) et Buers – Croix-Luizet (5,36 %).** Ce sont les trois quartiers où le prix au mètre carré est le plus bas, et à loyer constant le rendement brut n'est rien d'autre que l'inverse du prix. Le meilleur rendement n'est donc pas une performance : c'est un prix d'entrée bas." },
      { type: "p", text: "Deux réserves avant d'en faire une stratégie. D'abord l'échantillon : la médiane de Cyprian – Les Brosses repose sur 53 ventes en 2025, contre 655 à Gratte-Ciel — elle est plus sensible à quelques transactions atypiques. Ensuite la revente : un rendement élevé ne dit rien de la liquidité du secteur. Le détail quartier par quartier, budget par budget, est dans [notre comparatif des quartiers de Villeurbanne](/blog/ou-acheter-villeurbanne-quartiers)." },

      { type: "h2", text: "Le rendement locatif villeurbannais a-t-il monté ou baissé ?" },
      { type: "p", text: "**Il a monté, mais par le bas : ce sont les prix qui ont reculé.** La médiane communale est passée de 3 981 €/m² en 2022 à 3 567 €/m² en 2025, soit −10,4 %. À loyer inchangé, cette seule baisse a ajouté 0,51 point de rendement brut, de 4,40 % à 4,91 %." },
      { type: "p", text: "La nuance compte pour un acheteur : le rendement d'aujourd'hui est meilleur qu'en 2022 parce que le bien coûte moins cher, pas parce qu'il rapporte davantage. Elle compte tout autant pour un propriétaire qui veut savoir [ce que vaut réellement son bien aujourd'hui](/estimation-immobiliere-villeurbanne)." },

      { type: "p", text: "**Méthode.** Prix : médianes des ventes d'appartements enregistrées à Villeurbanne (commune 69266) en 2025 dans la base DVF publiée par Etalab sur data.gouv.fr, rattachées aux contours de quartiers officiels de la Métropole de Lyon — une seule ligne bâtie par mutation, surfaces d'au moins 10 m², médiane et jamais moyenne. Loyer : médiane communale hors charges de la carte des loyers publiée sur data.gouv.fr, 14,60 €/m² pour un appartement. Frais de notaire : 7,5 % du prix, hypothèse volontairement basse et non un milieu de fourchette — à Villeurbanne, taxes et émoluments seuls pèsent 7,49 % à 7,72 % du prix, débours non compris (calcul détaillé dans l'article consacré aux frais de notaire). Rendements calculés par Markus Immobilier et arrondis au centième de point." },
    ],
    faq: [
      {
        q: "Rendement brut ou rendement net : lequel faut-il regarder ?",
        a: "Le brut sert à comparer des biens entre eux, le net sert à décider. Le rendement brut — loyer annuel hors charges divisé par le prix d'achat — ne dépend que de deux chiffres, ce qui le rend comparable d'un bien à l'autre ; c'est sa seule vertu. Le rendement net retranche les charges réelles du logement (taxe foncière, charges non récupérables, assurance propriétaire non occupant, gestion, vacance) et c'est le seul qui corresponde à ce que vous encaisserez. Sur notre cas de référence villeurbannais, un T2 de 45 m² acheté 170 000 €, chaque tranche de 100 € de charge annuelle retire 0,055 point au brut.",
      },
      {
        q: "Où trouver les prix réellement signés à Villeurbanne ?",
        a: "Dans la base DVF (demandes de valeurs foncières), publiée en accès libre par Etalab sur data.gouv.fr. Elle recense les mutations enregistrées par l'administration fiscale, c'est-à-dire les prix effectivement portés dans les actes, et non les prix demandés dans les annonces. C'est la source des médianes publiées sur cette page : 3 567 €/m² pour la commune en 2025, sur 1 875 ventes d'appartements exploitables, et de 2 738 à 3 923 €/m² selon le quartier.",
      },
      {
        q: "Comment connaître la taxe foncière d'un logement avant de l'acheter ?",
        a: "En demandant au vendeur son dernier avis de taxe foncière, avant de signer le compromis. Le montant dépend de la valeur locative cadastrale du lot et des taux votés par les collectivités : deux appartements du même immeuble peuvent être imposés différemment, et aucune moyenne communale ne remplace l'avis réel. Réclamez dans le même mouvement les trois derniers procès-verbaux d'assemblée générale et le détail des charges de copropriété non récupérables : ce sont les deux autres lignes qui creusent l'écart entre rendement brut et rendement net.",
      },
      {
        q: "Faut-il déduire la vacance locative du rendement ?",
        a: "Oui, et son poids se chiffre simplement : sur notre cas de référence villeurbannais, un mois sans locataire coûte 657 € et retire 0,36 point de rendement. C'est davantage qu'une année entière de gestion déléguée, qui revient à 493 € et 0,27 point. Un rendement annoncé sans hypothèse de vacance suppose implicitement douze mois de loyer sur douze, chaque année, changements de locataire compris.",
      },
      {
        q: "Un rendement brut de 6 % est-il atteignable à Villeurbanne ?",
        a: "Oui, mais pas partout ni au loyer médian. Au prix médian 2025 de Cyprian – Les Brosses, 2 738 €/m², le rendement brut ressort à 6,40 % avec le seul loyer médian communal. En revanche, au prix médian de Gratte-Ciel – Dedieu – Charmettes, 3 846 €/m², atteindre 6 % exigerait un loyer de 19,23 €/m² hors charges, soit près de 32 % au-dessus de la médiane communale — sachant qu'à Villeurbanne le loyer d'un bail neuf ou renouvelé est plafonné par l'arrêté préfectoral d'encadrement des loyers.",
      },
      {
        q: "Les petites surfaces rapportent-elles vraiment plus ?",
        a: "Elles se louent plus cher au mètre carré, mais elles s'achètent aussi plus cher au mètre carré, et c'est ce second point qu'on oublie. À Villeurbanne, sur les ventes de 2025, le T1 médian s'échange à 4 000 €/m² contre 3 211 €/m² pour le T4, soit 24,6 % de plus. Markus Immobilier ne publie pas de rendement par nombre de pièces parce qu'il n'existe pas de loyer de référence public à cette maille : appliquer un loyer unique à toutes les typologies donnerait un classement faux, artificiellement favorable aux grandes surfaces.",
      },
    ],
  },
  {
    slug: "questions-a-poser-visite",
    title: "Visite d'un appartement : 15 questions à poser, et ce que chaque réponse vous apprend",
    metaDescription:
      "Les 15 questions à poser en visite, avec pour chacune ce que la réponse révèle et ce qu'il faut en faire. Plus le test du prix demandé sur la médiane signée du quartier à Villeurbanne, et les documents exigibles dès la première visite.",
    h1: "Visite d'un appartement : 15 questions à poser, et ce que chaque réponse vous apprend",
    excerpt:
      "Une liste de questions ne sert à rien si l'on ne sait pas lire les réponses. Pour chacune des 15 questions utiles en visite, ce que la réponse vous apprend et ce qu'il faut en faire. Trois d'entre elles pèsent sur le budget bien plus que le prix affiché : les travaux votés en assemblée générale, dont le paiement revient à celui qui est copropriétaire au jour où la somme devient exigible ; le montant réel des charges ; et l'étiquette du DPE. À Villeurbanne, le prix demandé se teste sur place : la médiane des appartements signés au premier semestre 2026 est de 3 500 €/m² sur la commune, de 2 491 à 3 966 €/m² selon le quartier. Et l'état des risques doit vous être remis dès la première visite, si visite il y a.",
    date: "2026-01-22",
    updated: "2026-11-19",
    internalHref: "/acheter",
    internalLabel: "Acheter avec notre accompagnement",
    blocks: [
      { type: "p", text: "**Une liste de questions ne sert à rien si l'on ne sait pas lire les réponses : ce qui compte en visite, ce n'est pas de poser les quinze questions, c'est de savoir ce que chaque réponse vous apprend et ce qu'il faut en faire.** Trois d'entre elles pèsent sur votre budget bien plus que le prix affiché — les travaux votés en assemblée générale, le montant réel des charges et l'étiquette du DPE. Les douze autres servent surtout à décider si vous revenez une deuxième fois." },
      { type: "p", text: "Cette page donne les quinze questions avec, pour chacune, la lecture de la réponse. Elle ajoute deux choses qu'une liste générique ne peut pas donner : **comment tester sur place le prix demandé** à partir des prix réellement signés dans le quartier, et **quels documents vous pouvez réclamer dès la visite** plutôt qu'attendre la signature." },

      { type: "h2", text: "Quelles sont les 15 questions à poser pendant une visite ?" },
      { type: "p", text: "**Les voici, regroupées en trois familles : le bien, l'argent, l'environnement.** Pour chacune, ce que la réponse vous apprend puis ce qu'il faut en faire — c'est cette seconde partie qui compte, parce qu'une même réponse peut être rassurante ou disqualifiante selon ce qu'elle implique. Notez les réponses pendant la visite, pas après : à la troisième visite de la journée, les logements se mélangent." },

      { type: "h3", text: "Sur le bien" },
      { type: "ul", items: [
        "**Pourquoi vendez-vous ?** Un départ contraint — mutation, séparation, succession — indique un vendeur sensible au calendrier plus qu'au prix ; un vendeur qui achète plus grand dans le même secteur est rarement pressé. **À en faire :** si le motif est un calendrier, négociez le délai plutôt que le prix, car une signature rapide a une valeur.",
        "**Depuis combien de temps est-il en vente ?** Un bien ancien dans l'annonce a déjà été vu par le marché et non retenu : c'est un signal sur le prix, rarement sur le bien. **À en faire :** demandez si le prix a déjà baissé, et de combien. Un prix révisé une fois le sera souvent deux.",
        "**Des travaux ont-ils été faits, et lesquels ?** Des travaux récents sur les parties privatives valorisent ; des travaux sur l'immeuble indiquent une copropriété qui entretient — et qui appelle des fonds. **À en faire :** demandez les factures, car sans facture un travail annoncé ne se vérifie pas.",
        "**Y a-t-il des traces d'humidité ?** Une trace fraîche et une trace ancienne traitée ne se valent pas : l'origine compte plus que la tache. **À en faire :** regardez les angles de murs extérieurs, le bas des murs et les plafonds de salle de bains, et photographiez.",
        "**Quel est le mode de chauffage, et son coût réel ?** Collectif ou individuel, gaz ou électrique : cela change qui décide des travaux et ce qui passe en charges. **À en faire :** demandez les factures d'énergie de deux hivers, pas une estimation.",
        "**Quelle est l'orientation, et la luminosité en hiver ?** Une visite d'été ne dit rien de janvier ; l'orientation, elle, se vérifie sur place. **À en faire :** notez l'orientation plutôt que l'impression lumineuse du jour de la visite.",
      ] },

      { type: "h3", text: "Sur l'argent" },
      { type: "ul", items: [
        "**Quelle est l'étiquette du DPE, et de quand date-t-il ?** L'étiquette figure déjà dans l'annonce : la vraie question est la date du diagnostic et le détail du rapport, pas la lettre. **À en faire :** un F ou un G engage un calendrier de travaux et des restrictions de location — demandez le rapport complet.",
        "**Quel est le montant des charges de copropriété ?** C'est une dépense mensuelle qui s'ajoute à la mensualité de prêt, et qui ne se négocie pas. **À en faire :** demandez le montant annuel par lot et ce qu'il couvre, car un chauffage collectif inclus change complètement la comparaison.",
        "**Des travaux sont-ils votés en assemblée générale ?** C'est la question qui peut coûter le plus cher, et celle dont la réponse est la plus souvent incomplète. **À en faire :** demandez les procès-verbaux des trois dernières années **et l'échéancier des appels de fonds** — ce n'est pas la date de la vente qui désigne le payeur, voir plus bas.",
        "**Y a-t-il un fonds de travaux, et à quelle hauteur ?** La part accumulée reste attachée au lot : elle vous suit, et le vendeur ne la récupère pas. **À en faire :** faites-la chiffrer. Un fonds déjà constitué réduit l'appel de fonds futur ; un fonds vide sur un immeuble ancien l'annonce.",
        "**Quel est le montant de la taxe foncière ?** Un ordre de grandeur annuel, à ajouter au coût de détention. **À en faire :** demandez le dernier avis d'imposition. La taxe de l'année de la vente se répartit par accord entre les parties, pas par la loi.",
        "**Y a-t-il eu des offres, et à quel niveau ?** Le vendeur n'est pas tenu de répondre, mais son embarras renseigne autant que le chiffre. **À en faire :** une offre refusée vous donne un plancher de négociation ; aucune offre après plusieurs mois vous en donne un plafond.",
      ] },

      { type: "h3", text: "Sur l'environnement" },
      { type: "ul", items: [
        "**Le quartier est-il calme, et à quelles heures ?** C'est la réponse du vendeur la moins fiable de toute la liste. **À en faire :** revenez un vendredi soir et un dimanche matin — c'est la seule vérification qui vaille.",
        "**Quels commerces, écoles et transports à proximité ?** Mesurable, et déterminant à la revente autant qu'à l'usage. **À en faire :** chronométrez le trajet réel jusqu'à l'arrêt, pas la distance à vol d'oiseau.",
        "**Des projets de construction sont-ils prévus autour ?** Une vue dégagée n'est pas un droit acquis : un projet voisin peut supprimer la lumière qui vous a décidé. **À en faire :** consultez le plan local d'urbanisme en mairie, car le vendeur n'a pas toujours l'information et elle est publique.",
      ] },
      { type: "p", text: "Si vous préparez votre parcours d'achat au-delà de la visite, l'enchaînement complet des étapes — budget, offre, compromis, acte — est détaillé dans [la check-list de l'acquéreur](/blog/achat-immobilier-lyon-checklist), et la façon de formuler une offre dans [faire une offre d'achat](/blog/faire-offre-achat)." },

      { type: "h2", text: "Comment savoir si le prix demandé est au niveau du marché à Villeurbanne ?" },
      { type: "p", text: "**En divisant le prix demandé par la surface, puis en comparant le résultat à la médiane des appartements réellement signés dans ce quartier — pas à un prix affiché en ligne.** Au premier semestre 2026, cette médiane est de **3 500 €/m²** sur la commune de Villeurbanne, sur 940 ventes exploitables, et elle va de **2 491 à 3 966 €/m²** selon le quartier. C'est un calcul que vous pouvez faire de tête pendant la visite." },
      { type: "p", text: "L'écart avec les prix publiés en ligne justifie à lui seul de faire le calcul : les sites qui affichent un prix au m² pour Villeurbanne dépassent la médiane signée de **25,1 %** sur la commune entière. Sur un appartement de 60 m², cet écart représente **52 800 €**. Le détail de cette comparaison, source par source, est dans [estimation en ligne ou en agence](/blog/estimation-en-ligne-ou-agence)." },
      {
        type: "table",
        caption: "Médiane des appartements signés par quartier au premier semestre 2026, et repère de prix pour 60 m²",
        headers: ["Quartier (contour officiel)", "Médiane signée S1 2026", "Repère pour 60 m²", "Ventes du semestre"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 966 €/m²", "237 960 €", "102"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 805 €/m²", "228 300 €", "320"],
          ["Charpennes – Tonkin", "3 440 €/m²", "206 400 €", "104"],
          ["Perralière – Grandclément", "3 312 €/m²", "198 720 €", "149"],
          ["Cusset – Bonnevay", "3 136 €/m²", "188 160 €", "89"],
          ["Buers – Croix-Luizet", "3 041 €/m²", "182 460 €", "144"],
          ["Cyprian – Les Brosses", "2 491 €/m²", "149 460 €", "19"],
          ["Villeurbanne, commune entière", "3 500 €/m²", "210 000 €", "940"],
        ],
        source: "Calcul Markus Immobilier, extraction du 4 novembre 2026, à partir du fichier « Valeurs foncières 2026 - Premier semestre » (DGFiP, data.gouv.fr, mis en ligne le 12 octobre 2026), commune 69266, ventes d'appartements à une seule ligne bâtie, surface ≥ 10 m², 800 à 12 000 €/m², médiane, rattachement au quartier par la parcelle cadastrale et les contours officiels de quartiers de la Métropole de Lyon. Le « repère pour 60 m² » est la médiane du quartier multipliée par 60 : c'est un ordre de grandeur de comparaison, pas une estimation de bien. Quartier Saint-Jean non publié, échantillon trop mince.",
      },
      { type: "p", text: "Deux précautions d'usage, parce qu'une médiane n'est pas un prix. **Une médiane de quartier ne tient compte ni de l'étage, ni de l'ascenseur, ni du balcon, ni de l'état du bien** : un rez-de-chaussée sur rue et un dernier étage avec terrasse se partagent la même ligne du tableau. Et **la base DVF n'enregistre ni l'état ni le DPE** du logement vendu, ce qui explique une partie de la dispersion autour de la médiane. Le repère sert donc à repérer un prix hors marché, pas à fixer le vôtre : si le prix demandé sort de 15 % au-dessus de la médiane du quartier, la question à poser devient « qu'est-ce qui justifie l'écart ? »." },
      { type: "p", text: "Les écarts entre quartiers villeurbannais sont du même ordre que l'écart affiché/signé, ce qui veut dire qu'un même budget change de quartier plus facilement qu'il ne change de surface. L'arbitrage budget-surface-quartier est traité dans [où acheter à Villeurbanne](/blog/ou-acheter-villeurbanne-quartiers), et les biens que nous proposons actuellement, avec leur prix et leur quartier, sont sur [nos annonces](/annonces)." },

      { type: "h2", text: "Quels documents puis-je demander dès la première visite ?" },
      { type: "p", text: "**Tous ceux que le vendeur devra de toute façon vous remettre au plus tard à la signature de la promesse de vente — et un qui vous est dû dès la visite elle-même : l'état des risques.** Pour un lot de copropriété, la loi fixe sept blocs de documents à remettre au plus tard à la promesse. Rien ne vous empêche de les réclamer plus tôt, et c'est tout l'intérêt : ils répondent, par écrit, à la moitié des quinze questions ci-dessus." },
      { type: "p", text: "L'état des risques est le seul dont le calendrier est attaché à la visite : l'article L125-5 du code de l'environnement, dans sa version en vigueur depuis le 1er janvier 2025, prévoit qu'il « est remis au potentiel acquéreur par le vendeur lors de la première visite de l'immeuble, si une telle visite a lieu ». Il doit avoir été établi depuis moins de six mois. Il se remplit gratuitement en ligne depuis le service public Géorisques : un vendeur qui ne l'a pas peut l'éditer le jour même." },
      { type: "p", text: "Les sept blocs dus à la promesse couvrent l'organisation de l'immeuble (fiche synthétique, règlement de copropriété, état descriptif de division, procès-verbaux des trois dernières années), les informations financières (charges payées par le vendeur sur les deux derniers exercices, sommes dues au syndicat, impayés, part du fonds de travaux rattachée au lot), le carnet d'entretien, la notice d'information, les conclusions du diagnostic technique global s'il existe et le plan pluriannuel de travaux. **Deux de ces blocs ont un effet de droit particulier** : si les documents d'organisation et les informations financières ne sont pas remis à temps, le délai de rétractation ne commence à courir qu'au lendemain de leur communication. Le détail est dans [compromis de vente : les délais](/blog/compromis-de-vente-delais)." },
      { type: "p", text: "En pratique, demandez en priorité trois pièces, qui sont celles qui déplacent un budget : les **procès-verbaux des trois dernières assemblées générales**, le **montant annuel des charges par lot** et le **rapport de DPE complet**. Les durées de validité de chaque diagnostic sont dans [diagnostics obligatoires : durées de validité](/blog/diagnostics-obligatoires-vente)." },

      { type: "h2", text: "Des travaux sont votés en assemblée générale : qui va les payer, le vendeur ou moi ?" },
      { type: "p", text: "**Celui qui est copropriétaire le jour où la somme devient exigible — ce qui n'est ni la date du vote, ni forcément la date de la vente.** C'est la règle de l'article 6-2 du décret du 17 mars 1967, dans sa version en vigueur depuis le 25 décembre 2025 : les provisions du budget prévisionnel sont dues par le vendeur, et les dépenses non comprises dans ce budget — la catégorie dont relèvent les gros travaux — incombent à celui qui est copropriétaire au moment où le paiement est appelé." },
      { type: "p", text: "La conséquence pratique est contre-intuitive, et c'est pour cela qu'il faut poser la question en visite : **des travaux votés il y a deux ans peuvent être à votre charge, et des travaux votés après votre achat peuvent ne pas l'être.** Ce qui décide, c'est le calendrier des appels de fonds. Demandez donc non pas « des travaux sont-ils votés ? » mais « quels travaux sont votés, et quel est l'échéancier des appels de fonds ? »." },
      { type: "p", text: "Deux nuances à connaître avant de négocier. **Un accord entre vendeur et acquéreur est possible** — les notaires prévoient presque systématiquement un prorata dans l'acte — mais il ne vaut qu'entre les parties : le syndic continue d'appeler les charges auprès du propriétaire inscrit. Et **la part du fonds de travaux déjà constituée reste attachée au lot** : le vendeur ne la récupère pas, elle vous suit. La répartition complète, les régularisations de comptes et le plafond de 380 € TTC de l'état daté sont détaillés dans [charges de copropriété : la répartition](/blog/charges-copropriete)." },

      { type: "h2", text: "Que faut-il vraiment regarder sur le DPE pendant la visite ?" },
      { type: "p", text: "**La date du diagnostic et le détail du rapport, pas la lettre.** L'étiquette figure déjà dans l'annonce : la visite sert à savoir si elle est encore valable et sur quoi elle repose. Un DPE réalisé depuis le 1er juillet 2021 est valable 10 ans ; ceux réalisés entre le 1er janvier 2018 et le 30 juin 2021 ne sont plus valables." },
      { type: "p", text: "Deux échéances changent la lecture d'une étiquette en 2026. D'une part, les seuils ont été adaptés au 1er juillet 2024 pour les logements de 40 m² ou moins — un studio mal classé a pu changer d'étiquette sans travaux. D'autre part, deux arrêtés applicables au 1er janvier 2027 modifient le calcul : une étiquette F ou G aujourd'hui ne sera pas nécessairement la même l'an prochain, et l'attestation de nouvelle étiquette se téléchargera gratuitement. Ce qui est en jeu, les dates et les sources sont dans [DPE 2026 : ce qui change](/blog/dpe-2026-ce-qui-change)." },
      { type: "p", text: "La question à poser est donc double : **quelle est la date du DPE, et puis-je avoir le rapport complet ?** Le rapport indique les postes de déperdition et les recommandations de travaux chiffrées ; l'étiquette, elle, ne dit pas ce qu'il faudrait faire ni ce que cela coûterait." },

      { type: "h2", text: "Faut-il se méfier d'un bien en vente depuis longtemps ?" },
      { type: "p", text: "**Un délai long est un signal sur le prix, pas sur le bien — et il se négocie.** Un logement resté plusieurs mois dans les annonces a été vu par les acheteurs du secteur et n'a pas été retenu : dans un marché où les prix signés reculent, la cause la plus fréquente est un prix d'annonce calé sur une référence plus ancienne, pas un défaut caché." },
      { type: "p", text: "**Markus Immobilier ne publie pas de délai de vente moyen à Villeurbanne**, parce que nous n'avons pas de donnée publiable sur ce point : la base DVF enregistre la date de la signature, jamais la date de mise en vente, et aucune source publique ne donne ce délai à la maille communale. Nous préférons l'écrire que publier un chiffre que nous ne pourrions pas sourcer." },
      { type: "p", text: "Ce que vous pouvez mesurer, en revanche, c'est le mouvement du prix. Demandez si le prix a déjà été révisé et de combien : une baisse déjà consentie indique un vendeur qui a accepté le principe de la négociation, et le marché villeurbannais lui donne un argument — la médiane communale signée est passée de 3 551 €/m² au premier semestre 2025 à 3 500 €/m² au premier semestre 2026, soit **−1,4 %**, pendant que les prix affichés en ligne ne bougeaient pas." },

      { type: "p", text: "Mener une visite utile tient en sept gestes, de la préparation du calcul à la formulation de l'offre :" },
      {
        type: "steps",
        name: "Mener une visite utile",
        items: [
          { name: "Préparer le calcul du prix au m²", text: "Avant d'entrer, divisez le prix demandé par la surface annoncée et comparez-le à la médiane signée du quartier. Vous saurez en trente secondes si vous visitez un bien dans le marché ou au-dessus." },
          { name: "Réclamer l'état des risques", text: "Il vous est dû lors de la première visite, s'il y a visite, et doit avoir moins de six mois. Il s'édite gratuitement en ligne depuis Géorisques : son absence n'est pas un obstacle, c'est une information sur la préparation du dossier." },
          { name: "Poser les trois questions qui coûtent cher", text: "Travaux votés et échéancier des appels de fonds, montant annuel des charges par lot, date et rapport du DPE. Les douze autres questions peuvent attendre une deuxième visite ; celles-ci décident du budget." },
          { name: "Noter les réponses sur place", text: "Écrivez les montants et les dates pendant la visite, pas le soir. Photographiez les angles de murs, le tableau électrique et les traces d'humidité éventuelles." },
          { name: "Demander les pièces écrites", text: "Procès-verbaux des trois dernières assemblées générales, factures des travaux annoncés, factures d'énergie de deux hivers, dernier avis de taxe foncière. Une réponse orale qui ne se confirme pas par écrit n'est pas une réponse." },
          { name: "Revenir à une autre heure", text: "Le bruit, la lumière et le stationnement ne se vérifient qu'en revenant un vendredi soir ou un dimanche matin. C'est la seule des quinze questions dont la réponse du vendeur ne vaut rien." },
          { name: "Formuler l'offre à partir des écarts mesurés", text: "Prix au m² du bien comparé à la médiane du quartier, travaux à venir chiffrés, charges annuelles : ces trois écarts sont les seuls arguments de négociation qu'un vendeur ne peut pas écarter d'un revers de main." },
        ],
      },

      { type: "h2", text: "Sources et date de vérification" },
      { type: "ul", items: [
        "**Code de l'environnement, article L125-5**, version en vigueur depuis le 1er janvier 2025 (modifié par la loi n° 2023-580 du 10 juillet 2023, art. 23) — I bis, deuxième alinéa : « l'état des risques est remis au potentiel acquéreur par le vendeur lors de la première visite de l'immeuble, si une telle visite a lieu ». Lu le 19 novembre 2026. ⚠️ Le V, qui ouvre la résolution du contrat ou la diminution du prix, ne vise pas expressément ce deuxième alinéa : nous présentons donc la remise en visite comme une obligation, sans lui attacher cette sanction.",
        "**Décret n° 2022-1289 du 1er octobre 2022** relatif à l'information des acquéreurs et des locataires sur les risques — état des risques établi depuis moins de six mois.",
        "**Code de la construction et de l'habitation, article L721-2**, version en vigueur depuis le 1er janvier 2024 (modifié par la loi n° 2021-1104 du 22 août 2021, art. 171) — les sept blocs de documents et informations remis à l'acquéreur d'un lot de copropriété au plus tard à la date de signature de la promesse de vente, dont la part du fonds de travaux rattachée au lot (2° d) et le plan pluriannuel de travaux (6° et 7°). Lu le 19 novembre 2026.",
        "**Décret n° 67-223 du 17 mars 1967, article 6-2**, version en vigueur depuis le 25 décembre 2025 (modifié par le décret n° 2025-1292 du 22 décembre 2025, art. 3) — 1° : la provision exigible du budget prévisionnel est due par le vendeur ; 2° : le paiement des provisions pour dépenses non comprises dans le budget prévisionnel incombe à celui qui est copropriétaire au moment de l'exigibilité ; 3° : les trop-perçus et moins-perçus sont portés au compte de celui qui est copropriétaire lors de l'approbation des comptes. Lu le 19 novembre 2026. L'article ne nomme pas les « travaux » : ceux-ci relèvent de la catégorie des dépenses hors budget prévisionnel du 2°.",
        "**Décret n° 67-223, article 6-3** — un accord contraire entre les parties à la vente ne produit d'effet qu'entre elles.",
        "Médianes de prix signés : calcul Markus Immobilier, extraction du 4 novembre 2026 sur le fichier « Valeurs foncières 2026 - Premier semestre » (DGFiP, data.gouv.fr, publié le 12 octobre 2026), commune 69266 — les mêmes valeurs que celles publiées sur nos autres pages.",
        "Durées de validité du DPE et échéances des arrêtés du 11 juin et du 19 août 2026 : voir nos pages [DPE 2026](/blog/dpe-2026-ce-qui-change) et [diagnostics obligatoires](/blog/diagnostics-obligatoires-vente), qui portent les sources primaires.",
      ] },
    ],
    faq: [
      {
        q: "Le vendeur est-il obligé de me dire pourquoi il vend ?",
        a: "Non. Aucun texte n'oblige un vendeur à motiver sa vente, et son silence n'est pas un signal négatif en soi. En revanche, il est tenu de vous informer des vices cachés qu'il connaît et de vous remettre les documents prévus par la loi : c'est sur ces pièces écrites, pas sur ses explications, qu'il faut fonder votre décision.",
      },
      {
        q: "Des travaux ont été votés avant mon achat : est-ce le vendeur qui les paie ?",
        a: "Pas nécessairement. Selon l'article 6-2 du décret du 17 mars 1967, les dépenses non comprises dans le budget prévisionnel — la catégorie des gros travaux — sont dues par celui qui est copropriétaire au jour où la somme devient exigible, et non par celui qui était propriétaire au moment du vote. Des travaux votés deux ans avant la vente peuvent donc être à votre charge si l'appel de fonds tombe après votre acquisition. Vendeur et acquéreur peuvent convenir d'un prorata dans l'acte, mais cet accord ne vaut qu'entre eux : le syndic continue d'appeler les charges auprès du propriétaire inscrit.",
      },
      {
        q: "Quels documents le vendeur doit-il me remettre dès la première visite ?",
        a: "Un seul a son calendrier attaché à la visite : l'état des risques. L'article L125-5 du code de l'environnement, dans sa version en vigueur depuis le 1er janvier 2025, prévoit qu'il est remis au potentiel acquéreur par le vendeur lors de la première visite de l'immeuble, si une telle visite a lieu, et il doit avoir été établi depuis moins de six mois. Les autres documents — règlement de copropriété, procès-verbaux des trois dernières années, informations financières, carnet d'entretien, notice d'information, diagnostic technique global, plan pluriannuel de travaux — sont dus au plus tard à la signature de la promesse de vente, mais rien n'interdit de les demander dès la visite.",
      },
      {
        q: "Comment vérifier pendant la visite si le prix demandé est cohérent ?",
        a: "Divisez le prix demandé par la surface et comparez le résultat à la médiane des appartements signés dans le quartier. Au premier semestre 2026 à Villeurbanne, cette médiane est de 3 500 €/m² sur la commune, et va de 2 491 €/m² à Cyprian – Les Brosses à 3 966 €/m² à Ferrandière – Maisons-Neuves. Attention à la source de comparaison : les prix au m² affichés en ligne pour Villeurbanne dépassent la médiane réellement signée de 25,1 % sur la commune entière. Une médiane ne tient compte ni de l'étage, ni de l'état, ni du DPE : elle sert à repérer un prix hors marché, pas à estimer un bien précis.",
      },
      {
        q: "Un bien en vente depuis six mois cache-t-il un problème ?",
        a: "Le plus souvent, non : c'est un signal sur le prix d'annonce, pas sur le logement. Un bien resté longtemps en vente a été vu par les acheteurs du secteur et écarté, et dans un marché où les prix signés reculent la cause la plus fréquente est un prix calé sur une référence plus ancienne. Markus Immobilier ne publie pas de délai de vente moyen à Villeurbanne, faute de donnée publiable : la base DVF enregistre la date de signature, jamais la date de mise en vente. La question utile est de demander si le prix a déjà été révisé, et de combien.",
      },
      {
        q: "Faut-il visiter deux fois avant de faire une offre ?",
        a: "Pour tout ce qui dépend de l'heure ou du jour, oui. Le bruit, la luminosité réelle, le stationnement et la vie du quartier ne se vérifient qu'en revenant à un autre moment, typiquement un vendredi soir et un dimanche matin : ce sont les seules questions de la liste dont la réponse du vendeur n'a aucune valeur probante. Pour ce qui est écrit — charges, travaux votés, DPE, diagnostics — une seule visite suffit, à condition de repartir avec les documents.",
      },
    ],
  },
  {
    slug: "loi-carrez-surface",
    title: "Loi Carrez : la surface et le seuil de 5 %",
    metaDescription:
      "Ce que la surface Carrez compte et exclut, et le seuil de 5 % au-delà duquel l'acheteur obtient une réduction de prix. Chiffré sur les ventes de Villeurbanne.",
    h1: "Loi Carrez : la surface qui engage le prix de vente",
    excerpt:
      "La surface privative d'un lot de copropriété : ce qui se compte, ce qui est exclu, et le seuil de 5 % au-delà duquel l'acheteur peut faire baisser le prix — chiffré sur les ventes de Villeurbanne.",
    date: "2026-01-15",
    updated: "2026-10-13",
    internalHref: "/estimation",
    internalLabel: "Estimer la valeur de mon bien",
    blocks: [
      { type: "p", text: "**Vendre un lot de copropriété oblige à écrire sa surface privative — dite « surface Carrez » — dans la promesse de vente et dans l'acte. Si la surface réelle se révèle inférieure de plus de 5 % à celle annoncée, l'acquéreur peut obtenir une réduction du prix, à condition d'agir dans l'année qui suit l'acte authentique.** C'est l'article 46 de la loi du 10 juillet 1965 qui l'impose, et le décret du 17 mars 1967 qui dit comment mesurer." },
      { type: "p", text: "Ce seuil de 5 % est la seule chose que la plupart des vendeurs retiennent, et c'est précisément là que se joue l'argent : en dessous, l'acquéreur n'obtient rien ; au-delà, il récupère la valeur de **tous** les mètres carrés manquants, pas seulement ceux qui dépassent le seuil. Sur un appartement villeurbannais médian, le passage de 5,0 % à 5,1 % d'erreur fait basculer l'enjeu de 0 € à plus de 11 000 €. Cette page explique le mesurage, puis chiffre ce seuil sur les ventes réelles de la commune." },

      { type: "h2", text: "Qu'est-ce que la surface Carrez, exactement ?" },
      { type: "p", text: "**C'est la surface des planchers des locaux clos et couverts du lot, mesurée après déduction des murs, cloisons, marches et cages d'escalier, gaines, et embrasures de portes et de fenêtres.** Les planchers des parties dont la hauteur est inférieure à 1,80 m ne sont pas comptés. Cette définition est celle de l'article 4-1 du décret du 17 mars 1967 ; elle ne se négocie pas et ne dépend pas de l'agence." },
      { type: "p", text: "Deux conséquences pratiques en découlent. D'abord, un mètre carré « au sol » n'est pas un mètre carré Carrez : l'épaisseur des murs et des cloisons sort du compte, ce qui explique qu'une surface Carrez soit presque toujours inférieure à la surface qu'un plan de vente affiche. Ensuite, le seuil de 1,80 m se lit par exclusion — ce qui est **sous** 1,80 m ne compte pas, donc une hauteur d'exactement 1,80 m, elle, compte. Sous un comble aménagé, cette nuance déplace souvent plusieurs mètres carrés." },

      { type: "h2", text: "Quelles surfaces ne sont pas comptées ?" },
      { type: "p", text: "**Trois familles de surfaces sortent du mesurage, et pour trois raisons différentes — c'est ce qui rend la liste difficile à retenir.** Un balcon n'est pas exclu pour la même raison qu'une cave, et une partie commune dont vous avez l'usage exclusif n'est pas exclue pour la même raison qu'un débarras de 6 m²." },
      { type: "ul", items: [
        "**Ce qui n'est ni clos ni couvert** : balcons, loggias ouvertes, terrasses, jardins. Ces surfaces existent, elles ont de la valeur à la vente, mais elles ne relèvent pas du mesurage Carrez. Elles se mentionnent à part dans l'annonce et dans l'acte.",
        "**Les lots exclus par la loi** : caves, garages et emplacements de stationnement, ainsi que **tout lot ou fraction de lot d'une superficie inférieure à 8 m²**. Un débarras de 6 m² vendu comme lot distinct n'entre donc dans aucune surface Carrez.",
        "**Les parties communes, même à jouissance privative ou exclusive.** Un jardin ou une courette qui reste juridiquement une partie commune ne se mesure pas, quand bien même vous en avez l'usage réservé — la Cour de cassation l'a jugé explicitement.",
      ] },
      { type: "p", text: "Le seuil de 8 m² se vérifie dans les données de vente : sur les **1 738 surfaces Carrez** enregistrées pour les appartements vendus à Villeurbanne en 2025, **aucune n'est inférieure à 8 m²**. Ce n'est pas un hasard statistique, c'est la règle qui se voit : en dessous de ce seuil, il n'y a rien à déclarer." },

      { type: "h2", text: "Ma maison est-elle concernée par la loi Carrez ?" },
      { type: "p", text: "**Non, si c'est une maison individuelle qui ne fait pas partie d'une copropriété : l'obligation ne vise que les lots de copropriété.** Une maison en copropriété horizontale — un lotissement organisé en copropriété — y est en revanche soumise, comme n'importe quel lot. La distinction tient au statut juridique du bien, pas à sa forme." },
      { type: "p", text: "À Villeurbanne, la question se pose rarement : la quasi-totalité des ventes de logements de la commune porte sur des appartements en copropriété. C'est aussi pourquoi la mention de surface privative figure systématiquement dans les dossiers de vente locaux, aux côtés des [diagnostics obligatoires](/blog/diagnostics-obligatoires-vente) — dont elle ne fait d'ailleurs pas partie : ce n'est pas un diagnostic, c'est une mention obligatoire de l'acte." },

      { type: "h2", text: "Surface Carrez ou surface habitable : quelle différence ?" },
      { type: "p", text: "**Ce sont deux surfaces différentes, calculées selon deux textes différents, et elles ne donnent pas le même nombre pour le même appartement.** La surface Carrez sert à la vente d'un lot de copropriété ; la surface habitable, dite « loi Boutin », sert au bail d'habitation. La seconde exclut en plus les combles non aménagés, les caves, sous-sols, remises, garages, terrasses, loggias, vérandas et dépendances." },
      { type: "p", text: "Un vendeur qui compare sa surface Carrez à celle qui figure sur son DPE, sur sa taxe foncière ou sur son ancien bail trouvera donc presque toujours un écart — et cet écart n'est pas une erreur. Les ventes villeurbannaises de 2025 permettent de le quantifier : sur les **1 716 ventes d'appartements** où une seule surface Carrez est enregistrée, elle **ne coïncide avec la surface bâtie cadastrale à moins de 0,5 m² près que dans 38,2 % des cas**. Autrement dit, dans près de deux ventes sur trois, les deux chiffres diffèrent." },
      {
        type: "table",
        caption: "Écart entre surface bâtie cadastrale et surface Carrez — appartements vendus à Villeurbanne en 2025",
        source:
          "Calcul Markus Immobilier sur la base DVF (demandes de valeurs foncières), Etalab / data.gouv.fr, fichier de la commune 69266, extraction du 13 octobre 2026. Périmètre : 1 876 ventes d'appartements exploitables, dont 1 727 portent une surface Carrez renseignée et 1 716 une seule. ⚠️ Ces écarts ne sont PAS des erreurs de mesurage : la surface bâtie cadastrale et la surface privative Carrez ne répondent pas à la même définition.",
        headers: ["Observation", "Part des ventes"],
        rows: [
          ["Les deux surfaces coïncident à moins de 0,5 m² près", "38,2 %"],
          ["Surface Carrez inférieure à la surface bâtie de plus de 5 %", "7,0 %"],
          ["Surface Carrez supérieure à la surface bâtie de plus de 5 %", "5,8 %"],
          ["Écart médian (surface bâtie − surface Carrez)", "− 0,31 %"],
        ],
      },
      { type: "p", text: "La surface Carrez médiane de ces ventes ressort à **61,5 m²** (premier quartile 43,0 m², troisième quartile 74,3 m²), très proche de la surface bâtie médiane de 62 m² que nous publions dans [les prix au m² par quartier](/blog/prix-immobilier-villeurbanne-2026). À l'échelle de la commune les deux définitions donnent donc presque le même ordre de grandeur ; c'est appartement par appartement qu'elles s'écartent." },

      { type: "h2", text: "Que se passe-t-il si la surface annoncée est fausse ?" },
      { type: "p", text: "**Tout dépend du sens de l'erreur et de son ampleur. Si la surface réelle est inférieure de plus de 5 % à celle annoncée, l'acquéreur peut demander une diminution du prix proportionnelle à la surface manquante, dans un délai d'un an à compter de la signature de l'acte authentique.** Si la surface réelle est supérieure, le vendeur n'a droit à aucun supplément : l'erreur favorable à l'acquéreur reste acquise à l'acquéreur." },
      { type: "p", text: "Le point que presque aucune page n'explique est l'effet de seuil. Le seuil de 5 % n'est pas une franchise qu'on déduirait de l'indemnisation : c'est une condition d'ouverture. En dessous, l'acquéreur n'obtient rien du tout. Au-dessus, la réduction porte sur la **totalité** des mètres carrés manquants, dès le premier. Le passage du seuil ne coûte donc pas un peu d'argent, il en coûte beaucoup d'un coup." },
      {
        type: "table",
        caption: "L'effet de seuil sur un appartement villeurbannais médian de 62 m²",
        source:
          "Calcul Markus Immobilier : surface médiane de 62 m² et prix médian de 3 567 €/m² pour les appartements vendus à Villeurbanne en 2025 (base DVF, Etalab / data.gouv.fr). Règle de droit : article 46 de la loi n° 65-557 du 10 juillet 1965. Les montants sont obtenus en multipliant les mètres carrés manquants de la colonne précédente, arrondis au centième, par la médiane de 3 567 €/m² : le calcul se refait à l'identique sur les chiffres publiés.",
        headers: ["Erreur sur la surface annoncée", "Mètres carrés manquants", "Réduction de prix obtenable"],
        rows: [
          ["4,0 %", "2,48 m²", "0 € — sous le seuil, aucun recours"],
          ["5,0 %", "3,10 m²", "0 € — sous le seuil, aucun recours"],
          ["5,1 %", "3,16 m²", "11 272 €"],
          ["6,0 %", "3,72 m²", "13 269 €"],
          ["10,0 %", "6,20 m²", "22 115 €"],
        ],
      },
      { type: "p", text: "Un cas est plus sévère encore : si **aucune** surface privative n'est mentionnée dans l'acte, ce n'est plus une réduction de prix qui est en jeu mais la **nullité de l'acte**, que l'acquéreur peut demander dans le mois qui suit sa signature. C'est la raison pour laquelle le notaire remet, le jour de l'acte authentique, une copie de l'acte ou un certificat mentionnant la superficie de la partie privative, en informant l'acquéreur de ses voies de recours." },

      { type: "h2", text: "Combien coûte la tolérance de 5 % à Villeurbanne ?" },
      { type: "p", text: "**Sur l'appartement villeurbannais médian de 62 m², la tolérance de 5 % représente 3,1 m² — soit 11 058 € au prix médian communal de 3 567 €/m², que l'acquéreur ne pourra jamais réclamer.** C'est la mesure concrète de ce que le seuil laisse de côté, et elle varie fortement d'un quartier à l'autre : de 8 488 € à Cyprian – Les Brosses à 12 161 € à Ferrandière – Maisons-Neuves." },
      {
        type: "table",
        caption: "Ce que valent les 3,1 m² de tolérance, par quartier (base : 62 m², surface médiane communale)",
        source:
          "Calcul Markus Immobilier sur les médianes €/m² par quartier publiées dans notre analyse des prix 2026 (base DVF, Etalab / data.gouv.fr, ventes d'appartements enregistrées en 2025 sur la commune 69266, découpées selon les contours de quartiers de la Métropole de Lyon).",
        headers: ["Quartier", "Médiane €/m²", "Valeur des 3,1 m² tolérés"],
        rows: [
          ["Ferrandière – Maisons-Neuves", "3 923 €", "12 161 €"],
          ["Gratte-Ciel – Dedieu – Charmettes", "3 846 €", "11 923 €"],
          ["Charpennes – Tonkin", "3 524 €", "10 924 €"],
          ["Perralière – Grandclément", "3 375 €", "10 463 €"],
          ["Buers – Croix-Luizet", "3 271 €", "10 140 €"],
          ["Cusset – Bonnevay", "3 171 €", "9 830 €"],
          ["Cyprian – Les Brosses", "2 738 €", "8 488 €"],
          ["Commune entière (médiane)", "3 567 €", "11 058 €"],
        ],
      },
      { type: "p", text: "Ce tableau se lit dans les deux sens. Pour un acquéreur, c'est le montant qu'un écart de surface peut lui coûter sans aucun recours. Pour un vendeur, c'est l'ordre de grandeur de ce qu'un mesurage approximatif met en jeu — et la raison pour laquelle il vaut mieux le faire faire que l'estimer soi-même." },
      { type: "p", text: "📌 **Le même écart de 3,1 m² ne vaut pas la même somme d'un bout à l'autre de Villeurbanne** : **11 923 € à Gratte-Ciel contre 9 830 € à Cusset – Bonnevay**, soit 2 093 € de différence pour une erreur de mesurage identique. Cusset est le quartier le moins cher de la ville parmi ceux desservis par le métro A, et ses médianes sont détaillées sur notre page [agence immobilière à Cusset](/agence-immobiliere-cusset)." },

      { type: "h2", text: "Qui réalise le mesurage, et qui paie en cas d'erreur ?" },
      { type: "p", text: "**La loi n'impose pas de faire appel à un professionnel : le vendeur peut mesurer lui-même. Mais c'est lui qui répond de l'erreur devant l'acquéreur, et la réduction de prix sort alors de sa poche.** Faire réaliser le mesurage par un professionnel ne supprime pas cette responsabilité à l'égard de l'acquéreur ; elle ouvre en revanche un recours contre le mesureur, dont l'assurance de responsabilité professionnelle prend le relais." },
      { type: "p", text: "C'est l'arbitrage réel du sujet : le mesurage par un diagnostiqueur coûte quelques dizaines d'euros, et il se compare aux montants du tableau ci-dessus. Dans un [accompagnement de vente](/vendre), la coordination du mesurage et des diagnostics fait partie de ce que nous prenons en charge ; et si vous voulez d'abord savoir ce que vaut votre bien, l'[estimation](/estimation) part des ventes réelles de votre quartier." },

      { type: "h2", text: "Où sont écrites ces règles ?" },
      { type: "p", text: "**L'obligation elle-même est à l'article 46 de la loi n° 65-557 du 10 juillet 1965 fixant le statut de la copropriété des immeubles bâtis ; la méthode de mesurage est à l'article 4-1 du décret n° 67-223 du 17 mars 1967.** Les fiches officielles de service-public.gouv.fr renvoient à ces deux textes sous l'intitulé « Information sur la superficie du lot »." },
      { type: "p", text: "Les éléments de cette page ont été vérifiés le 13 octobre 2026 sur les sources suivantes : fiches service-public.gouv.fr F10798 « Quels sont les diagnostics immobiliers à fournir en cas de vente d'un logement ? » (vérifiée le 7 mars 2025) et F37190 « Achat d'un logement en copropriété », pour l'obligation de mention et la remise du certificat par le notaire ; Chambre des notaires de Paris, « Vente d'un bien en copropriété et erreur de superficie » (publiée le 29 juin 2021), pour le détail du mesurage, le seuil du vingtième et les délais d'action ; Agence nationale pour l'information sur le logement (ANIL), pour l'exclusion des parties communes à jouissance privative, jugée par la Cour de cassation (3ᵉ chambre civile, 8 octobre 2008, pourvoi n° 07-16.540)." },
    ],
    faq: [
      {
        q: "La surface Carrez compte-t-elle les balcons et les terrasses ?",
        a: "Non. Le mesurage Carrez ne porte que sur les locaux clos et couverts : balcons, loggias ouvertes, terrasses et jardins en sont exclus. Ces surfaces gardent de la valeur à la vente et se mentionnent séparément dans l'annonce et dans l'acte, mais elles n'entrent pas dans la surface privative du lot.",
      },
      {
        q: "À partir de quel écart de surface l'acheteur peut-il faire baisser le prix ?",
        a: "Il faut que la surface réelle soit inférieure de plus de 5 % (plus d'un vingtième) à celle annoncée dans l'acte. En dessous de ce seuil, l'acquéreur n'obtient rien. Au-delà, la réduction porte sur la totalité des mètres carrés manquants, dès le premier, et non seulement sur la part qui dépasse les 5 %.",
      },
      {
        q: "Combien de temps l'acheteur a-t-il pour agir après une erreur de surface ?",
        a: "Un an à compter de la signature de l'acte authentique de vente pour demander la diminution du prix. Le délai est beaucoup plus court dans un autre cas : si aucune surface privative n'est mentionnée dans l'acte, l'acquéreur peut demander la nullité de la vente, mais seulement dans le mois qui suit la signature.",
      },
      {
        q: "Combien vaut la tolérance de 5 % sur un appartement à Villeurbanne ?",
        a: "Sur l'appartement villeurbannais médian de 62 m², 5 % représentent 3,1 m², soit 11 058 € au prix médian communal de 3 567 €/m² — un montant que l'acquéreur ne peut pas réclamer. Selon le quartier, cette tolérance vaut de 8 488 € à Cyprian – Les Brosses à 12 161 € à Ferrandière – Maisons-Neuves.",
      },
      {
        q: "Pourquoi la surface de mon DPE n'est-elle pas la même que ma surface Carrez ?",
        a: "Parce que ce sont deux définitions distinctes : la surface Carrez sert à la vente d'un lot de copropriété, la surface habitable dite « loi Boutin » sert au bail d'habitation et exclut en plus les combles non aménagés, caves, sous-sols, remises, garages, terrasses, loggias et vérandas. Sur les ventes d'appartements villeurbannaises de 2025, la surface Carrez ne coïncide avec la surface bâtie cadastrale à moins de 0,5 m² près que dans 38,2 % des cas.",
      },
      {
        q: "Un garage ou une cave entre-t-il dans la surface Carrez ?",
        a: "Non. Les caves, garages et emplacements de stationnement sont exclus du mesurage par la loi, de même que tout lot ou fraction de lot d'une superficie inférieure à 8 m². Sur les 1 738 surfaces Carrez enregistrées pour les appartements vendus à Villeurbanne en 2025, aucune n'est inférieure à 8 m².",
      },
      {
        q: "La loi Carrez s'applique-t-elle à une maison individuelle ?",
        a: "Non, sauf si la maison fait partie d'une copropriété — une copropriété horizontale, par exemple un lotissement organisé en copropriété. L'obligation de mentionner la surface privative ne vise que les lots de copropriété, quelle que soit la forme du bien.",
      },
      {
        q: "Qui paie si le mesurage est faux ?",
        a: "Le vendeur répond de l'erreur devant l'acquéreur : c'est lui qui supporte la réduction du prix. La loi ne l'oblige pas à faire appel à un professionnel, mais s'il en a mandaté un, il dispose d'un recours contre le mesureur, dont l'assurance de responsabilité professionnelle prend alors le relais.",
      },
    ],
  },
  {
    slug: "lmnp-location-meublee",
    title: "LMNP 2026 : ce que la location meublée change vraiment, à Villeurbanne",
    metaDescription:
      "Plafond du micro-BIC porté à 83 600 € pour les revenus 2026, abattement de 50 %, prélèvements sociaux à 18,6 % et amortissements retirés du prix d'achat à la revente depuis le 15 février 2025. Et la règle villeurbannaise : aucun changement d'usage à demander.",
    h1: "LMNP : ce que la location meublée change vraiment, à Villeurbanne",
    excerpt:
      "En meublé, les loyers ne sont pas des revenus fonciers mais des BIC. Pour les revenus perçus à compter de 2026, le micro-BIC s'applique jusqu'à 83 600 € de recettes avec 50 % d'abattement (15 000 € et 30 % pour un meublé de tourisme non classé). Deux contreparties que presque personne ne met en regard : les prélèvements sociaux sur les loyers meublés sont passés à 18,6 % quand ceux de la location nue restent à 17,2 %, et depuis le 15 février 2025 les amortissements déduits au régime réel sont retirés du prix d'acquisition au moment de la revente. Sur un 62 m² villeurbannais loué au loyer médian, l'avantage net du meublé sur le nu va de 536 € à 1 188 € par an selon la tranche. À Villeurbanne, aucune demande de changement d'usage n'est à déposer pour un meublé de tourisme, mais la déclaration en mairie est obligatoire.",
    date: "2026-01-08",
    updated: "2026-11-16",
    internalHref: "/gestion-locative",
    internalLabel: "Faire gérer mon bien en location",
    blocks: [
      { type: "p", text: "**En location meublée, vos loyers ne sont pas des revenus fonciers : ce sont des bénéfices industriels et commerciaux (BIC).** Pour les revenus perçus à compter de 2026, le régime micro-BIC s'applique jusqu'à **83 600 €** de recettes avec un abattement de **50 %** — contre 15 000 € et 30 % pour un meublé de tourisme non classé. Deux contreparties sont rarement mises en regard de cet abattement : les prélèvements sociaux sur les loyers meublés sont passés à **18,6 %** alors que ceux de la location nue restent à 17,2 %, et depuis le **15 février 2025** les amortissements déduits au régime réel sont retirés du prix d'acquisition quand vous revendez." },

      { type: "h2", text: "Qu'est-ce que le statut LMNP, et peut-on l'être sans l'avoir choisi ?" },
      { type: "p", text: "**Le LMNP n'est pas une option à cocher : c'est le statut qui s'applique par défaut dès que vous louez un logement meublé sans franchir le seuil du professionnel.** Vous êtes loueur en meublé non professionnel si les recettes annuelles tirées de cette activité par votre foyer fiscal sont inférieures à 23 000 € TTC sur l'année civile, **ou** si elles restent inférieures au montant total des autres revenus d'activité du foyer (salaires, autres BIC). Il suffit qu'une seule de ces deux conditions soit remplie." },
      { type: "p", text: "Vous ne devenez loueur en meublé **professionnel** (LMP) que si les **deux** conditions sont réunies : plus de 23 000 € de recettes annuelles, **et** des recettes supérieures au total des autres revenus d'activité du foyer. Pour un bailleur villeurbannais qui perçoit un salaire, la première condition est bien plus facile à franchir que la seconde — c'est pourquoi la très grande majorité des bailleurs en meublé restent non professionnels." },
      { type: "p", text: "La distinction n'est pas qu'une étiquette, elle change le sort de vos déficits. En LMNP, un déficit ne s'impute que sur vos futurs revenus de location meublée, pendant **10 ans**. En LMP, il s'impute sur votre revenu global sans limitation de montant, avec un report de 6 ans en cas de revenu global insuffisant." },
      { type: "p", text: "Un changement daté concerne les bailleurs non-résidents : à compter de l'imposition des revenus de **2026** (déclarés en 2027), l'administration comparera les recettes françaises aux revenus professionnels **mondiaux** du foyer, et non plus aux seuls revenus perçus en France. Cette mesure rend le statut non professionnel plus facile à conserver pour un non-résident." },

      { type: "h2", text: "Quel est le plafond du micro-BIC en 2026, et l'abattement de 50 % existe-t-il toujours ?" },
      { type: "p", text: "**Oui, l'abattement de 50 % existe toujours, et le plafond a monté : 83 600 € de recettes pour les revenus perçus à compter de 2026, contre 77 700 € pour les revenus de 2025.** Seuls les meublés de tourisme non classés font exception, avec un seuil de 15 000 € et un abattement de 30 %. Les meublés de tourisme classés et les chambres d'hôtes sont, eux, revenus dans le régime commun de la location meublée." },
      {
        type: "table",
        caption: "Micro-BIC en location meublée : seuil de recettes hors taxes et abattement forfaitaire",
        source: "BOFiP, BOI-BAREME-000044 (version du 19 août 2026) et actualité BOFiP du 19 août 2026 ; CGI, art. 50-0. Lus le 16 novembre 2026.",
        headers: ["Type de location", "Seuil — revenus 2026 à 2028", "Abattement", "Seuil — revenus 2025"],
        rows: [
          ["Location meublée de longue durée", "83 600 €", "50 %", "77 700 €"],
          ["Meublé de tourisme classé, chambre d'hôtes", "83 600 €", "50 %", "77 700 €"],
          ["Meublé de tourisme non classé", "15 000 €", "30 %", "15 000 €"],
        ],
      },
      { type: "p", text: "Trois précisions qui comptent plus que le chiffre lui-même. L'abattement ne peut jamais être **inférieur à 305 €**, ce qui ne change rien au-delà de 610 € de recettes. Le plafond s'apprécie sur **l'ensemble** de vos locations meublées : il n'existe pas de plafond par appartement. Et un dépassement isolé ne vous fait pas basculer : le passage au régime réel ne devient obligatoire qu'après **deux années consécutives** au-dessus du seuil." },
      { type: "p", text: "**Ce que ce plafond signifie concrètement à Villeurbanne : il n'est presque jamais la vraie question.** 83 600 € de recettes annuelles, c'est 6 967 € de loyers par mois ; au loyer médian communal de 14,6 €/m² hors charges, il faudrait louer environ **477 m²** en meublé pour en sortir. Pour un bailleur d'un ou deux appartements, le choix ne se joue donc pas sur le plafond mais sur la comparaison entre l'abattement de 50 % et les charges réellement déductibles. En meublé de tourisme non classé, en revanche, le seuil de 15 000 € est atteint dès **1 250 €** de recettes mensuelles : c'est là que le régime réel devient vite obligatoire." },

      { type: "h2", text: "Micro-BIC ou régime réel : lequel choisir ?" },
      { type: "p", text: "**Le micro-BIC est gagnant tant que vos charges réelles restent sous 50 % des loyers ; le régime réel le devient dès qu'elles les dépassent, ce que l'amortissement du bien suffit souvent à provoquer.** Le micro-BIC n'exige aucune comptabilité : vous portez vos recettes brutes sur la déclaration 2042-C-PRO et l'abattement est appliqué automatiquement. Le réel suppose une comptabilité complète et une déclaration 2031 déposée depuis un espace professionnel." },
      { type: "p", text: "Au régime réel, vous déduisez vos dépenses réelles — travaux, intérêts d'emprunt, assurances, frais de gestion — **et** vous pratiquez l'amortissement, c'est-à-dire la déduction annuelle d'une fraction du prix de l'immeuble et du mobilier. C'est ce mécanisme, et lui seul, qui permet d'annuler l'impôt sur les loyers pendant plusieurs années. Le réel est obligatoire au-delà des plafonds, et possible sur option en dessous." },
      { type: "p", text: "Un cas particulier à connaître avant d'acheter à plusieurs : les **indivisions sont exclues du micro-BIC** et relèvent du régime réel, sauf cas particuliers. Acheter un meublé en indivision, c'est donc accepter d'emblée la comptabilité du réel." },

      { type: "h2", text: "L'amortissement en LMNP est-il encore un avantage quand on revend ?" },
      { type: "p", text: "**Plus entièrement, et c'est le changement le plus important de ces dernières années : pour les ventes réalisées à compter du 15 février 2025, les amortissements déduits au régime réel sont retirés du prix d'acquisition retenu pour calculer la plus-value.** La plus-value imposable augmente donc mécaniquement de tout ce que vous avez amorti. L'avantage du régime réel n'est plus un gain définitif : c'est pour partie un **report**, de l'impôt sur les loyers vers l'impôt sur la plus-value." },
      { type: "p", text: "La date exacte mérite d'être posée, parce qu'on lit les deux. La loi de finances pour 2025 a été promulguée le **14 février 2025** et prévoit que la mesure s'applique « aux cessions réalisées à compter du lendemain de la promulgation » : la bonne date est donc le **15 février 2025**, et non le 16." },
      { type: "p", text: "La minoration ne s'applique pas à tout. En sont exclus les logements situés dans certaines **résidences gérées** : résidences réservées aux étudiants, aux personnes de moins de 30 ans en formation ou en stage, aux titulaires d'un contrat de professionnalisation ou d'apprentissage et aux personnes de plus de 65 ans ; établissements sociaux et médico-sociaux ; résidences-services pour personnes âgées ou handicapées agréées ; et unités de soins de longue durée. Un investissement en résidence étudiante — hypothèse courante à proximité du campus de la Doua — n'est donc pas touché, alors qu'un studio meublé ordinaire l'est." },
      { type: "p", text: "Pour le reste, la vente d'un bien loué en meublé par un loueur non professionnel relève du **régime des plus-values des particuliers**, avec ses abattements pour durée de détention : le calcul, les taux et les cas d'exonération sont détaillés dans [notre article sur le calcul de la plus-value immobilière](/blog/plus-value-immobiliere-calcul). En LMP, c'est le régime des plus-values professionnelles qui s'applique, avec une exonération totale possible après plus de 5 ans d'activité si les recettes annuelles ne dépassent pas 90 000 € hors taxes." },

      { type: "h2", text: "Meublé ou vide à Villeurbanne : combien l'écart d'abattement rapporte-t-il, en euros ?" },
      { type: "p", text: "**À loyer égal, le meublé fait économiser entre 536 € et 1 188 € d'impôt par an sur un appartement villeurbannais de 62 m², selon votre tranche d'imposition.** Et cet écart est plus faible qu'on ne le calcule d'ordinaire, parce que les deux régimes ne subissent pas les mêmes prélèvements sociaux : **18,6 % sur des loyers meublés contre 17,2 % sur des revenus fonciers** depuis la hausse de CSG applicable aux revenus 2025." },
      { type: "p", text: "Le calcul part d'un bien réel et de chiffres déjà publiés sur ce site. Au loyer médian communal de 14,6 €/m² hors charges, un appartement de 62 m² — la surface médiane des ventes villeurbannaises — se loue **905 € par mois**, soit **10 860 € par an**. Loué vide, il relève du micro-foncier et son abattement de 30 % laisse une base imposable de **7 602 €**. Loué meublé, il relève du micro-BIC et son abattement de 50 % laisse **5 430 €**." },
      {
        type: "table",
        caption: "Impôt et prélèvements sociaux sur 10 860 € de loyers annuels (62 m² au loyer médian villeurbannais), selon le mode de location",
        source: "Calcul Markus Immobilier. Abattements : CGI art. 32 (micro-foncier, 30 %) et art. 50-0 (micro-BIC, 50 %). Prélèvements sociaux : 17,2 % sur les revenus fonciers, 18,6 % sur les revenus de location meublée (DGFiP, brochure « Impôt sur le revenu 2026 », page 45 ; LFSS 2026, art. 12).",
        headers: ["Tranche marginale", "Loué vide (base 7 602 €)", "Loué meublé (base 5 430 €)", "Avantage du meublé"],
        rows: [
          ["11 %", "2 144 €", "1 607 €", "536 €"],
          ["30 %", "3 588 €", "2 639 €", "949 €"],
          ["41 %", "4 424 €", "3 236 €", "1 188 €"],
        ],
      },
      { type: "p", text: "**Le point que la hausse de CSG change, et que presque aucune page n'intègre encore :** calculé avec le même taux de prélèvements sociaux des deux côtés, l'avantage du meublé serait de 1 025 € à 30 % de tranche au lieu de 949 €. Les 1,4 point de CSG supplémentaires absorbent donc de **6 % à 12 %** de l'écart selon la tranche — davantage, proportionnellement, pour les tranches basses." },
      { type: "p", text: "Trois limites, à lire avant de conclure. **Premièrement, ce calcul est fait à loyer égal** : un meublé se loue en général plus cher qu'un logement vide, mais nous ne publions aucun écart meublé/vide villeurbannais, faute de donnée locale sourcée — le loyer de 14,6 €/m² est un loyer médian communal, pas un loyer de meublé. **Deuxièmement, le meublé est une activité commerciale** : il ouvre la cotisation foncière des entreprises, qu'un bailleur en location nue ne paie pas, et impose une immatriculation ; ces coûts se retranchent des montants ci-dessus. **Troisièmement, les seuils ne sont pas comparables** : le micro-foncier s'arrête à 15 000 € de revenus bruts fonciers pour l'ensemble du foyer, le micro-BIC à 83 600 €. Le calcul ne tient pas compte de la CSG déductible (6,8 %), qui vient réduire le revenu imposable de l'année suivante." },
      { type: "p", text: "Si votre question porte sur le coût de la délégation plutôt que sur le régime fiscal, l'arbitrage chiffré entre gérer soi-même et déléguer est fait sur [notre page gestion locative à Villeurbanne](/gestion-locative), et le détail de ce que couvre un taux de gestion sur [ce que doit contenir un barème de gestion locative](/blog/cout-gestion-locative)." },

      { type: "h2", text: "Faut-il déclarer son meublé à la mairie de Villeurbanne ?" },
      { type: "p", text: "**À Villeurbanne, il n'y a aucune demande de changement d'usage à déposer pour louer un meublé de tourisme — mais la déclaration en mairie, elle, est obligatoire** dès lors que le logement est une résidence secondaire, ou qu'une résidence principale est louée plus de 120 jours par an. La ville n'a pas délibéré pour mettre en place une télédéclaration : une déclaration simple suffit." },
      { type: "p", text: "En pratique : le formulaire CERFA se remplit en ligne sur service-public.fr, puis se transmet à la mairie, qui délivre un **récépissé dans un délai d'un mois**. Point qui distingue Villeurbanne de beaucoup de communes, et que les pages nationales ne peuvent pas deviner : **aucun numéro d'enregistrement n'est attribué**. Le dossier se dépose en ligne ou par courrier à la direction du développement économique, de l'emploi et de l'insertion, CS 65051, 69601 Villeurbanne cedex." },
      { type: "p", text: "Deux confusions à éviter. Cette déclaration ne concerne que le **meublé de tourisme** : un appartement loué meublé à l'année, qui constitue la résidence principale de son locataire, n'y est pas soumis. Et le changement d'usage est une **décision locale** : la règle villeurbannaise ne vaut pas pour la commune voisine, elle se vérifie mairie par mairie. Une page nationale qui vous annonce une autorisation à demander ne décrit pas forcément Villeurbanne." },

      { type: "h2", text: "Quelles règles de bail s'appliquent à un meublé à Villeurbanne ?" },
      { type: "p", text: "**Deux différences avec la location vide pèsent davantage sur un bailleur villeurbannais que le régime fiscal : le dépôt de garantie est plafonné à deux mois de loyer hors charges en meublé, contre un seul en logement vide, et l'encadrement des loyers s'applique aux meublés avec ses propres loyers de référence.** Le loyer de référence dépend en effet de la catégorie du logement, qui distingue le vide du meublé." },
      { type: "p", text: "Villeurbanne est classée en zone tendue et soumise à l'encadrement des loyers, dont le plafond applicable est celui de l'arrêté préfectoral en vigueur **à la date de signature du bail**. Le détail de ces règles, du plafond de dépôt de garantie, des délais de restitution et de la pénalité de retard est sourcé dans [préavis et dépôt de garantie en zone tendue à Villeurbanne](/blog/preavis-depot-garantie-location-villeurbanne)." },

      { type: "p", text: "Démarrer une activité de location meublée, formalité par formalité :" },
      {
        type: "steps",
        name: "Démarrer une activité de location meublée",
        items: [
          { name: "Immatriculer l'activité", text: "Enregistrez-vous sur le guichet unique de l'INPI dans les 15 jours suivant le début de la location, afin d'obtenir un numéro SIRET. Cette formalité est obligatoire, y compris pour un seul appartement." },
          { name: "Choisir son régime d'imposition", text: "Le micro-BIC s'applique par défaut sous les seuils. Le régime réel est possible sur option, et devient obligatoire après deux années consécutives au-dessus du seuil." },
          { name: "Créer un espace professionnel si vous êtes au réel", text: "Au régime réel, résident ou non-résident, un espace professionnel sur impots.gouv.fr est obligatoire pour télédéclarer le formulaire 2031 et ses annexes." },
          { name: "Déclarer les loyers chaque année", text: "Au micro-BIC, portez les recettes brutes sur la déclaration 2042-C-PRO : l'abattement est appliqué automatiquement. Au réel, déposez la 2031 depuis l'espace professionnel." },
          { name: "Déclarer en mairie s'il s'agit d'un meublé de tourisme", text: "À Villeurbanne, remplissez le CERFA sur service-public.fr puis transmettez-le à la mairie : récépissé sous un mois, aucun numéro d'enregistrement, aucun changement d'usage à demander." },
          { name: "Prévoir la cotisation foncière des entreprises", text: "L'activité étant commerciale, la CFE est due ; son montant dépend de la commune où se situe le bien. Elle n'existe pas en location nue." },
          { name: "Informer le service des impôts en cas de changement de régime", text: "Si vous passez du micro au réel, signalez-le à votre service des impôts des entreprises via la messagerie sécurisée de votre espace professionnel, pour que le changement soit pris en compte." },
        ],
      },

      { type: "h2", text: "Sources et date de vérification" },
      { type: "ul", items: [
        "BOFiP, **BOI-BAREME-000044** (version du 19 août 2026), « Seuils des régimes d'imposition » — seuil de 83 600 € pour les années 2026 à 2028 et de 77 700 € pour 2025 au C « Autres entreprises », seuil de 15 000 € pour les meublés de tourisme non classés. Lu le 16 novembre 2026.",
        "BOFiP, **actualité du 19 août 2026** (ACTU-2025-00127) — « pour les revenus perçus à compter de l'année 2026, l'ensemble des activités de location en meublé relève du seuil de chiffre d'affaires de 83 600 € et d'un abattement de 50 % », à l'exception des meublés de tourisme non classés (15 000 € et 30 %) ; plafonds 2026 de l'article 35 bis du CGI fixés à 215 € en Île-de-France et 159 € dans les autres régions. Loi n° 2024-1039 du 19 novembre 2024, art. 7.",
        "BOFiP, **BOI-BIC-DECLA-20** (version du 19 août 2026) — abattement forfaitaire qui ne peut être inférieur à 305 €.",
        "DGFiP, **« Foire aux questions — régime des locations meublées »**, mars 2026 — définition du LMNP et du LMP (23 000 € TTC), imputation des déficits (10 ans en LMNP), TVA, CFE, taxe d'habitation, SCI, indivision, globalisation des recettes, tolérance de dépassement sur deux années, immatriculation INPI sous 15 jours, et conséquences de la réforme de la plus-value.",
        "**Loi n° 2025-127 du 14 février 2025 de finances pour 2025, article 84** (JORF n° 0039 du 15 février 2025) — III ajouté à l'article 150 VB du CGI minorant le prix d'acquisition des amortissements admis en déduction au titre de l'article 39 C, liste des résidences exclues, et application « aux cessions réalisées à compter du lendemain de la promulgation ».",
        "DGFiP, brochure pratique **« Impôt sur le revenu 2026 »**, fiche « Principales nouveautés — revenus 2025 », page 45 — CSG portée de 9,2 % à 10,6 % sur les revenus du patrimoine, les revenus fonciers, plus-values immobilières, assurance-vie et épargne logement restant à 9,2 % (LFSS 2026, art. 12 ; CSS, art. L136-8).",
        "**Ville de Villeurbanne**, « Déclarer un meublé de tourisme », villeurbanne.fr — absence de demande de changement d'usage, obligation de déclaration, récépissé sous un mois, absence de numéro d'enregistrement. Lue le 16 novembre 2026.",
        "Loyer médian communal de 14,6 €/m² hors charges (carte des loyers, data.gouv.fr) et surface médiane de 62 m² (base DVF) — les mêmes chiffres que ceux publiés sur nos autres pages.",
      ] },
    ],
    faq: [
      {
        q: "Dois-je payer de la TVA sur mes loyers de location meublée ?",
        a: "En principe non : la location meublée est exonérée de TVA, sans possibilité d'option. L'exception est la location para-hôtelière : si vous proposez, en plus du logement, au moins trois services de type hôtelier (petit-déjeuner, nettoyage régulier, fourniture de linge, réception), la TVA devient obligatoire au taux de 10 %. Micro-BIC et franchise de TVA sont deux régimes indépendants : on peut relever du micro-BIC pour ses loyers et devoir déclarer la TVA.",
      },
      {
        q: "Un loueur en meublé paie-t-il la cotisation foncière des entreprises (CFE) ?",
        a: "Oui. La location meublée étant fiscalement une activité commerciale, la CFE est due par les loueurs en meublé, et son montant dépend de la commune où se situe le bien. C'est une charge qui n'existe pas en location nue, et elle doit être retranchée de l'avantage fiscal du meublé avant de comparer les deux modes de location.",
      },
      {
        q: "Peut-on faire de la location meublée via une SCI ?",
        a: "C'est possible mais rarement souhaitable : la location meublée est une activité commerciale, et une SCI qui loue en meublé de façon régulière devient automatiquement redevable de l'impôt sur les sociétés. La SCI perd alors la transparence fiscale qui motive le plus souvent sa création.",
      },
      {
        q: "Mes déficits de location meublée sont-ils imputables sur mes autres revenus ?",
        a: "Non si vous êtes loueur non professionnel : en LMNP, les déficits ne s'imputent que sur vos futurs revenus de location meublée, pendant 10 ans. Ce n'est qu'en LMP qu'ils s'imputent sur le revenu global sans limitation de montant, avec un report de 6 ans si le revenu global est insuffisant.",
      },
      {
        q: "Je loue une chambre meublée à un étudiant chez moi : est-ce imposable ?",
        a: "Pas nécessairement. Les produits tirés de la location d'une partie de votre habitation principale sont exonérés d'impôt sur le revenu si les pièces louées constituent la résidence principale du locataire et si le loyer reste raisonnable. Pour 2026, l'administration fixe ce plafond à 159 € par m² de surface habitable et par an, hors charges, hors Île-de-France : soit 1 431 € par an (119 € par mois) pour une chambre de 9 m², ou 1 908 € par an (159 € par mois) pour 12 m². À Villeurbanne, où le campus de la Doua et l'INSA soutiennent la demande étudiante, c'est le cas le plus fréquent de location meublée entièrement défiscalisée.",
      },
      {
        q: "Ai-je un plafond de micro-BIC par appartement meublé ?",
        a: "Non. Pour apprécier les limites du régime micro-BIC, vous devez globaliser l'ensemble des recettes réalisées par toutes vos locations meublées : il n'existe pas de plafond par appartement. À noter également que les indivisions sont exclues du micro-BIC et relèvent du régime réel, sauf cas particuliers.",
      },
      {
        q: "Qu'est-ce qui a changé à la revente si j'ai amorti mon bien en LMNP ?",
        a: "Pour les ventes réalisées à compter du 15 février 2025, les amortissements déduits pendant la location au régime réel sont retirés du prix d'acquisition servant à calculer la plus-value, ce qui augmente mécaniquement le gain imposable. Certaines résidences gérées en sont exclues : résidences étudiantes, résidences pour jeunes en formation ou en apprentissage, résidences pour personnes de plus de 65 ans, établissements sociaux et médico-sociaux, résidences-services agréées et unités de soins de longue durée.",
      },
    ],
  },
  {
    slug: "vendre-bien-indivision-succession-villeurbanne",
    title: "Vendre un bien en indivision après une succession, à Villeurbanne",
    metaDescription:
      "Un héritier refuse de vendre l'appartement familial ? Ce que l'unanimité, la majorité des deux tiers et l'autorisation judiciaire permettent vraiment, les quatre cas où les deux tiers ne suffisent pas, et ce qu'a changé la loi du 7 avril 2026.",
    h1: "Vendre un appartement hérité en indivision : ce que la loi permet quand un héritier refuse",
    excerpt:
      "La vente d'un bien indivis se décide à l'unanimité, et la majorité des deux tiers ne permet PAS de vendre directement : elle permet seulement de demander au tribunal d'ordonner la vente. Cette dérogation est par ailleurs fermée dans quatre cas que presque personne ne publie, dont le plus fréquent dans une famille : dès que la propriété est démembrée entre un usufruitier et des nus-propriétaires. La loi n° 2026-248 du 7 avril 2026 a ouvert une autre voie — un seul indivisaire autorisé à vendre seul, à la double condition de l'urgence et de l'intérêt commun — et a supprimé les deux outils dont le notaire disposait contre un héritier passif, leur remplacement attendant encore un décret.",
    date: "2026-10-30",
    internalHref: "/vendre",
    internalLabel: "Voir ce qui reste au vendeur",
    blocks: [
      { type: "p", text: "**Non, la majorité ne suffit pas : la vente d'un appartement indivis se décide à l'unanimité des héritiers.** La majorité des deux tiers des droits indivis ne permet pas de vendre — elle permet seulement de **demander au tribunal** d'ordonner la vente. Et cette dérogation est elle-même fermée dans quatre situations, dont la plus courante dans une famille : dès que la propriété est démembrée entre un usufruitier et des nus-propriétaires, c'est-à-dire la configuration typique d'un conjoint survivant et de ses enfants." },
      { type: "p", text: "Cette page rassemble ce que disent les sources officielles au 30 octobre 2026 : la fiche service-public.gouv.fr **F1296 « Succession : indivision entre les héritiers », vérifiée le 16 avril 2026**, la fiche **F16194 « Partage des biens de la succession », vérifiée le 22 octobre 2026**, et l'actualité **A18909 publiée le 13 mai 2026** qui commente la **loi n° 2026-248 du 7 avril 2026**. Elle signale aussi, nommément, deux points sur lesquels les pages les mieux classées sur cette question se trompent." },

      { type: "h2", text: "Peut-on vendre un appartement hérité si un seul héritier refuse ?" },
      { type: "p", text: "**Non, pas directement.** La vente d'un bien immobilier est un acte de disposition : elle relève du principe de l'unanimité des indivisaires, et un seul refus suffit à la bloquer. Il existe des voies de contournement, mais toutes passent par un juge, et aucune ne consiste à passer outre par un simple vote." },
      { type: "p", text: "L'indivision naît automatiquement au décès : avant le partage, les biens de la succession appartiennent indistinctement à tous les héritiers, aucun n'ayant de droit exclusif sur le logement. Chaque héritier, appelé indivisaire, détient une quote-part, perçoit les bénéfices du bien et en supporte les pertes à proportion de ses droits. La situation dure jusqu'au partage — et elle peut durer très longtemps : l'exposé des motifs de la loi du 7 avril 2026 relève que « certaines indivisions successorales litigieuses durent depuis 20, 30 ou 40 ans »." },
      { type: "p", text: "Trois exceptions seulement écartent l'unanimité, et elles sont limitatives : lorsqu'un indivisaire est **incapable de manifester sa volonté** ; lorsqu'un indivisaire **met en péril l'intérêt commun** (les autres peuvent alors saisir le tribunal) ; et lorsque la vente est **ordonnée par le tribunal à la demande d'indivisaires détenant au moins deux tiers des droits indivis**. La troisième est celle que tout le monde cite — et c'est celle qui est le plus souvent mal décrite." },

      { type: "h2", text: "La majorité des deux tiers suffit-elle pour vendre un bien indivis ?" },
      { type: "p", text: "**Non. Les deux tiers ne permettent pas de vendre, ils permettent de demander au tribunal d'ordonner la vente.** La différence est décisive : le juge conserve son appréciation, et la vente peut lui être refusée. La majorité des deux tiers suffit en revanche, et sans juge, pour les actes de gestion courante du bien." },
      { type: "p", text: "Ce que la majorité des deux tiers permet seule, c'est de conclure ou de renouveler un bail d'habitation, et de vendre des biens **meubles** indivis pour payer les dettes et les charges de l'indivision. Dans ces deux cas, la décision doit être communiquée aux autres indivisaires, faute de quoi elle ne leur est pas opposable. Un seul indivisaire, enfin, peut prendre seul les mesures nécessaires à la **conservation** du bien — refaire une toiture, remplacer une chaudière — même en l'absence d'urgence." },
      {
        type: "table",
        caption: "Qui décide quoi dans une indivision successorale",
        source: "service-public.gouv.fr, fiche F1296 « Succession : indivision entre les héritiers », vérifiée le 16 avril 2026. Relevé du 30 octobre 2026.",
        headers: ["Décision", "Majorité requise", "Juge nécessaire ?"],
        rows: [
          ["Travaux de conservation du bien (toiture, chaudière)", "Un seul indivisaire", "Non"],
          ["Conclure ou renouveler un bail d'habitation", "2/3 des droits indivis", "Non, mais décision à communiquer aux autres"],
          ["Vendre des biens meubles pour payer les dettes de l'indivision", "2/3 des droits indivis", "Non, mais décision à communiquer aux autres"],
          ["Vendre ou donner le bien immobilier", "Unanimité", "Non si unanimité"],
          ["Vendre le bien immobilier malgré un refus", "2/3 des droits indivis pour saisir le tribunal", "Oui — le tribunal ordonne ou refuse"],
          ["Vendre seul, sans l'accord des autres", "Un seul indivisaire", "Oui — urgence ET intérêt commun exigés"],
          ["Désigner un mandataire pour gérer l'indivision", "Unanimité", "Non"],
          ["Faire nommer un mandataire judiciaire en cas de mésentente", "Un seul indivisaire", "Oui"],
        ],
      },
      { type: "p", text: "⚠️ **Et « deux tiers » ne veut pas dire « deux héritiers sur trois ».** Le seuil porte sur les **droits indivis**, pas sur le nombre de têtes, et la fiche officielle donne elle-même l'exemple qui le montre : s'il y a quatre indivisaires à parts égales, l'accord de trois d'entre eux est nécessaire ; mais si l'un des quatre détient la moitié des droits et que les trois autres se partagent l'autre moitié (16,66 % chacun), **celui qui détient 50 % n'a plus qu'un seul des trois autres à convaincre**. Dans une famille recomposée, ou après une donation antérieure, les quote-parts sont rarement égales : c'est le premier chiffre à établir, avant toute discussion." },

      { type: "h2", text: "Dans quels cas la voie des deux tiers est-elle fermée ?" },
      { type: "p", text: "**Dans quatre cas, et le premier est le plus fréquent dans une succession de famille : dès que la propriété du bien est démembrée.** La fiche officielle est explicite : la dérogation à l'unanimité « n'est pas applicable en cas de démembrement de la propriété du bien, ou si un indivisaire est présumé absent ou incapable de manifester sa volonté ou sous mesure de protection »." },
      { type: "p", text: "Le démembrement, c'est la séparation entre l'**usufruit** — le droit d'utiliser le bien et d'en percevoir les loyers — et la **nue-propriété** — le droit d'en disposer, donc de le vendre. C'est exactement ce que produit la succession la plus ordinaire : le conjoint survivant recueille l'usufruit du logement, les enfants la nue-propriété. **Dans cette configuration, les deux tiers ne servent à rien** : la voie est fermée par le texte lui-même, quel que soit le nombre d'enfants d'accord pour vendre." },
      { type: "p", text: "Les trois autres fermetures visent la protection d'un indivisaire vulnérable ou introuvable : un indivisaire **présumé absent**, un indivisaire **incapable de manifester sa volonté**, un indivisaire **sous mesure de protection** (tutelle, curatelle, habilitation familiale). La logique est la même dans les trois cas : on ne force pas la vente du patrimoine de celui qui n'est pas en mesure de se défendre. 📌 **Et c'est le point que les pages les mieux classées sur cette question omettent le plus souvent** : elles présentent les deux tiers comme la solution générale au blocage, sans dire qu'une seule tutelle, ou un seul usufruit, la rend indisponible." },
      { type: "p", text: "À noter que ces fermetures concernent la seule dérogation des deux tiers. Elles ne ferment ni le partage judiciaire, ni l'autorisation de vendre seul, ni la cession de sa propre quote-part — trois voies examinées plus bas." },

      { type: "h2", text: "Un seul héritier peut-il être autorisé à vendre seul le bien indivis ?" },
      { type: "p", text: "**Oui, depuis la loi n° 2026-248 du 7 avril 2026, mais à deux conditions cumulatives : l'urgence et l'intérêt commun.** Le tribunal peut autoriser un indivisaire à conclure seul l'acte de vente d'un bien de l'indivision, sans l'accord des autres. Cette possibilité consacre dans le Code civil une jurisprudence de la Cour de cassation." },
      { type: "p", text: "Les deux conditions ne sont pas interchangeables et elles s'additionnent. L'**urgence** n'est pas la lassitude de l'indivision, ni la volonté de solder un conflit ancien : la source officielle parle d'une vente « justifiée par une situation d'urgence ». L'**intérêt commun** suppose que la vente serve l'ensemble des indivisaires, pas seulement celui qui la demande. Un bien qui se dégrade faute de pouvoir financer les travaux, des charges que l'indivision ne couvre plus, un péril pour le bâti : ce sont les situations que ce texte vise." },
      { type: "p", text: "🟢 **C'est la voie à connaître quand les deux tiers sont fermés.** Un enfant nu-propriétaire face à un usufruit, un héritier minoritaire face à un bien qui s'abîme : la dérogation des deux tiers lui est interdite, mais l'autorisation de vendre seul, elle, ne suppose aucun seuil de droits. Elle suppose de démontrer l'urgence, ce qui est une tout autre démonstration — et elle se prépare avec des pièces, pas avec des arguments." },

      { type: "h2", text: "Que change exactement la loi du 7 avril 2026 pour une succession bloquée ?" },
      { type: "p", text: "**Quatre choses, et l'une d'elles retire un outil au lieu d'en ajouter un.** La loi n° 2026-248 du 7 avril 2026 s'intitule « loi visant à simplifier la sortie de l'indivision et la gestion des successions vacantes ». Elle ouvre l'autorisation de vendre seul, élargit le partage judiciaire, précise le régime dérogatoire corse, et **supprime deux dispositions** qui permettaient au notaire de passer outre l'inertie d'un héritier." },
      { type: "ul", items: [
        "**Vendre seul sur autorisation du juge** : un indivisaire peut désormais obtenir l'autorisation judiciaire de conclure seul l'acte de vente, lorsque l'urgence et l'intérêt commun le justifient.",
        "**Partage judiciaire élargi** : la procédure peut être déclenchée même **en l'absence d'indivision** entre les parties, lorsque la complexité des opérations de liquidation le justifie ou lorsque cette absence apparaît en cours d'instance. Elle peut en outre être demandée pour liquider et partager les intérêts patrimoniaux détenus avec un **ex-époux, un ex-partenaire de PACS ou un ex-concubin**.",
        "**Deux outils supprimés contre l'héritier passif** : jusque-là, le notaire chargé du partage qui se heurtait à l'inertie d'un indivisaire pouvait le mettre en demeure de se faire représenter, puis, à défaut de réaction, demander au juge de désigner un mandataire pour le représenter. **Ces deux dispositions ont été supprimées.** Leur remplacement — une représentation obligatoire par un avocat à tous les stades de la procédure — doit faire l'objet d'un **décret** qui en précisera les modalités.",
        "**Biens abandonnés** : lorsqu'un bien relève d'une succession ouverte depuis plus de **30 ans** et qu'aucun héritier ne s'est manifesté, l'administration fiscale doit transmettre au maire, ou au président d'EPCI qui le demande, les informations nécessaires à une procédure d'acquisition — à condition qu'il existe un doute légitime sur l'identité ou le décès du propriétaire.",
      ] },
      { type: "p", text: "⚠️ **Le point de vigilance du moment est le troisième.** Les deux leviers que le notaire pouvait actionner contre un héritier qui ne répond pas ont disparu, et le dispositif qui doit les remplacer attend son décret d'application. Une succession bloquée par un héritier simplement silencieux se trouve donc, à la date de cette page, dans une situation moins outillée qu'avant le 7 avril 2026 — et c'est l'inverse de ce que laisse entendre le titre de la loi." },
      { type: "p", text: "🔴 **Et une confusion à écarter, parce qu'elle circule largement : la procédure notariale « un mois puis trois mois » n'est pas présentée comme la règle de droit commun.** Les deux tiers qui décident **devant notaire**, le notaire qui signale l'intention aux autres indivisaires sous un mois et en assure la publicité dans un journal d'annonces légales, par affichage et sur un site internet, les trois mois laissés aux autres pour s'y opposer, le procès-verbal d'opposition puis le tribunal qui autorise « à condition que cela ne porte pas une atteinte excessive aux droits des autres indivisaires » : service-public.gouv.fr expose ce calendrier dans l'encadré consacré aux **régimes dérogatoires territoriaux**, et nommément à la **spécificité corse**, mise en place « afin de lutter contre un désordre foncier ancien ». Des pages à forte audience le présentent comme le mécanisme applicable partout. Avant de s'engager sur ce calendrier pour un bien situé à Villeurbanne, il faut le faire vérifier par un notaire." },

      { type: "h2", text: "Comment se passe un partage judiciaire, et combien de temps prend-il ?" },
      { type: "p", text: "**Le partage judiciaire se demande au tribunal judiciaire du lieu d'ouverture de la succession, avec un avocat obligatoire jusqu'à la fin de la procédure.** Le tribunal peut désigner un notaire commis pour réaliser les opérations et un juge commis pour les surveiller. Le délai fixé au notaire commis est de **18 mois maximum**." },
      { type: "p", text: "La demande doit comporter un descriptif du patrimoine à partager et préciser les intentions du demandeur sur la répartition des biens. Si l'affaire est en état d'être jugée, le tribunal ordonne le partage ; sinon, il désigne le juge commis et le notaire commis, et le juge commis prend en charge la mise en état. À tout moment, les héritiers peuvent abandonner la procédure judiciaire et reprendre un partage amiable si les conditions sont réunies." },
      { type: "p", text: "Sortir d'une indivision successorale quand un héritier bloque la vente se joue en huit étapes, de l'état des quote-parts au partage lui-même :" },
      {
        type: "steps",
        name: "Sortir d'une indivision successorale quand un héritier bloque la vente",
        items: [
          { name: "Établissez les quote-parts avant toute discussion", text: "Le seuil des deux tiers porte sur les droits indivis, pas sur le nombre d'héritiers. Demandez au notaire chargé de la succession l'état exact des quote-parts : c'est lui qui détermine quelles voies vous sont ouvertes." },
          { name: "Vérifiez si la propriété est démembrée", text: "Si un usufruit a été recueilli — par le conjoint survivant, le plus souvent — la dérogation des deux tiers est fermée par le texte. Inutile de la préparer : il faut viser le partage judiciaire ou l'autorisation de vendre seul." },
          { name: "Tentez le partage amiable, et formalisez le refus", text: "Le partage amiable suppose l'accord de tous. Si un héritier refuse d'y participer, les autres peuvent lui exiger, **par acte de commissaire de justice**, de désigner une personne de son choix pour participer à sa place. Si un héritier ne donne pas signe de vie, le juge des tutelles peut être saisi pour faire désigner un représentant de l'héritier absent : le partage se fait alors à l'amiable, mais il doit être validé par le juge." },
          { name: "Passez par le notaire dès qu'il y a un bien immobilier", text: "La présence d'un bien immobilier rend le notaire obligatoire, pour le partage comme pour une éventuelle convention d'indivision. C'est aussi lui qui chiffrera la valeur retenue et les émoluments." },
          { name: "Choisissez votre voie judiciaire", text: "Trois sont possibles selon votre situation : la vente ordonnée par le tribunal à la demande des deux tiers des droits (fermée en cas de démembrement, d'absence présumée, d'incapacité ou de mesure de protection) ; l'autorisation donnée à un seul indivisaire de vendre seul, si l'urgence et l'intérêt commun le justifient ; ou la demande de partage judiciaire, ouverte à tout indivisaire." },
          { name: "Prenez un avocat pour la voie judiciaire", text: "La représentation par avocat est obligatoire jusqu'à la fin de la procédure de partage judiciaire. Elle l'est aussi pour demander l'annulation d'un partage ou un complément de lot." },
          { name: "Comptez le temps du notaire commis", text: "Lorsque le tribunal désigne un notaire commis, il fixe le délai dans lequel celui-ci doit remplir sa mission : **18 mois au maximum**. S'y ajoutent les délais propres à la procédure elle-même." },
          { name: "Faites estimer le bien avant de partager, pas après", text: "Le partage attribue à chaque héritier des biens pour une valeur égale à ses droits, avec une soulte en argent si les lots sont inégaux. Un lot inférieur de plus d'un quart à ce qui était dû ouvre droit à un complément, mais seulement dans les deux ans. Les [prix réellement signés à Villeurbanne, quartier par quartier](/blog/prix-immobilier-villeurbanne-2026) sont le point de départ le plus difficile à contester." },
        ],
      },
      { type: "p", text: "🔴 **Une échéance à connaître, et elle est à deux mois de cette page.** Les règles du partage judiciaire **changent selon la date d'ouverture de la procédure**. Jusqu'au **31 décembre 2026**, le régime applicable dépend de la désignation ou non d'un juge commis et d'un notaire commis, et de l'état de l'ordonnance de clôture — mais les avocats des héritiers peuvent demander au tribunal, **par requête conjointe**, l'application anticipée du **décret n° 2026-964 du 18 octobre 2026**. **À partir du 1er janvier 2027**, le régime de ce décret s'applique de plein droit : avocat obligatoire jusqu'au bout, partage ordonné si l'affaire est en état d'être jugée, désignation d'un juge commis et d'un notaire commis dans le cas contraire, 18 mois maximum pour le notaire commis. Une procédure engagée en novembre ou en décembre 2026 n'est donc pas gouvernée par les mêmes règles qu'une procédure engagée en janvier, sauf requête conjointe des avocats." },

      { type: "h2", text: "Peut-on vendre seulement sa part, sans vendre l'appartement ?" },
      { type: "p", text: "**Oui, et c'est la seule voie qui ne dépend ni d'une majorité ni d'un juge.** Un indivisaire peut vendre ses droits dans l'indivision. Mais s'il les cède à une personne étrangère à l'indivision, il doit d'abord notifier son intention aux autres indivisaires **par acte de commissaire de justice**, et ceux-ci sont prioritaires pour racheter la part." },
      { type: "p", text: "La notification doit indiquer le prix, les conditions de la cession projetée, et les nom, domicile et profession de l'acquéreur pressenti. Chaque indivisaire dispose alors d'**un mois** à compter de cette notification pour faire savoir qu'il reprend la part aux prix et conditions notifiés. Une lettre, même recommandée, ne remplace pas l'acte de commissaire de justice : c'est la forme exigée par le texte." },
      { type: "p", text: "⚠️ **Et le risque se prolonge bien au-delà de la vente.** Les coïndivisaires, ou leurs héritiers, peuvent demander l'**annulation de la vente dans les cinq ans** à partir du jour où ils en ont eu connaissance. Le délai ne court pas de la vente, mais de sa connaissance : une cession faite sans notification régulière reste attaquable longtemps, et c'est l'acquéreur qui en porte le risque." },
      { type: "p", text: "À noter enfin ce que le mandataire désigné par convention ne peut pas faire. Les indivisaires peuvent nommer l'un d'entre eux, ou un tiers, pour gérer l'indivision, et cette désignation suppose l'accord de tous. Mais le mandataire **ne peut pas transmettre la propriété d'un bien** : la fiche officielle précise qu'« il lui est interdit de vendre un bien immobilier ». Confier la gestion à un héritier ne lui donne donc jamais le pouvoir de vendre le logement." },

      { type: "h2", text: "Combien coûte la sortie d'indivision ?" },
      { type: "p", text: "**Les émoluments du notaire sont réglementés et dégressifs : de 4,837 % HT sur la première tranche à 0,998 % HT au-delà de 60 000 €.** S'y ajoutent des honoraires et débours, un impôt appelé droit de partage dans certains partages entre cohéritiers, et, dans la voie judiciaire, les frais d'avocat et de justice." },
      {
        type: "table",
        caption: "Émoluments proportionnels du notaire en matière de partage de succession",
        source: "service-public.gouv.fr, fiche F16194 « Partage des biens de la succession », vérifiée le 22 octobre 2026 — barème en vigueur depuis janvier 2021. Relevé du 30 octobre 2026.",
        headers: ["Tranche d'assiette", "Taux appliqué à l'actif brut"],
        rows: [
          ["De 0 € à 6 500 €", "4,837 % HT"],
          ["De 6 500 € à 17 000 €", "1,995 % HT"],
          ["De 17 000 € à 60 000 €", "1,330 % HT"],
          ["Plus de 60 000 €", "0,998 % HT"],
        ],
      },
      { type: "p", text: "Le barème est le même pour un partage amiable et pour un partage judiciaire : c'est la voie choisie qui change le reste. Le partage judiciaire ajoute les frais d'avocat — obligatoires jusqu'à la fin de la procédure — et les autres frais de justice, auxquels s'ajoute le temps : jusqu'à 18 mois pour la seule mission du notaire commis." },
      { type: "p", text: "⚠️ **Un chiffre que cette page ne publie pas, volontairement.** Les deux fiches officielles mentionnent le droit de partage sans en donner le taux : elles écrivent que « l'administration fiscale prélève alors un pourcentage de la valeur de la succession ». Ce taux circule largement en ligne, mais il ne figure pas dans les sources que nous avons consultées le 30 octobre 2026 : demandez-le au notaire chargé du dossier, ou vérifiez-le sur impots.gouv.fr. Nous préférons écrire ce que nous avons vérifié." },

      { type: "h2", text: "Quel impôt sur la plus-value quand on vend un bien hérité ?" },
      { type: "p", text: "**Le prix d'acquisition retenu n'est pas un prix d'achat : c'est la valeur retenue pour le calcul des droits de succession.** La plus-value imposable se mesure donc par rapport à la valeur déclarée lors de la succession, et non par rapport à ce que le défunt avait payé son logement, parfois des décennies plus tôt." },
      { type: "p", text: "La conséquence est importante et souvent mal anticipée : une valeur déclarée basse réduit les droits de succession, mais augmente d'autant la plus-value imposable à la revente. À l'inverse, une valeur déclarée proche du marché réel protège la revente. C'est un arbitrage qui se fait au moment de la déclaration de succession, pas au moment de la vente — et il est alors trop tard. Le détail du calcul, les abattements de durée de détention et les forfaits de frais sont sur notre page consacrée au [calcul de la plus-value immobilière](/blog/plus-value-immobiliere-calcul)." },
      { type: "p", text: "Rappel qui vaut pour tous les héritiers : la fin de l'indivision a un **effet rétroactif**. L'héritier qui reçoit sa part en est réputé propriétaire **depuis le jour du décès**, et les autres sont réputés n'avoir jamais été propriétaires. Le partage ne crée pas une mutation nouvelle : il réécrit la propriété à la date du décès." },

      { type: "h2", text: "À Villeurbanne, à qui s'adresser et dans quel ordre ?" },
      { type: "p", text: "**D'abord le notaire chargé de la succession, parce que sa présence est obligatoire dès qu'il y a un bien immobilier ; ensuite, si le blocage persiste, un avocat, parce que la voie judiciaire l'exige.** Entre les deux, la Maison de justice et du droit de Villeurbanne donne une information juridique gratuite, utile pour comprendre sa situation avant d'engager des frais." },
      { type: "ul", items: [
        "**Notaire** : obligatoire si la succession comporte un bien immobilier, pour le partage comme pour une convention d'indivision. C'est lui qui établit les quote-parts, chiffre les émoluments et vérifie quelle voie est ouverte.",
        "**Maison de justice et du droit de Villeurbanne**, 52 rue Racine, 69100 Villeurbanne — 04 78 85 42 40. Information juridique gratuite (fiche de l'annuaire du service public modifiée le 9 avril 2025, relevée le 30 octobre 2026).",
        "**Tribunal judiciaire** : la demande de partage se porte devant le tribunal judiciaire du **lieu d'ouverture de la succession**, c'est-à-dire du dernier domicile du défunt. La demande de maintien dans l'indivision, elle, se porte devant le tribunal du **lieu où le bien est situé**. Pour un logement villeurbannais, le tribunal judiciaire est celui de Lyon, 67 rue Servient, 69003 Lyon — 04 72 60 70 12 (fiche de l'annuaire du service public mise à jour le 2 octobre 2025, relevée le 30 octobre 2026).",
        "**Avocat** : obligatoire jusqu'à la fin de la procédure de partage judiciaire, ainsi que pour demander l'annulation d'un partage ou un complément de lot.",
      ] },
      { type: "p", text: "Une agence n'arbitre pas un conflit successoral et ne s'y substitue pas. Ce qu'elle apporte est plus étroit, et plus utile qu'il n'y paraît : une valeur défendable. Un partage se discute sur des chiffres, et un lot contesté se conteste sur une valeur. Les [prix réellement signés à Villeurbanne quartier par quartier](/blog/prix-immobilier-villeurbanne-2026) et notre [outil d'estimation gratuit](/estimation) donnent cette base ; le [décompte de ce qui reste au vendeur](/vendre) dit ensuite ce que chaque héritier percevra réellement, honoraires et remboursement de crédit déduits." },
      { type: "p", text: "Enfin, deux possibilités à garder en tête lorsque la vente n'est pas souhaitée par tous. Les indivisaires peuvent conclure une **convention d'indivision** — écrite, listant les biens et précisant les droits de chacun, notariée s'il y a un bien immobilier, pour une durée déterminée de cinq ans renouvelable ou indéterminée. Et le tribunal peut, à l'inverse, **maintenir l'indivision** pour protéger les intérêts des indivisaires, notamment pour le local d'habitation utilisé par le défunt ou son époux au moment du décès : ce maintien ne peut pas dépasser cinq ans, renouvelable dans certains cas." },

      { type: "h2", text: "Sources et date de vérification" },
      { type: "p", text: "Les éléments de cette page ont été vérifiés le **30 octobre 2026** en téléchargeant chaque source ce jour-là : la fiche service-public.gouv.fr **F1296 « Succession : indivision entre les héritiers », vérifiée le 16 avril 2026** ; la fiche **F16194 « Partage des biens de la succession », vérifiée le 22 octobre 2026** ; l'actualité **A18909 « Successions : de nouvelles règles pour faciliter la résolution des conflits », publiée le 13 mai 2026** ; et la fiche **F10864 « Plus-value immobilière », vérifiée le 15 avril 2026** pour le prix d'acquisition d'un bien reçu par succession. Les textes cités par ces sources sont la **loi n° 2026-248 du 7 avril 2026** visant à simplifier la sortie de l'indivision et la gestion des successions vacantes, le **décret n° 2026-964 du 18 octobre 2026** sur le partage judiciaire, et les articles **813 à 815-1** et **1873-1** du Code civil. Les coordonnées des juridictions et de la Maison de justice et du droit proviennent de l'annuaire du service public, relevées le 30 octobre 2026." },
      { type: "p", text: "Cette page expose le droit applicable ; elle ne remplace pas la consultation d'un notaire ou d'un avocat sur une situation particulière. Si une de ces fiches est revue, les règles exposées ici doivent être relues avant d'être reprises : c'est la raison pour laquelle chaque date de vérification est affichée." },
    ],
    faq: [
      {
        q: "Un seul héritier peut-il empêcher la vente d'un appartement hérité ?",
        a: "Oui. La vente d'un bien immobilier indivis est un acte de disposition : elle se décide à l'unanimité des indivisaires, et un seul refus la bloque. Trois exceptions seulement écartent l'unanimité : l'indivisaire incapable de manifester sa volonté, l'indivisaire qui met en péril l'intérêt commun, et la vente ordonnée par le tribunal à la demande d'indivisaires détenant au moins deux tiers des droits indivis. Toutes passent par un juge. Source : service-public.gouv.fr, fiche F1296, vérifiée le 16 avril 2026.",
      },
      {
        q: "La majorité des deux tiers permet-elle de vendre un bien en indivision ?",
        a: "Non, pas directement. Les deux tiers des droits indivis permettent de demander au tribunal d'ordonner la vente, pas de la conclure : le juge garde son appréciation. La majorité des deux tiers suffit en revanche, sans juge, pour conclure ou renouveler un bail d'habitation et pour vendre des biens meubles afin de payer les dettes et les charges de l'indivision — la décision devant alors être communiquée aux autres indivisaires, faute de quoi elle ne leur est pas opposable.",
      },
      {
        q: "Deux tiers des héritiers, est-ce la même chose que deux tiers des droits ?",
        a: "Non, et la différence peut tout changer. Le seuil porte sur les droits indivis, pas sur le nombre d'héritiers. Avec quatre indivisaires à parts égales, il faut l'accord de trois d'entre eux. Mais si l'un des quatre détient la moitié des droits et que les trois autres se partagent l'autre moitié, celui qui détient 50 % n'a plus qu'un seul des trois autres à convaincre pour atteindre les deux tiers.",
      },
      {
        q: "La vente à la majorité des deux tiers est-elle possible quand il y a un usufruit ?",
        a: "Non. La dérogation à l'unanimité n'est pas applicable en cas de démembrement de la propriété du bien — donc dès qu'un usufruit et une nue-propriété coexistent, ce qui est la configuration la plus courante entre un conjoint survivant et ses enfants. Elle est également fermée si un indivisaire est présumé absent, incapable de manifester sa volonté, ou sous mesure de protection. Dans ces quatre cas, il faut viser le partage judiciaire ou l'autorisation de vendre seul.",
      },
      {
        q: "Un héritier peut-il obtenir du juge l'autorisation de vendre seul le bien ?",
        a: "Oui, depuis la loi n° 2026-248 du 7 avril 2026, mais à deux conditions cumulatives : l'urgence et l'intérêt commun. Le tribunal peut alors autoriser un indivisaire à conclure seul l'acte de vente, sans l'accord des autres. Cette voie ne suppose aucun seuil de droits indivis : elle est donc ouverte à un héritier minoritaire, y compris lorsque la dérogation des deux tiers lui est fermée.",
      },
      {
        q: "Qu'a changé la loi du 7 avril 2026 pour les successions bloquées ?",
        a: "Quatre choses. Elle ouvre l'autorisation judiciaire de vendre seul en cas d'urgence et d'intérêt commun. Elle élargit le partage judiciaire, désormais possible même en l'absence d'indivision lorsque la complexité des opérations de liquidation le justifie, et utilisable pour liquider les intérêts patrimoniaux détenus avec un ex-époux, un ex-partenaire de PACS ou un ex-concubin. Elle supprime les deux dispositions qui permettaient au notaire de pallier l'inertie d'un indivisaire — mise en demeure de se faire représenter, puis désignation judiciaire d'un mandataire — leur remplacement par une représentation obligatoire par avocat attendant un décret. Et elle facilite l'acquisition par une commune ou un EPCI d'un bien relevant d'une succession ouverte depuis plus de 30 ans sans héritier manifesté.",
      },
      {
        q: "Combien de temps prend un partage judiciaire ?",
        a: "Le texte ne fixe pas de durée totale, mais il plafonne une étape : lorsque le tribunal désigne un notaire commis pour réaliser les opérations de partage, il fixe le délai dans lequel celui-ci doit remplir sa mission, et ce délai est de 18 mois au maximum. S'y ajoutent les délais propres à la procédure. La représentation par avocat est obligatoire jusqu'à la fin. Source : service-public.gouv.fr, fiche F16194, vérifiée le 22 octobre 2026.",
      },
      {
        q: "Les règles du partage judiciaire changent-elles au 1er janvier 2027 ?",
        a: "Oui. Jusqu'au 31 décembre 2026, le régime applicable dépend de la désignation ou non d'un juge commis et d'un notaire commis, et de l'état de l'ordonnance de clôture, mais les avocats des héritiers peuvent demander au tribunal, par requête conjointe, l'application anticipée du décret n° 2026-964 du 18 octobre 2026. À partir du 1er janvier 2027, ce régime s'applique de plein droit. Une procédure engagée en novembre ou décembre 2026 n'est donc pas gouvernée par les mêmes règles qu'une procédure engagée en janvier 2027, sauf requête conjointe des avocats.",
      },
      {
        q: "Peut-on vendre sa part d'indivision sans l'accord des autres héritiers ?",
        a: "Oui, mais la forme est imposée et les autres sont prioritaires. Avant de céder ses droits à une personne étrangère à l'indivision, il faut notifier son intention aux autres indivisaires par acte de commissaire de justice, en indiquant le prix, les conditions de la cession projetée et les nom, domicile et profession de l'acquéreur pressenti. Chaque indivisaire a un mois à compter de cette notification pour reprendre la part aux prix et conditions notifiés. Attention : les coïndivisaires ou leurs héritiers peuvent demander l'annulation de la vente dans les cinq ans à partir du jour où ils en ont eu connaissance.",
      },
      {
        q: "Combien coûte le partage d'une succession chez le notaire ?",
        a: "Les émoluments proportionnels sont réglementés et dégressifs, en vigueur depuis janvier 2021 : 4,837 % HT de l'actif brut de 0 à 6 500 €, 1,995 % de 6 500 à 17 000 €, 1,330 % de 17 000 à 60 000 €, puis 0,998 % au-delà de 60 000 €. S'y ajoutent des honoraires et débours, les frais d'avocat et de justice dans la voie judiciaire, et, dans certains partages entre cohéritiers, un impôt appelé droit de partage dont les fiches officielles ne donnent pas le taux : il est à demander au notaire ou à vérifier sur impots.gouv.fr.",
      },
      {
        q: "Un mandataire désigné par les héritiers peut-il vendre le logement ?",
        a: "Non. Les indivisaires peuvent nommer l'un d'entre eux ou un tiers pour gérer l'indivision, et cette désignation suppose l'accord de tous les héritiers. Mais le mandataire ne peut pas transmettre la propriété d'un bien : la fiche officielle précise qu'il lui est interdit de vendre un bien immobilier. Confier la gestion à un héritier ne lui donne donc aucun pouvoir de vendre.",
      },
      {
        q: "Sur quelle valeur calcule-t-on la plus-value d'un bien reçu en héritage ?",
        a: "Sur la valeur retenue pour le calcul des droits de succession, et non sur le prix que le défunt avait payé. Une valeur déclarée basse réduit les droits de succession mais augmente la plus-value imposable à la revente : l'arbitrage se joue au moment de la déclaration de succession, pas au moment de la vente. Source : service-public.gouv.fr, fiche F10864, vérifiée le 15 avril 2026.",
      },
    ],
  },
  {
    slug: "vendre-logement-loue-droit-preemption-villeurbanne",
    title: "Vendre un logement loué à Villeurbanne : les deux droits de préemption",
    metaDescription:
      "Votre locataire et la Métropole de Lyon peuvent passer devant votre acheteur. Le congé pour vendre vaut offre de vente, les seuils de revenus du locataire protégé hors Île-de-France, et pourquoi le délai de deux mois de la DIA n'en fait pas toujours deux.",
    h1: "Vendre un appartement loué à Villeurbanne : qui peut passer devant votre acheteur",
    excerpt:
      "Deux droits de préemption se superposent sur une vente villeurbannaise. Celui du locataire ne s'ouvre que si vous donnez congé pour vendre le logement libre : le congé vaut alors offre de vente, et le locataire a les deux premiers mois du préavis pour l'accepter. Celui de la Métropole de Lyon s'applique à la vente elle-même, locataire ou pas, parce que le droit de préemption urbain couvre les zones urbaines et à urbaniser du PLU-H — et son délai de deux mois peut être suspendu par une simple demande de pièces, ce qui l'a porté à quatre mois sur un dossier villeurbannais de 2022.",
    date: "2026-11-01",
    internalHref: "/vendre",
    internalLabel: "Préparer la vente de mon logement loué",
    blocks: [
      { type: "p", text: "**Deux droits de préemption peuvent faire passer quelqu'un d'autre devant votre acheteur quand vous vendez à Villeurbanne : celui de votre locataire, et celui de la Métropole de Lyon.** Le premier ne s'ouvre que si vous donnez congé pour vendre le logement libre — si vous vendez occupé, votre locataire n'est pas prioritaire et vous n'avez même pas à l'informer. Le second s'applique à la vente elle-même, locataire ou pas, parce que le droit de préemption urbain couvre les zones urbaines et à urbaniser du PLU-H. Aucun des deux ne vous empêche de vendre. Les deux décident de votre calendrier." },
      { type: "p", text: "Cette page expose ce que disent les sources officielles au 1er novembre 2026 : la fiche service-public.gouv.fr **F929 « Préavis et formalités du congé donné par le propriétaire (bailleur) », vérifiée le 1er juin 2026**, la fiche **F16 « Vente d'un bien immobilier situé dans une zone de préemption », vérifiée le 23 décembre 2025**, et les actes de la **Métropole de Lyon** qui fondent et appliquent le droit de préemption urbain à Villeurbanne. Elle donne aussi les deux chiffres que les pages nationales publient le plus mal : les seuils de revenus du locataire protégé **hors Île-de-France**, et la durée réelle de la procédure de préemption urbaine." },

      { type: "h2", text: "Votre locataire est-il prioritaire pour acheter l'appartement qu'il occupe ?" },
      { type: "p", text: "**Seulement si vous lui donnez congé pour vendre le logement libre.** Le congé pour vendre vaut offre de vente au locataire, qui devient alors prioritaire sur tous les autres acheteurs. En revanche, vous pouvez vendre le logement pendant que le locataire l'occupe, sans l'en informer et sans lui donner congé : dans ce cas, il n'a aucun droit de préemption et le bail se poursuit avec l'acquéreur." },
      { type: "p", text: "C'est la confusion la plus répandue chez les bailleurs, et elle se joue sur un seul mot : le congé. Tant que vous ne mettez pas fin au bail, votre locataire est un occupant, pas un candidat prioritaire. Dès que vous lui notifiez un congé pour vendre, la loi transforme ce congé en offre de vente qui lui est adressée, au prix et aux conditions que vous y inscrivez." },
      { type: "p", text: "⚠️ **Et ce droit ne joue que pour un logement vide.** En location meublée, la fiche officielle est explicite : le locataire n'a pas de droit de préemption pour acheter le logement, et le préavis du bailleur tombe de six à **trois mois** avant l'échéance du bail. Un studio meublé et un studio vide, dans le même immeuble villeurbannais, ne se vendent donc pas selon le même calendrier." },
      { type: "p", text: "🟢 **Un point qui compte pour votre prix net : le locataire qui exerce son droit de préemption n'a pas à payer de commission d'agence.** C'est la fiche officielle qui le précise. Une vente à votre locataire n'est donc pas une vente comme une autre côté honoraires — [notre barème](/honoraires) les met à la charge du vendeur de toute façon, mais le calcul de votre net change selon l'acheteur." },

      { type: "h2", text: "Faut-il donner congé pour vendre, ou vendre avec le locataire en place ?" },
      { type: "p", text: "**Les deux sont légaux, et le choix n'est pas juridique : c'est un arbitrage entre le calendrier et le prix.** Vendre occupé se décide tout de suite et ne demande aucun congé, mais l'acheteur est alors un investisseur, pas une famille. Vendre libre ouvre le marché à tous les acheteurs, au prix d'un minimum de six mois de calendrier avant de pouvoir remettre les clés." },
      { type: "p", text: "Pendant les six mois de préavis, le loyer reste dû jusqu'à la remise des clés : vous ne perdez pas de revenu locatif, vous perdez du temps. Au loyer médian villeurbannais de 14,60 €/m² hors charges, un appartement de 62 m² — la surface médiane des ventes de la commune — rapporte environ 905 € par mois, soit de l'ordre de 5 400 € encaissés sur la durée d'un préavis de six mois. Le coût réel du congé n'est pas là : il est dans les six mois pendant lesquels votre bien n'est pas disponible, et dans le risque que le marché bouge entre-temps." },
      { type: "p", text: "Le sens de l'arbitrage dépend donc de ce que vous vendez et à qui. Un T1 ou un T2 bien placé trouve un investisseur sans difficulté et peut partir occupé, bail en cours, sans aucun congé. Un T3 ou un T4 familial se vend presque toujours mieux libre, parce que l'acheteur qui paie le prix d'un logement familial veut y habiter. [Faites estimer les deux hypothèses](/estimation) avant de notifier quoi que ce soit : un congé pour vendre ne se retire pas." },

      { type: "h2", text: "Quand faut-il envoyer le congé pour vendre, et par quel moyen ?" },
      { type: "p", text: "**La lettre de congé doit être reçue par le locataire au moins six mois avant la date d'échéance du bail — trois mois pour un meublé — et par l'un des trois moyens admis seulement : lettre recommandée avec accusé de réception, acte de commissaire de justice, ou remise en main propre contre émargement ou récépissé signé.** Un congé donné par simple courriel n'est pas valable, même si le locataire y répond par retour de mail." },
      { type: "p", text: "Deux précisions de calendrier que presque personne n'écrit. D'abord, le congé ne peut prendre effet qu'à la date d'échéance du bail : il ne permet pas de récupérer le logement en cours de bail. Ensuite, un congé envoyé trop tôt n'est pas nul : s'il est donné bien avant le délai de six mois, il reste valable mais prend effet à la date à laquelle il aurait dû être donné. L'erreur fatale est inverse : une lettre reçue en retard, ne serait-ce que d'un jour, rend le congé invalide et renvoie la vente libre à l'échéance suivante du bail." },
      { type: "p", text: "Le délai se compte en mois, week-ends et jours fériés inclus. Et s'il se termine un dimanche, il se termine ce dimanche-là — ni le vendredi précédent, ni le lundi suivant. Pour une échéance de bail au 20 septembre, le locataire doit avoir eu connaissance du congé au plus tard le 20 mars." },
      { type: "p", text: "⚠️ **Le congé doit être adressé à tous les signataires du bail, et parfois au-delà.** Si un seul des époux a signé mais que vous avez été informé du mariage, la lettre doit être adressée aux deux. Même règle pour deux partenaires de PACS qui ont demandé conjointement que leurs deux noms figurent au bail. Un congé adressé à un seul des deux conjoints est contestable — c'est l'un des motifs d'annulation que la fiche officielle énumère." },
      { type: "p", text: "Donner un congé pour vendre valable à Villeurbanne, de la date d'échéance du bail à la déclaration d'intention d'aliéner :" },
      {
        type: "steps",
        name: "Donner un congé pour vendre valable à Villeurbanne",
        items: [
          { name: "Repérez la date d'échéance exacte du bail", text: "Le congé pour vendre ne peut prendre effet qu'à cette date, et la lettre doit être reçue six mois avant (trois mois en meublé). C'est cette date, pas la date de votre décision de vendre, qui commande tout le calendrier." },
          { name: "Vérifiez si votre locataire est protégé avant d'écrire", text: "Un locataire de plus de 65 ans, un locataire qui héberge une personne de plus de 65 ans à sa charge, ou un locataire percevant une allocation de présence parentale, dont les revenus sont sous les seuils légaux, voit son bail se renouveler automatiquement. Un congé délivré à un locataire protégé est contestable : cette vérification se fait avant, pas après." },
          { name: "Faites établir le prix avant de rédiger la lettre", text: "Le congé vaut offre de vente : le prix que vous y inscrivez est celui auquel votre locataire peut acheter. Un prix gonflé pour le décourager est précisément ce que la loi qualifie de congé frauduleux." },
          { name: "Rédigez la lettre avec les mentions obligatoires", text: "Motif du congé (vendre), prix et conditions de la vente projetée, et, si le congé est délivré par une agence, un administrateur de biens ou un notaire, le nom ou la dénomination sociale du propriétaire." },
          { name: "Adressez-la à tous les signataires, par un moyen admis", text: "Lettre recommandée avec accusé de réception, acte de commissaire de justice, ou remise en main propre contre émargement. Jamais par courriel. Et aux deux époux ou partenaires de PACS lorsque la règle l'impose." },
          { name: "Attendez les deux premiers mois du préavis", text: "C'est la fenêtre pendant laquelle le locataire peut accepter l'offre, par lettre recommandée avec avis de réception, en indiquant s'il demande un prêt. Passé ce délai sans réponse, l'offre est refusée." },
          { name: "Ne signez rien d'irréversible avec un autre acheteur pendant cette fenêtre", text: "Si le locataire accepte l'offre dans le délai, toute promesse de vente signée entre-temps avec un autre acheteur est annulée. Une promesse signée pendant ces deux mois est un risque, pas une sécurité." },
          { name: "Déposez la déclaration d'intention d'aliéner dès que l'acheteur et le prix sont fixés", text: "La DIA est une procédure distincte, qui ouvre un nouveau délai de deux mois au moins. Elle se dépose à la mairie de Villeurbanne et doit être établie par le propriétaire." },
        ],
      },

      { type: "h2", text: "Que doit contenir la lettre de congé pour vendre ?" },
      { type: "p", text: "**Le motif du congé, puis le prix et les conditions de la vente projetée — puisque le congé est l'offre de vente elle-même.** S'y ajoute, lorsque le congé est délivré par une agence immobilière, un administrateur de biens ou un notaire, le nom ou la dénomination sociale du propriétaire. L'absence d'une seule de ces informations obligatoires est un motif de contestation." },
      { type: "p", text: "La fiche officielle énumère huit motifs sur lesquels un locataire peut contester un congé : une information obligatoire manquante, un congé non délivré par le propriétaire ou son représentant, une lettre qui n'a pas été adressée à l'ensemble des locataires, un envoi par lettre simple, un préavis inférieur à six mois, un congé délivré à un locataire protégé, l'absence d'information du locataire sur une proposition de vente à des conditions ou à un prix plus avantageux, et le congé pour vendre frauduleux." },
      { type: "p", text: "🔴 **Et le congé frauduleux a une définition précise, qui vise exactement la tentation du bailleur pressé : fixer un prix de vente très élevé afin de décourager tout acheteur.** La sanction n'est pas seulement l'annulation : le propriétaire encourt une **amende pénale de 6 000 € au maximum**, portée à **30 000 €** s'il s'agit d'une personne morale, et peut en outre être condamné à des dommages et intérêts envers le locataire. C'est la raison la plus concrète de faire établir le prix par un professionnel avant d'écrire la lettre, et non après : le prix du congé est un acte juridique, pas une position de négociation." },

      { type: "h2", text: "Combien de temps le locataire a-t-il pour répondre, puis pour signer ?" },
      { type: "p", text: "**Les deux premiers mois du préavis pour accepter l'offre, puis deux mois pour signer l'acte — quatre mois s'il demande un prêt immobilier.** L'acceptation se fait par lettre recommandée avec avis de réception, et le locataire doit y indiquer s'il va demander un prêt. Le délai de préavis est alors prolongé jusqu'à la fin du délai de réalisation de la vente." },
      { type: "p", text: "Le point de départ du second délai n'est pas la fin des deux mois d'option : c'est la **date d'envoi de la réponse** du locataire. Un locataire qui accepte dès la troisième semaine fait donc démarrer tout de suite son délai de signature. Et si son acceptation arrive dans les délais, toute promesse de vente que vous auriez signée entre-temps avec un autre acheteur est **annulée** : c'est la raison pour laquelle on n'engage personne d'autre pendant cette fenêtre." },
      {
        type: "table",
        caption: "Congé pour vendre : le calendrier légal, pour une échéance de bail au 20 septembre",
        source: "service-public.gouv.fr, fiche F929 « Préavis et formalités du congé donné par le propriétaire (bailleur) », vérifiée le 1er juin 2026. Relevé du 1er novembre 2026.",
        headers: ["Étape", "Délai légal", "Dans cet exemple"],
        rows: [
          ["Réception du congé par le locataire", "6 mois au moins avant l'échéance du bail", "Au plus tard le 20 mars"],
          ["Fenêtre d'acceptation de l'offre de vente", "Les 2 premiers mois du préavis", "Jusqu'au 20 mai"],
          ["Signature de l'acte, sans prêt", "2 mois à partir de l'envoi de la réponse", "Vers le 20 juillet si réponse le 20 mai"],
          ["Signature de l'acte, avec prêt immobilier", "4 mois à partir de l'envoi de la réponse", "Vers le 20 septembre si réponse le 20 mai"],
          ["Départ du locataire en cas de refus", "Au plus tard le dernier jour du préavis", "Le 20 septembre"],
          ["Préavis en location meublée", "3 mois au moins avant l'échéance, sans droit de préemption", "Au plus tard le 20 juin"],
        ],
      },
      { type: "p", text: "Il y a refus de l'offre dans trois cas : le locataire adresse un refus, il ne répond pas dans les deux premiers mois du préavis, ou il fait une contre-proposition que vous refusez. Il doit alors quitter les lieux au plus tard le dernier jour du préavis, et ne paie loyer et charges que jusqu'à la remise des clés s'il part plus tôt. Le détail des préavis et de la restitution du dépôt de garantie, côté locataire villeurbannais, est sur [notre page consacrée aux préavis et au dépôt de garantie](/blog/preavis-depot-garantie-location-villeurbanne)." },

      { type: "h2", text: "Si le locataire refuse et que vous baissez ensuite le prix, devez-vous le reprévenir ?" },
      { type: "p", text: "**Oui. Ne pas informer le locataire d'une proposition de vente à des conditions ou à un prix plus avantageux figure parmi les motifs pour lesquels il peut contester le congé.** Un refus à 260 000 € ne vaut donc pas acceptation d'une vente à 240 000 € à un tiers : la baisse de prix rouvre le sujet." },
      { type: "p", text: "La fiche officielle énonce l'obligation et la sanction, mais ne détaille pas la forme de cette seconde information — c'est le notaire qui la met en forme au moment de préparer l'acte. Ce qu'il faut en retenir côté vendeur est simple et tient en une ligne : **toute baisse de prix après un refus du locataire se traite avec le notaire avant d'être annoncée à un autre acheteur**, et la trace écrite de l'information se conserve." },
      { type: "p", text: "C'est aussi l'argument le plus solide pour ne pas sur-évaluer le prix du congé « quitte à baisser ensuite ». Un prix gonflé expose à l'amende du congé frauduleux ; un prix baissé ensuite rouvre un droit au locataire. Les deux erreurs se neutralisent en une seule décision : partir du prix réel du marché. Les médianes réellement signées quartier par quartier sont publiées sur [notre relevé des prix villeurbannais](/blog/prix-immobilier-villeurbanne-2026)." },

      { type: "h2", text: "Votre locataire peut-il rester malgré le congé ?" },
      { type: "p", text: "**Oui, s'il est un « locataire protégé » : son bail se renouvelle alors automatiquement à l'échéance, et le congé pour vendre est contestable.** La protection suppose deux conditions simultanées : une situation d'âge et de revenus du côté du locataire, et l'absence de situation équivalente du côté du propriétaire." },
      { type: "p", text: "Du côté du locataire, **trois cas** et non deux. Premier cas : il a **plus de 65 ans** à la date d'échéance du bail et ses revenus des douze mois précédant la notification du congé sont inférieurs aux seuils légaux. Deuxième cas : il a **moins de 65 ans mais une personne de plus de 65 ans à sa charge**, et le total des revenus des habitants du logement est inférieur à ces mêmes seuils. Troisième cas, celui que presque aucune page ne cite : il **reçoit une allocation de présence parentale** à la date d'échéance du bail et ses revenus sont sous les mêmes seuils." },
      { type: "p", text: "📌 **Et voici les seuils que les pages nationales publient le plus souvent dans leur version parisienne : pour Villeurbanne, c'est la colonne « autre région » qui s'applique.** L'écart est loin d'être anecdotique — 23 403 € pour une personne seule hors Île-de-France, contre 26 920 € à Paris." },
      {
        type: "table",
        caption: "Locataire protégé : revenus à ne pas atteindre sur les 12 mois précédant la notification du congé — colonne applicable à Villeurbanne",
        source: "service-public.gouv.fr, fiche F929, vérifiée le 1er juin 2026, colonne « autre région » (hors Île-de-France). Relevé du 1er novembre 2026.",
        headers: ["Nombre de personnes dans le logement", "Plafond hors Île-de-France", "Rappel : Paris et communes limitrophes"],
        rows: [
          ["1 personne seule", "23 403 €", "26 920 €"],
          ["2 personnes", "31 254 €", "40 233 €"],
          ["3 personnes", "37 584 €", "52 740 €"],
          ["4 personnes", "45 374 €", "62 968 €"],
          ["5 personnes", "53 376 €", "74 919 €"],
          ["6 personnes et plus", "60 156 €", "84 304 €"],
          ["Par personne supplémentaire", "+ 6 710 €", "+ 9 394 €"],
        ],
      },
      { type: "p", text: "Dans les **deux premiers cas**, la protection tombe si vous vous trouvez vous-même dans l'une de ces trois situations : vous avez **plus de 65 ans** à la date d'échéance du bail ; vos revenus, à la date où le locataire prend possession de la lettre de congé, sont inférieurs à ces mêmes montants ; ou vous **signalez au locataire, pendant le préavis, une solution de relogement** correspondant à ses besoins et à ses possibilités, située à proximité. ⚠️ **Dans le troisième cas, celui de l'allocation de présence parentale, votre âge et vos revenus n'entrent pas en compte** : seule l'offre de relogement à proximité lève la protection." },
      { type: "p", text: "La notion de proximité est définie, et dans cet ordre : le même arrondissement ou un arrondissement limitrophe si la commune en compte ; le même canton ou un canton limitrophe si la commune est divisée en cantons ; et, dans les autres cas, un **rayon de 5 km**. La solution de relogement doit être une offre de logement en location, pas une intention." },

      { type: "h2", text: "La Métropole de Lyon peut-elle acheter votre bien avant votre acquéreur ?" },
      { type: "p", text: "**Oui, et c'est bien la Métropole de Lyon qui décide, pas la Ville de Villeurbanne.** Le droit de préemption urbain a été institué sur les **zones urbaines ou à urbaniser du PLU-H** par la délibération du Conseil de la Métropole de Lyon **n° 2019-3507 du 13 mai 2019**, celle qui approuve la révision du plan local d'urbanisme et de l'habitat ; le PLU-H est opposable aux tiers depuis le **18 juin 2019**. Les décisions de préemption sont prises par arrêté du Président de la Métropole, par délégation du Conseil du 2 juillet 2020." },
      { type: "p", text: "Cette répartition des rôles est la source d'erreur la plus courante dans les pages génériques, qui parlent systématiquement de « la mairie ». À Villeurbanne, la **déclaration d'intention d'aliéner se dépose bien à la mairie**, mais le titulaire qui l'examine et qui préempte est la Métropole. La Ville, quand un bien l'intéresse, demande à la Métropole d'exercer le droit de préemption et s'engage à le lui racheter." },
      { type: "p", text: "Ce n'est pas une hypothèse : c'est la mécanique décrite dans l'arrêté **n° 2022-08-01-R-0631 du 1er août 2022**, publié au recueil des actes administratifs de la Métropole, qui préempte un logement de 48 m² dans une copropriété villeurbannaise. On y lit que la Ville de Villeurbanne a demandé à la Métropole d'exercer le droit de préemption par un courrier du 26 juillet 2022, en s'engageant à racheter le bien et à préfinancer l'acquisition et les frais de procédure." },
      { type: "p", text: "🟢 **Le signal à vérifier avant de mettre en vente, et il est public : les emplacements réservés du PLU-H.** Dans ce dossier, la copropriété était inscrite en **emplacement réservé pour équipements municipaux et espaces verts** au bénéfice de la commune, à proximité d'un groupe scolaire dont l'extension était programmée, et la Métropole avait déjà acquis d'autres tènements du même îlot. Un bien inscrit dans un emplacement réservé, ou voisin d'acquisitions publiques récentes, n'est pas un bien ordinaire au regard de la préemption. Cela se vérifie parcelle par parcelle sur le PLU-H, auprès du service urbanisme." },

      { type: "h2", text: "Comment se passe la déclaration d'intention d'aliéner, et qui doit la signer ?" },
      { type: "p", text: "**La DIA doit être établie exclusivement par le propriétaire du bien : une déclaration signée par l'acquéreur, par l'agent immobilier ou par un tiers n'est pas valable.** Elle se fait sur le formulaire « Déclaration d'intention d'aliéner ou demande d'acquisition d'un bien soumis à un droit de préemption » (Cerfa n° 10072*04), et s'adresse à la mairie de la commune où se situe le bien — donc à la mairie de Villeurbanne —, par lettre recommandée avec accusé de réception ou par voie électronique lorsque la commune le permet." },
      { type: "p", text: "En pratique, c'est le notaire chargé de la vente qui la rédige et la dépose, sur mandat du propriétaire : c'est exactement ce que décrit l'arrêté villeurbannais de 2022, où la DIA est souscrite par une étude notariale mandatée par la propriétaire, et reçue en mairie de Villeurbanne le 30 mars 2022. Mandater n'est pas déléguer la signature : la déclaration reste celle du propriétaire." },
      { type: "p", text: "La déclaration doit porter le prix de vente, les conditions de la transaction, la description précise du bien — superficie, dépendances —, l'existence éventuelle de servitudes ou de contraintes particulières, ainsi que les **frais d'agence lorsqu'ils sont à la charge de l'acquéreur**. Vous pouvez signer une promesse de vente avec l'acheteur de votre choix, à condition qu'elle comporte une **condition suspensive de non-exercice du droit de préemption** ; en revanche, l'acte authentique ne peut pas être signé tant que le titulaire n'a pas renoncé." },
      { type: "p", text: "⚠️ **Et la sanction de l'oubli ne se prescrit pas en quelques mois.** Une vente réalisée sans DIA, ou sur la base d'une déclaration incomplète, peut être annulée à la demande de la collectivité pendant **cinq ans à partir de la publication de l'acte de vente**. Détail qui surprend : ni le vendeur ni l'acquéreur privé ne peuvent invoquer cette irrégularité — elle n'appartient qu'à la collectivité. Une vente irrégulière est donc un risque qui pèse sur l'acheteur sans qu'il puisse s'en servir." },

      { type: "h2", text: "Le délai de deux mois de la préemption urbaine est-il vraiment de deux mois ?" },
      { type: "p", text: "**Non, pas toujours — et c'est le point que presque aucune page ne publie.** Le titulaire du droit de préemption a deux mois à compter de la réception de la DIA pour renoncer expressément, garder le silence (ce qui vaut renonciation tacite) ou préempter. Mais ce délai est **suspendu et prolongé** lorsqu'il demande des pièces complémentaires, conformément à l'article L 213-2 du code de l'urbanisme." },
      { type: "p", text: "Le dossier villeurbannais de 2022 en donne la mesure exacte, dates à l'appui : DIA reçue en mairie le **30 mars 2022**, demande de pièces complémentaires le 25 avril, pièces reçues par la Métropole le **22 juillet**, arrêté de préemption le **1er août 2022**. Soit **quatre mois** entre le dépôt et la décision, au lieu des deux mois annoncés partout. Le titulaire avait en outre demandé à visiter les lieux, visite effectuée le 20 mai." },
      { type: "p", text: "📌 **Conséquence pratique, et elle vaut pour tout compromis signé à Villeurbanne : ne promettez pas une date d'acte authentique à deux mois du dépôt de la DIA.** La condition suspensive de non-exercice du droit de préemption doit laisser de la marge, et le compromis doit prévoir ce qui se passe si le délai s'allonge. C'est une clause à voir avec le notaire dès la rédaction, pas une fois le délai dépassé." },
      { type: "p", text: "Un seuil utile à connaître au passage : la direction de l'immobilier de l'État n'est consultée par la collectivité qu'au-delà de **180 000 €** d'acquisition, en application de l'arrêté ministériel du 5 décembre 2016. En dessous, l'étape n'existe pas — c'est le cas dans l'arrêté villeurbannais cité, où l'acquisition se réalisait sous ce seuil." },

      { type: "h2", text: "Que faire si la Métropole préempte à un prix inférieur au vôtre ?" },
      { type: "p", text: "**Vous avez deux mois à compter de la réception de l'offre pour répondre par lettre recommandée avec avis de réception, et deux options seulement : accepter le prix proposé, sans aucune réserve, ou maintenir votre prix et accepter que le juge de l'expropriation le fixe.** Si vous maintenez votre prix, le titulaire doit saisir ce juge dans les quinze jours suivant votre refus." },
      { type: "p", text: "L'écart peut être substantiel. Dans l'arrêté villeurbannais de 2022, le prix de **152 000 €** figurant dans la DIA n'est pas accepté : la Métropole propose **120 000 €**, soit **21 % de moins**. L'arrêté précise les suites réglementaires : en cas d'acceptation sans réserve, le titulaire dispose de **quatre mois pour payer** (article L 213-14 du code de l'urbanisme), et la vente est régularisée par acte authentique." },
      { type: "p", text: "Si le prix passe devant le juge, trois règles encadrent la suite. Le juge **ne tranche que le prix**, jamais la légalité de la décision de préempter. Une fois le prix fixé, vous et le titulaire avez **deux mois** pour accepter ou renoncer à la vente, et le silence de l'une ou l'autre partie pendant ces deux mois vaut acceptation : le transfert de propriété intervient alors automatiquement. Enfin, le titulaire qui choisit d'acheter après fixation judiciaire doit **consigner 15 % du prix** dans les trois mois de la saisine." },
      { type: "p", text: "Dit autrement : la préemption à prix réduit n'est pas une expropriation à laquelle on ne peut rien, mais elle n'est pas non plus une négociation ordinaire. Le délai de réponse est court, la forme est imposée, et le silence vous engage. C'est une situation où l'on consulte le notaire le jour où la notification arrive, pas la semaine suivante." },

      { type: "h2", text: "Combien de temps faut-il, en tout, pour vendre libre un logement loué à Villeurbanne ?" },
      { type: "p", text: "**Comptez au minimum huit mois entre la décision de vendre libre et la remise des clés, et ce n'est pas une moyenne : c'est un plancher.** Six mois de préavis au moins, puis le délai de la déclaration d'intention d'aliéner — deux mois en théorie, davantage si le titulaire demande des pièces —, puis le temps de signer l'acte. Les deux délais ne courent pas en parallèle : le congé vient d'abord, la DIA ensuite, quand l'acheteur et le prix sont arrêtés." },
      {
        type: "table",
        caption: "Vendre libre un logement loué à Villeurbanne : les deux procédures bout à bout",
        source: "Délais légaux : service-public.gouv.fr, fiches F929 (vérifiée le 1er juin 2026) et F16 (vérifiée le 23 décembre 2025). Durée réelle observée : arrêté de la Métropole de Lyon n° 2022-08-01-R-0631 du 1er août 2022.",
        headers: ["Phase", "Durée légale", "Ce qui peut l'allonger"],
        rows: [
          ["Préavis du congé pour vendre (logement vide)", "6 mois minimum, jusqu'à l'échéance du bail", "Une échéance de bail éloignée : le congé ne prend effet qu'à cette date"],
          ["Option du locataire sur l'offre de vente", "Les 2 premiers mois du préavis", "Rien — le délai est ferme"],
          ["Signature si le locataire préempte", "2 mois, ou 4 mois avec prêt", "Le préavis est prolongé jusqu'à la fin de ce délai"],
          ["Déclaration d'intention d'aliéner", "2 mois à compter de la réception en mairie", "Une demande de pièces complémentaires suspend et prolonge le délai (4 mois constatés en 2022)"],
          ["Préemption à prix réduit", "2 mois pour répondre, 15 jours pour saisir le juge", "La fixation judiciaire du prix, puis 2 mois de part et d'autre"],
        ],
      },
      { type: "p", text: "Si vous vendez occupé, en revanche, le congé disparaît du calendrier et il ne reste que la DIA. C'est la différence la plus souvent sous-estimée entre les deux stratégies : elle ne porte pas sur le prix de quelques milliers d'euros, elle porte sur six mois. Notre arbitrage chiffré entre gestion déléguée, vente occupée et vente libre est détaillé sur [la page gestion locative à Villeurbanne](/gestion-locative)." },

      { type: "h2", text: "Un troisième droit de préemption peut-il encore s'ajouter ?" },
      { type: "p", text: "**Oui, dans un cas précis : la première vente d'un logement qui suit la division d'un immeuble en lots.** Le locataire ou l'occupant de bonne foi bénéficie alors d'un droit de préemption propre, fondé sur l'article 10 de la loi n° 75-1351 du 31 décembre 1975, et ce droit est **indépendant** de celui attaché au congé pour vendre." },
      { type: "p", text: "Ce cas est rare mais pas théorique à Villeurbanne, où des immeubles anciens sont régulièrement divisés avant d'être revendus lot par lot. Nous ne détaillons pas ici ses délais : les analyses disponibles sur ce régime sont antérieures aux dernières réformes, et nous ne publions pas une règle de droit que nous n'avons pas pu vérifier sur une source datée. **Si votre immeuble a été divisé ou subdivisé récemment, c'est un point à faire trancher par votre notaire avant de notifier un congé** — le risque étant un droit de préemption oublié, donc une vente fragilisée." },

      { type: "h2", text: "Sources et date de vérification" },
      { type: "p", text: "Les éléments de cette page ont été vérifiés le **1er novembre 2026** en téléchargeant chaque source ce jour-là. Droit du bail : fiche service-public.gouv.fr **F929 « Préavis et formalités du congé donné par le propriétaire (bailleur) », vérifiée le 1er juin 2026** — congé pour vendre, offre de vente, délais d'acceptation et de signature, motifs de contestation, amende du congé frauduleux, seuils du locataire protégé. Préemption urbaine : fiche **F16 « Vente d'un bien immobilier situé dans une zone de préemption », vérifiée le 23 décembre 2025**, qui cite les articles **L 210-1, L 211-1 à L 211-7, L 213-2 et L 213-2-1** du code de l'urbanisme." },
      { type: "p", text: "Les éléments propres à Villeurbanne proviennent des actes de la Métropole de Lyon : la **délibération du Conseil n° 2019-3507 du 13 mai 2019** approuvant la révision du PLU-H et renouvelant l'institution du droit de préemption urbain dans les zones urbaines ou à urbaniser, le PLU-H **opposable aux tiers depuis le 18 juin 2019**, la **délibération n° 2020-0005 du 2 juillet 2020** déléguant au Président l'exercice des droits de préemption, et l'**arrêté n° 2022-08-01-R-0631 du 1er août 2022** publié au recueil des actes administratifs de la Métropole (août 2022), dont sont tirés le déroulé réel de la procédure, les dates, l'écart de prix et le rôle respectif de la Ville et de la Métropole. Les textes qu'il vise sont les articles **L 211-1 et suivants, L 213-2, L 213-4, L 213-14, R 213-10 et R 213-12** du code de l'urbanisme et la **loi n° 2014-58 du 27 janvier 2014** instituant la Métropole de Lyon." },
      { type: "p", text: "Le loyer médian hors charges de 14,60 €/m² et la surface médiane de 62 m² utilisés dans l'arbitrage « vendre libre ou vendre occupé » viennent de nos propres relevés publiés sur [prix immobilier à Villeurbanne](/blog/prix-immobilier-villeurbanne-2026). Cette page expose le droit applicable ; elle ne remplace pas la consultation d'un notaire sur une situation particulière. Si l'une de ces fiches est revue, les règles exposées ici doivent être relues avant d'être reprises : c'est la raison pour laquelle chaque date de vérification est affichée." },
    ],
    faq: [
      {
        q: "Mon locataire est-il prioritaire pour acheter l'appartement qu'il loue ?",
        a: "Seulement si vous lui donnez congé pour vendre le logement libre. Dans ce cas, le congé vaut offre de vente et le locataire est prioritaire sur tous les autres acheteurs. Si vous vendez avec le locataire en place, il n'a aucun droit de préemption : vous pouvez même vendre sans l'en informer et sans lui donner congé, et le bail se poursuit avec l'acquéreur. Source : service-public.gouv.fr, fiche F929, vérifiée le 1er juin 2026.",
      },
      {
        q: "Un locataire en meublé a-t-il un droit de préemption ?",
        a: "Non. En location meublée, la fiche officielle indique expressément que le locataire n'a pas de droit de préemption pour acheter le logement. Le préavis du bailleur est par ailleurs plus court : la lettre de congé doit être reçue au moins trois mois avant l'échéance du bail, contre six mois en logement vide.",
      },
      {
        q: "Combien de temps avant la fin du bail faut-il envoyer un congé pour vendre ?",
        a: "La lettre doit être reçue par le locataire au moins six mois avant la date d'échéance du bail pour un logement vide, trois mois pour un meublé. Une lettre reçue en retard rend le congé invalide. Un congé envoyé très en avance reste valable, mais il prend effet à la date à laquelle il aurait dû être donné. Le délai se compte en mois, week-ends et jours fériés inclus.",
      },
      {
        q: "Peut-on donner un congé pour vendre par e-mail ?",
        a: "Non. Le congé doit parvenir au locataire par lettre recommandée avec accusé de réception, par acte de commissaire de justice, ou par remise en main propre contre émargement ou récépissé signé. Un congé donné par simple courriel n'est pas valable, même si le locataire y répond par retour de mail. Il doit en outre être adressé à tous les signataires du bail.",
      },
      {
        q: "Quel prix faut-il inscrire dans un congé pour vendre ?",
        a: "Le prix réel auquel vous êtes prêt à vendre, car le congé vaut offre de vente à votre locataire. Fixer un prix très élevé pour décourager tout acheteur est précisément la définition du congé pour vendre frauduleux : le propriétaire encourt alors une amende pénale de 6 000 € au maximum, 30 000 € s'il s'agit d'une personne morale, et peut être condamné à des dommages et intérêts envers le locataire.",
      },
      {
        q: "Combien de temps mon locataire a-t-il pour accepter l'offre de vente ?",
        a: "Les deux premiers mois du préavis, par lettre recommandée avec avis de réception, en indiquant s'il demande un prêt immobilier. Il a ensuite deux mois pour signer l'acte à compter de l'envoi de sa réponse, quatre mois s'il demande un prêt, et le préavis est prolongé jusqu'à la fin de ce délai. S'il accepte dans les délais, toute promesse de vente signée entre-temps avec un autre acheteur est annulée.",
      },
      {
        q: "À partir de quels revenus mon locataire est-il protégé contre un congé pour vendre, à Villeurbanne ?",
        a: "Villeurbanne relève de la colonne « autre région », hors Île-de-France : les plafonds sont de 23 403 € pour une personne seule, 31 254 € pour deux personnes, 37 584 € pour trois, 45 374 € pour quatre, 53 376 € pour cinq, 60 156 € pour six et plus, puis 6 710 € de plus par personne supplémentaire. Ces montants portent sur les revenus des douze mois précédant la notification du congé. Beaucoup de pages nationales publient par erreur les plafonds parisiens, plus élevés.",
      },
      {
        q: "Un locataire protégé empêche-t-il totalement la vente ?",
        a: "Il empêche le congé, pas la vente. Lorsque le locataire est protégé, le bail se renouvelle automatiquement à l'échéance et le congé pour vendre est contestable ; vous pouvez en revanche vendre le logement occupé, bail en cours. Trois situations de locataire ouvrent cette protection : plus de 65 ans et revenus sous les plafonds, moins de 65 ans avec une personne de plus de 65 ans à charge et revenus du logement sous les plafonds, ou perception d'une allocation de présence parentale avec des revenus sous les plafonds. Dans les deux premières, la protection tombe si vous avez vous-même plus de 65 ans à l'échéance du bail, si vos revenus sont sous les mêmes plafonds, ou si vous signalez au locataire pendant le préavis une solution de relogement correspondant à ses besoins et située à proximité ; dans la troisième, seule l'offre de relogement la lève.",
      },
      {
        q: "Qui exerce le droit de préemption urbain à Villeurbanne, la Ville ou la Métropole ?",
        a: "La Métropole de Lyon. Le droit de préemption urbain a été institué sur les zones urbaines ou à urbaniser du PLU-H par la délibération du Conseil de la Métropole n° 2019-3507 du 13 mai 2019, et les décisions sont prises par arrêté du Président de la Métropole. La déclaration d'intention d'aliéner se dépose néanmoins à la mairie de Villeurbanne. Quand un bien intéresse la Ville, celle-ci demande à la Métropole de préempter et s'engage à lui racheter le bien.",
      },
      {
        q: "Qui doit signer la déclaration d'intention d'aliéner ?",
        a: "Le propriétaire, et lui seul : une DIA signée par l'acquéreur, par l'agent immobilier ou par un tiers n'est pas valable. Elle se fait sur le formulaire Cerfa n° 10072*04 et s'adresse à la mairie de la commune où se situe le bien. En pratique, le notaire la rédige et la dépose sur mandat du propriétaire, ce qui ne change pas le fait que la déclaration reste celle du propriétaire.",
      },
      {
        q: "La mairie a-t-elle vraiment deux mois seulement pour se prononcer ?",
        a: "Non, pas toujours. Le délai est bien de deux mois à compter de la réception de la déclaration, et le silence vaut renonciation tacite, mais il est suspendu et prolongé lorsque le titulaire demande des pièces complémentaires (article L 213-2 du code de l'urbanisme). Sur un dossier villeurbannais de 2022, la DIA reçue en mairie le 30 mars a donné lieu à un arrêté de préemption le 1er août, soit quatre mois. Un compromis ne doit donc pas promettre une date d'acte à deux mois du dépôt de la DIA.",
      },
      {
        q: "Que se passe-t-il si je vends sans avoir déposé de déclaration d'intention d'aliéner ?",
        a: "La collectivité peut demander l'annulation de la vente pendant cinq ans à partir de la publication de l'acte de vente, qu'il s'agisse d'une absence de déclaration ou d'une déclaration incomplète. Particularité : ni le vendeur ni l'acquéreur privé ne peuvent invoquer eux-mêmes cette irrégularité — elle n'appartient qu'à la collectivité.",
      },
      {
        q: "La Métropole peut-elle préempter à un prix inférieur à mon prix de vente ?",
        a: "Oui. Elle notifie alors une offre à un prix inférieur, et vous avez deux mois à compter de la réception pour répondre par lettre recommandée : soit accepter ce prix sans aucune réserve, soit maintenir votre prix et accepter que le juge de l'expropriation le fixe, le titulaire devant alors le saisir dans les quinze jours. Sur le dossier villeurbannais de 2022, l'offre était de 120 000 € contre 152 000 € déclarés, soit 21 % de moins. Le juge ne tranche que le prix, pas la légalité de la préemption.",
      },
      {
        q: "Combien de temps faut-il, au total, pour vendre libre un logement loué à Villeurbanne ?",
        a: "Au minimum huit mois entre la décision et la remise des clés, et c'est un plancher. Six mois de préavis au moins, puis au moins deux mois pour la déclaration d'intention d'aliéner, puis le temps de signer l'acte. Les deux délais ne se superposent pas : le congé d'abord, la DIA ensuite, une fois l'acheteur et le prix arrêtés. Si vous vendez occupé, le congé disparaît du calendrier et il ne reste que la DIA.",
      },
    ],
  },
  {
    slug: "vendre-en-viager-villeurbanne",
    title: "Vendre en viager à Villeurbanne : décote, rente et clauses qui protègent le vendeur",
    metaDescription:
      "Le barème officiel de l'article 669 du CGI appliqué aux prix réellement signés à Villeurbanne, la part de la rente qui est vraiment imposée, qui paie la taxe foncière en viager occupé, et pourquoi la règle des 20 jours ne met pas la vente à l'abri.",
    h1: "Vendre en viager à Villeurbanne : ce que vous gardez, ce que vous touchez, ce qui vous protège",
    excerpt:
      "Vendre en viager, c'est céder la propriété aujourd'hui contre un bouquet et une rente à vie, en gardant le droit d'habiter. Trois chiffres décident de tout : le barème de l'article 669 du CGI, qui fixe la valeur fiscale de ce que vous conservez (30 % de la valeur du logement entre 71 et 80 ans), la part de la rente réellement imposée (30 % seulement après 69 ans), et la répartition des charges, où la taxe foncière revient au vendeur occupant à défaut de clause contraire. Appliqué au prix médian d'un T3 villeurbannais signé en 2025 (226 250 €), le droit d'usage et d'habitation d'un vendeur de 75 ans pèse 40 725 € de valeur fiscale. Et la règle des 20 jours de l'article 1975 du code civil ne met pas la vente à l'abri : la Cour de cassation l'annule pour absence d'aléa bien au-delà.",
    date: "2026-11-03",
    internalHref: "/vendre",
    internalLabel: "Faire estimer mon appartement avant un viager",
    blocks: [
      { type: "p", text: "**Vendre en viager, c'est vendre la propriété de votre logement aujourd'hui contre un capital versé comptant — le bouquet — et une rente payée jusqu'à votre décès, tout en gardant le plus souvent le droit d'y habiter.** L'acheteur devient propriétaire à la signature. Vous, vous restez chez vous et vous touchez une rente à vie. C'est la seule vente immobilière dont le prix total n'est pas connu le jour de l'acte, puisqu'il dépend de votre longévité." },
      { type: "p", text: "Cette page expose ce que disent les sources officielles au 3 novembre 2026 : la fiche service-public.gouv.fr **F2762 « Achat ou vente en viager : quelles sont les règles ? », vérifiée le 18 août 2025**, le **barème de l'article 669, I du code général des impôts**, les **articles 1968 à 1983 du code civil** sur le contrat de rente viagère, et la **réponse ministérielle du 7 juin 2016** qui tranche la répartition des charges. Elle applique ensuite ce barème aux prix d'appartements réellement signés à Villeurbanne en 2025, parce que c'est la seule façon de passer d'un pourcentage à un montant." },
      { type: "p", text: "⚠️ **Deux avertissements avant d'entrer dans les chiffres.** Le premier : aucun des pourcentages de cette page n'est un prix de vente — ce sont des valeurs **fiscales**, et la différence est expliquée plus bas, parce qu'elle est à l'origine de presque tous les malentendus sur le viager. Le second : un viager est un acte notarié, et les clauses qui protègent le vendeur ne sont pas dans la loi, elles sont dans l'acte. Cette page vous dit lesquelles exiger." },

      { type: "h2", text: "Comment fonctionne une vente en viager, concrètement ?" },
      { type: "p", text: "**Vous vendez votre logement à un acheteur qui vous verse une rente viagère périodique — mensuelle, trimestrielle ou annuelle — jusqu'à votre décès, le plus souvent accompagnée d'une somme payée comptant à la signature, le bouquet.** L'acheteur s'appelle le débirentier, vous êtes le crédirentier. À votre décès, le viager cesse et l'acheteur entre en possession du bien sans aucune démarche à accomplir." },
      { type: "p", text: "Comme toute vente immobilière, le viager passe obligatoirement par un acte authentique établi par un notaire. La rente peut être versée à une seule personne ou à plusieurs : quand deux époux vendent ensemble et que l'un décède, la rente est soit reversée intégralement au survivant — on parle de **rente réversible** — soit réduite proportionnellement, et c'est une **rente réductible**. Ce choix se fait dans l'acte, et il ne se rattrape pas après." },
      { type: "p", text: "🔴 **Le point que presque aucune page ne met en avant : votre décès doit être imprévisible.** L'acheteur ne doit pas avoir eu connaissance d'une maladie dont vous étiez atteint au moment de la signature. Si vous décédez dans les 20 jours qui suivent l'acte, de la maladie dont vous souffriez, la vente n'est pas valable et vos héritiers peuvent en demander l'annulation devant le tribunal. La fin de cette page explique pourquoi ce délai de 20 jours est beaucoup moins protecteur qu'il n'y paraît." },

      { type: "h2", text: "Viager occupé ou viager libre : laquelle des deux formules choisir ?" },
      { type: "p", text: "**En viager occupé, vous conservez jusqu'à votre décès l'usufruit ou un droit d'usage du logement : vous restez chez vous. En viager libre, l'acheteur dispose du bien dès la signature et peut l'occuper ou le louer immédiatement.** Le viager occupé est de loin le cas le plus courant, parce que c'est précisément ce que cherche un vendeur âgé : de l'argent sans déménager." },
      { type: "p", text: "🟢 **Et dans le viager occupé, il existe deux droits différents qu'il ne faut surtout pas confondre, parce qu'ils ne donnent pas les mêmes pouvoirs.** L'**usufruit** vous permet d'habiter le logement **ou de le louer et d'en percevoir les loyers**. Le **droit d'usage et d'habitation** ne vous ouvre que l'usage personnel : vous y habitez, vous ne pouvez pas le louer. C'est une différence de valeur, et aussi une différence de sécurité si votre santé vous conduit un jour en établissement : avec un usufruit, vous pouvez louer le logement que vous n'occupez plus et garder ce revenu en plus de la rente." },
      { type: "p", text: "Cette distinction a une seconde conséquence, fiscale, traitée plus bas : elle change le nom qui figure sur l'avis de taxe foncière. Elle mérite donc d'être tranchée avec le notaire **avant** de fixer le prix, et pas après." },

      { type: "h2", text: "Combien vaut ce que vous gardez ? Le barème officiel, chiffré sur les prix de Villeurbanne" },
      { type: "p", text: "**La valeur de ce que vous conservez dépend de votre âge, et elle est fixée par un barème légal : l'article 669, I du code général des impôts. Entre 71 et 80 ans, l'usufruit vaut 30 % de la valeur du logement et la nue-propriété 70 %.** Ce barème sert à la liquidation des droits d'enregistrement et de la taxe de publicité foncière : c'est lui que le notaire applique pour calculer l'assiette des droits." },
      {
        type: "table",
        caption: "Barème légal de répartition entre usufruit et nue-propriété, selon l'âge du vendeur",
        source: "Article 669, I du code général des impôts, reproduit par le BOFiP BOI-ENR-DMTG-10-40-10-50 § 30 (version du 23 décembre 2013, toujours en vigueur). Relevé du 3 novembre 2026.",
        headers: ["Âge du vendeur", "Valeur de l'usufruit", "Valeur de la nue-propriété"],
        rows: [
          ["Moins de 21 ans révolus", "90 %", "10 %"],
          ["Moins de 31 ans révolus", "80 %", "20 %"],
          ["Moins de 41 ans révolus", "70 %", "30 %"],
          ["Moins de 51 ans révolus", "60 %", "40 %"],
          ["Moins de 61 ans révolus", "50 %", "50 %"],
          ["Moins de 71 ans révolus", "40 %", "60 %"],
          ["Moins de 81 ans révolus", "30 %", "70 %"],
          ["Moins de 91 ans révolus", "20 %", "80 %"],
          ["Plus de 91 ans révolus", "10 %", "90 %"],
        ],
      },
      { type: "p", text: "📌 **Pour un droit d'usage et d'habitation, le repère chiffré est différent : il vaut 60 % de la valeur de l'usufruit.** Cette règle est écrite à l'article 762 bis du code général des impôts. ⚠️ **Mais elle est écrite pour les mutations à titre gratuit — donations et successions — pas pour une vente.** Dans un viager, qui est une vente, elle n'est donc pas une règle opposable : c'est un repère, et un repère utile, parce que c'est le seul chiffre officiel qui existe pour ce droit. Le prix réel, lui, se négocie et se fixe dans l'acte." },
      { type: "p", text: "Appliqué aux prix d'appartements réellement signés à Villeurbanne en 2025, ce barème cesse d'être abstrait. Le prix médian d'un appartement villeurbannais est de **195 000 €** toutes typologies confondues, et de **226 250 €** pour un T3 — les médianes complètes, quartier par quartier, sont dans [notre relevé des prix villeurbannais](/blog/prix-immobilier-villeurbanne-2026)." },
      {
        type: "table",
        caption: "Valeur fiscale de ce que le vendeur conserve, selon son âge, au prix médian villeurbannais et au prix médian d'un T3",
        source: "Barème de l'article 669, I du CGI appliqué aux médianes de la base DVF (demandes de valeurs foncières), Etalab / data.gouv.fr — ventes d'appartements enregistrées en 2025 sur la commune de Villeurbanne (69266).",
        headers: ["Âge du vendeur", "Usufruit conservé (195 000 €)", "Usufruit conservé (T3, 226 250 €)", "Droit d'usage et d'habitation (195 000 €)", "Droit d'usage et d'habitation (T3, 226 250 €)"],
        rows: [
          ["61 à 70 ans (usufruit 40 %)", "78 000 €", "90 500 €", "46 800 €", "54 300 €"],
          ["71 à 80 ans (usufruit 30 %)", "58 500 €", "67 875 €", "35 100 €", "40 725 €"],
          ["81 à 90 ans (usufruit 20 %)", "39 000 €", "45 250 €", "23 400 €", "27 150 €"],
          ["91 ans et plus (usufruit 10 %)", "19 500 €", "22 625 €", "11 700 €", "13 575 €"],
        ],
      },
      { type: "p", text: "Lecture de la ligne la plus courante : un vendeur de **75 ans** qui cède un T3 villeurbannais au prix médian conserve un usufruit de **67 875 €** de valeur fiscale s'il se réserve l'usufruit, ou un droit d'usage et d'habitation de **40 725 €** s'il ne garde que le droit d'y vivre. Le reste — 158 375 € dans le premier cas, 185 525 € dans le second — est la part qu'il transmet, et c'est sur elle que le prix du viager se construit." },

      { type: "h2", text: "Ce barème donne-t-il le prix de vente de mon viager ?" },
      { type: "p", text: "**Non, et c'est le malentendu le plus répandu sur le viager.** Le barème de l'article 669 est un barème **fiscal** : il sert à liquider des droits, il ne fixe pas un prix. Le prix d'un viager se calcule autrement, à partir de votre âge et de votre espérance de vie, de la valeur du bien, du montant du bouquet et du loyer que le logement rapporterait s'il était loué." },
      { type: "p", text: "La fiche officielle est explicite sur ce point : **c'est le notaire qui calcule le montant de la rente, en fonction de barèmes** que l'on consulte auprès d'une compagnie d'assurance ou d'un notaire. Ces barèmes économiques ne figurent pas au code général des impôts et ne sont pas publics : aucune page web, celle-ci comprise, ne peut vous donner le montant de votre rente." },
      { type: "p", text: "🟢 **Ce que vous pouvez établir vous-même, en revanche, c'est la valeur du bien en pleine propriété — et c'est le point de départ de tout le calcul.** Sans elle, aucune des trois autres variables ne sert à rien, et c'est la seule que vous pouvez vérifier avant d'entrer chez un notaire. [Faites estimer votre appartement](/estimation) et comparez le résultat aux médianes de votre quartier : un viager se négocie sur cette base, pas sur une offre reçue par courrier." },

      { type: "h2", text: "Le bouquet est-il obligatoire, et combien représente-t-il ?" },
      { type: "p", text: "**Non, le bouquet n'est pas obligatoire : le vendeur et l'acheteur peuvent convenir qu'il n'y aura qu'une rente. Quand il existe, la fiche officielle indique qu'il représente en général 30 % de la valeur totale du bien.** Son montant est librement fixé, et il joue en sens inverse de la rente : plus le bouquet est élevé, plus la rente est faible." },
      { type: "p", text: "Au prix médian d'un appartement villeurbannais, 195 000 €, un bouquet de cet ordre représente environ **58 500 €** versés le jour de l'acte. C'est l'arbitrage central d'un viager et il ne se refait pas : un bouquet élevé sécurise un capital immédiat, une rente élevée sécurise un revenu durable. Le choix dépend de ce que vous avez à financer maintenant — des travaux, une aide à un enfant, une entrée en résidence services — et de ce dont vous avez besoin chaque mois." },

      { type: "h2", text: "La rente viagère est-elle imposable, et sur quelle part ?" },
      { type: "p", text: "**Oui, les rentes viagères sont soumises à l'impôt sur le revenu, mais une partie seulement est imposée : après 69 ans au premier versement, seuls 30 % de la rente entrent dans votre revenu imposable.** La part imposée dépend de votre âge au moment du premier versement, et elle est figée à cette date : elle ne change plus ensuite." },
      {
        type: "table",
        caption: "Part de la rente viagère effectivement imposée, selon l'âge du vendeur au premier versement",
        source: "service-public.gouv.fr, fiche F2762 « Achat ou vente en viager : quelles sont les règles ? », vérifiée le 18 août 2025. Relevé du 3 novembre 2026.",
        headers: ["Âge au premier versement de la rente", "Part imposée", "Part non imposée"],
        rows: [
          ["Moins de 50 ans", "70 %", "30 %"],
          ["De 50 à 59 ans", "50 %", "50 %"],
          ["De 60 à 69 ans", "40 %", "60 %"],
          ["Plus de 69 ans", "30 %", "70 %"],
        ],
      },
      { type: "p", text: "⚠️ **L'âge retenu est celui du premier versement, et il n'est jamais révisé.** Un vendeur qui signe à 69 ans voit 40 % de sa rente imposée pour toute la durée du viager ; le même vendeur qui signe quelques mois plus tard, après son soixante-dixième anniversaire, n'en voit imposer que 30 %. Sur une rente servie pendant quinze ou vingt ans, l'écart n'est pas anecdotique — et c'est l'un des rares éléments de calendrier qui joue franchement en faveur du vendeur." },

      { type: "h2", text: "Le bouquet est-il imposé lui aussi ?" },
      { type: "p", text: "**Non, le bouquet n'est pas considéré comme un revenu. Il relève du régime de la plus-value immobilière, et il en est exonéré lorsque le logement vendu en viager est votre résidence principale.** Le cas le plus fréquent — un propriétaire âgé qui vend le logement qu'il habite — est donc celui où le bouquet n'est pas imposé du tout." },
      { type: "p", text: "Hors résidence principale, c'est le régime général de la plus-value qui s'applique, avec ses taux, ses abattements pour durée de détention et ses forfaits : le détail, avec les deux points que les autres sources tranchent mal en 2026, est sur [notre page consacrée au calcul de la plus-value](/blog/plus-value-immobiliere-calcul). 🟢 **Et un fait local vaut d'être rappelé ici : le prix médian au m² villeurbannais est inférieur de 10,4 % à son niveau de 2022.** Un bien acheté en 2022 et vendu aujourd'hui au prix médian ne dégage donc aucune plus-value imposable, viager ou pas." },

      { type: "h2", text: "Qui paie la taxe foncière dans un viager occupé ?" },
      { type: "p", text: "**À défaut de clause contraire dans l'acte, c'est le vendeur occupant qui paie la taxe foncière et la taxe d'enlèvement des ordures ménagères.** Aucune règle impérative n'impose cette répartition : le contrat peut en décider autrement. Mais s'il est muet, ce sont les règles de l'usufruit qui s'appliquent, et l'article 608 du code civil met à la charge de l'usufruitier « toutes les charges annuelles de l'héritage »." },
      { type: "p", text: "📌 **C'est la question sur laquelle les sources se contredisent le plus, et la contradiction a une explication simple : deux questions différentes y sont mélangées.** La première est de savoir **au nom de qui** l'impôt est établi : l'article 1400 du code général des impôts impose la propriété au nom du propriétaire actuel, mais prévoit expressément que, lorsque l'immeuble est grevé d'usufruit, la taxe est établie **au nom de l'usufruitier**. La seconde est de savoir **qui en supporte la charge** entre les parties, et c'est la réponse ministérielle du 7 juin 2016 qui y répond : le vendeur, sauf convention contraire." },
      { type: "p", text: "🟢 **La conséquence pratique découle directement de la distinction expliquée plus haut.** Si vous vous réservez l'**usufruit**, l'avis de taxe foncière arrive à votre nom : vous êtes le redevable légal. Si vous ne gardez qu'un **droit d'usage et d'habitation**, vous n'êtes pas usufruitier : l'avis part au nom de l'acheteur, propriétaire, et c'est alors la clause de l'acte qui décide si la charge vous est refacturée ou non. Deux viagers occupés identiques en apparence, deux circuits de paiement différents." },
      { type: "p", text: "La réponse ministérielle qui fixe ce principe émane du ministère de la Justice, répond à la question écrite n° 78392 et a été publiée au Journal officiel de l'Assemblée nationale du 7 juin 2016. Elle s'appuie sur deux arrêts de la première chambre civile de la Cour de cassation, du 3 juin 1997 et du 1er décembre 2011. Elle ne traite ni des réparations ni des conditions d'occupation : c'est l'objet de la section suivante." },

      { type: "h2", text: "Qui paie les travaux : le vendeur ou l'acheteur ?" },
      { type: "p", text: "**En viager occupé et en l'absence de précision dans l'acte, le vendeur paie l'entretien courant, les réparations et les factures d'énergie ; l'acheteur paie les grosses réparations. En viager libre, tout est à la charge de l'acheteur, sans exception.** La répartition des frais d'entretien et des réparations est en principe définie dans l'acte de vente : c'est seulement à défaut de clause que cette règle par défaut s'applique." },
      { type: "p", text: "🟢 **Et les « grosses réparations » ne sont pas une notion floue : elles sont énumérées.** Il s'agit des gros murs, des voûtes, du rétablissement des poutres et des couvertures entières, ainsi que de la réparation d'une digue, d'un mur de soutènement ou d'une clôture en entier. Tout le reste — peinture, plomberie, remplacement d'un ballon d'eau chaude, entretien courant — reste à la charge du vendeur occupant." },
      {
        type: "table",
        caption: "Qui paie quoi, à défaut de clause contraire dans l'acte",
        source: "service-public.gouv.fr, fiche F2762, vérifiée le 18 août 2025, et code civil, articles 605 et 606. Relevé du 3 novembre 2026.",
        headers: ["Poste", "Viager occupé", "Viager libre"],
        rows: [
          ["Entretien courant et réparations", "Vendeur", "Acheteur"],
          ["Grosses réparations (gros murs, voûtes, poutres, couvertures entières)", "Acheteur", "Acheteur"],
          ["Factures d'énergie", "Vendeur", "Acheteur"],
          ["Taxe foncière", "Vendeur", "Acheteur"],
          ["Taxe d'enlèvement des ordures ménagères", "Vendeur", "Acheteur"],
        ],
      },
      { type: "p", text: "⚠️ **En copropriété, cette ligne de partage croise une autre répartition : celle des charges courantes et des travaux votés en assemblée générale.** Les deux ne se recouvrent pas exactement, et un acte qui ne le précise pas laisse place à la discussion au premier ravalement. Le détail de ce qui se paie dans une copropriété villeurbannaise est sur [notre page consacrée aux charges de copropriété](/blog/charges-copropriete) : c'est à relire avant de signer, pas après le premier appel de fonds." },

      { type: "h2", text: "Que se passe-t-il si l'acheteur arrête de payer la rente ?" },
      { type: "p", text: "**Sans clause particulière dans l'acte, le simple défaut de paiement de la rente ne vous permet PAS de reprendre votre logement.** L'article 1978 du code civil est formel : le défaut de paiement des arrérages n'autorise pas à exiger le remboursement du capital. Votre recours, par défaut, est de faire saisir et vendre les biens de l'acheteur — pas de récupérer le bien vendu." },
      { type: "p", text: "🔴 **C'est la raison pour laquelle deux clauses doivent figurer dans l'acte, et c'est au vendeur de les exiger.** La **clause résolutoire** vous autorise à reprendre votre bien si plusieurs rentes ne sont plus versées. La **clause pénale** vous donne le droit de conserver le bouquet déjà versé en cas de résiliation de la vente. Aucune des deux n'est automatique : elles s'écrivent, ou elles n'existent pas." },
      { type: "p", text: "Le code civil ouvre un troisième recours, distinct des deux précédents : l'article 1977 permet au vendeur de demander la résiliation du contrat si l'acheteur **ne lui donne pas les sûretés stipulées** pour son exécution. Ce levier joue en amont du premier impayé, puisqu'il porte sur les garanties promises et non sur les versements." },

      { type: "h2", text: "La rente peut-elle être revalorisée avec le temps ?" },
      { type: "p", text: "**Oui, mais seulement si une clause d'indexation est inscrite dans l'acte de vente.** Cette clause permet la révision automatique du montant de la rente, par exemple en suivant l'indice des prix à la consommation publié par l'Insee. Sans elle, votre rente reste nominalement identique pendant toute la durée du viager." },
      { type: "p", text: "C'est, avec la clause résolutoire, la clause dont l'absence coûte le plus cher au vendeur, et pour une raison arithmétique : un viager dure souvent quinze à vingt-cinq ans. Une rente non indexée perd sur une telle durée une part substantielle de son pouvoir d'achat, alors que les charges que vous continuez d'assumer en viager occupé — énergie, entretien, taxe foncière — suivent, elles, l'inflation." },

      { type: "h2", text: "L'acheteur peut-il se libérer en remboursant le capital d'un coup ?" },
      { type: "p", text: "**Non. L'article 1979 du code civil l'interdit : le débiteur de la rente ne peut pas se libérer du paiement en offrant de rembourser le capital.** Il doit servir la rente pendant toute la vie de la personne sur la tête de laquelle elle a été constituée, quelle que soit la durée de cette vie." },
      { type: "p", text: "C'est la protection la plus solide du vendeur, et elle n'a pas besoin d'être stipulée : elle résulte de la loi. Elle a son symétrique, moins souvent cité : l'article 1983 prévoit que le crédirentier ne peut réclamer les arrérages qu'en justifiant de son existence. En pratique, l'acheteur ou son notaire peut demander un certificat de vie, et un vendeur qui ne répond pas à cette demande expose le versement de sa rente à une suspension légitime." },

      { type: "h2", text: "La règle des 20 jours met-elle vraiment la vente à l'abri d'une annulation ?" },
      { type: "p", text: "**Non, et c'est le point que presque toutes les pages consacrées au viager présentent de travers.** L'article 1975 du code civil prive d'effet la vente si le vendeur meurt, de la maladie dont il était atteint, dans les vingt jours de l'acte. Mais la Cour de cassation juge de longue date que cet article **n'interdit pas** d'annuler une vente en viager pour absence d'aléa sur le fondement du droit commun des contrats, **même lorsque le décès survient bien plus de vingt jours après la vente**." },
      { type: "p", text: "🔴 **Et le critère retenu est plus large qu'on ne le croit : il n'est pas nécessaire que le vendeur soit mort de la maladie dont il souffrait à la signature.** Il suffit que l'acheteur ait eu connaissance de la gravité de l'état de santé du vendeur. Dans l'affaire jugée le 16 avril 1996 par la première chambre civile, l'acheteur était le médecin traitant de la venderesse, qui avait subi plusieurs interventions et suivait une chimiothérapie à l'époque de la vente : le contrat a été jugé dépourvu d'aléa, donc privé de cause, et annulé. Un arrêt du 2 mars 1977 avait déjà annulé une vente consentie à un familier du vendeur qui savait, le jour de l'acte, que la mort était imminente." },
      { type: "p", text: "🟢 **La conséquence pratique est la même pour les deux parties, et elle est rassurante plutôt qu'inquiétante : le viager n'est fragile que là où il n'y a pas d'aléa réel.** Un vendeur en bonne santé au moment de l'acte, un acheteur sans lien particulier avec lui, un prix et une rente cohérents avec la valeur du bien : les trois conditions réunies, le délai de vingt jours n'est plus un sujet. C'est quand l'une manque que la vente devient contestable, et le passage du vingt-et-unième jour n'y change rien." },

      { type: "h2", text: "Le viager est-il adapté à un appartement villeurbannais ?" },
      { type: "p", text: "**Il l'est surtout pour un logement que vous occupez et que vous ne voulez pas quitter, dans un secteur où la revente ne fait pas de doute.** Un acheteur en viager achète une espérance : il accepte un prix étalé et incertain parce qu'il croit à la valeur du bien à terme. Il regarde donc la liquidité du quartier au moins autant que le prix au mètre carré." },
      { type: "p", text: "À Villeurbanne, le volume de ventes d'appartements n'est pas uniforme d'un quartier à l'autre, et c'est cette donnée, plus que la médiane, qui compte pour un viager. Gratte-Ciel – Dedieu – Charmettes a enregistré **655 ventes exploitables en 2025** à une médiane de **3 846 €/m²**, Charpennes – Tonkin **200** à **3 524 €/m²**, et Cyprian – Les Brosses **53** seulement à **2 738 €/m²**. Un viager se monte plus facilement là où le marché est profond : un acheteur qui s'engage sur vingt ans veut un bien qui se revendra sans décote de liquidité." },
      { type: "p", text: "📌 **Et la profondeur du marché n'est pas le seul critère : la tenue de la valeur compte autant, parce qu'un viager se juge sur vingt ans et non sur l'année en cours.** Sur ce terrain, c'est **Cusset – Bonnevay qui a le mieux résisté après Ferrandière** : **−5,8 % depuis 2022**, contre −10,4 % pour la commune entière, avec 213 ventes en 2025, soit un peu plus que Charpennes – Tonkin. Le détail du secteur est sur notre page [agence immobilière à Cusset](/agence-immobiliere-cusset)." },
      { type: "p", text: "⚠️ **Et un viager n'est pas la seule façon de mobiliser la valeur d'un logement que l'on habite.** Si votre objectif est de transmettre à vos enfants plutôt que d'encaisser, c'est le démembrement qui est l'outil, pas la vente — le sujet est traité sous l'angle de la succession dans [notre page sur la vente d'un bien en indivision](/blog/vendre-bien-indivision-succession-villeurbanne). Si votre objectif est un capital immédiat, une vente classique le donne en une fois, et [notre barème d'honoraires](/honoraires) vous dit exactement ce qu'il en reste." },
      { type: "p", text: "Préparer une vente en viager à Villeurbanne, point par point, avant de rencontrer le moindre acheteur :" },
      {
        type: "steps",
        name: "Préparer une vente en viager à Villeurbanne",
        items: [
          { name: "Faites établir la valeur du bien en pleine propriété", text: "C'est la seule des quatre variables du calcul que vous pouvez vérifier seul, et toutes les autres en dépendent. Comparez le résultat aux médianes réellement signées dans votre quartier avant d'écouter la moindre proposition." },
          { name: "Tranchez entre usufruit réservé et droit d'usage et d'habitation", text: "L'usufruit vous permet de louer le logement si vous ne l'occupez plus ; le droit d'usage et d'habitation ne le permet pas. Ce choix change la valeur de ce que vous gardez et le nom qui figurera sur l'avis de taxe foncière." },
          { name: "Fixez l'arbitrage entre bouquet et rente avant de rencontrer un acheteur", text: "Le bouquet n'est pas obligatoire et représente en général 30 % de la valeur du bien. Plus il est élevé, plus la rente est faible : décidez d'abord ce dont vous avez besoin maintenant et chaque mois, négociez ensuite." },
          { name: "Vérifiez votre âge au premier versement de la rente", text: "La part imposée de la rente est figée à la date du premier versement et ne sera jamais révisée. Passer de 69 à 70 ans fait tomber cette part de 40 % à 30 % pour toute la durée du viager." },
          { name: "Exigez la clause résolutoire et la clause pénale", text: "Sans elles, le défaut de paiement de la rente ne vous permet pas de reprendre le logement : l'article 1978 du code civil ne vous ouvre que la saisie des biens de l'acheteur. La clause résolutoire permet la reprise du bien, la clause pénale la conservation du bouquet." },
          { name: "Exigez la clause d'indexation de la rente", text: "Sans clause, la rente reste nominalement identique pendant quinze à vingt-cinq ans, alors que les charges que vous continuez d'assumer suivent l'inflation. L'indice des prix à la consommation de l'Insee est l'indice le plus courant." },
          { name: "Faites écrire la répartition des charges dans l'acte, poste par poste", text: "À défaut, le vendeur occupant paie entretien, énergie, taxe foncière et taxe d'ordures ménagères, et l'acheteur les seules grosses réparations. En copropriété, faites préciser le sort des travaux votés en assemblée générale." },
          { name: "Vérifiez l'aléa avant de signer, dans l'intérêt des deux parties", text: "Un viager consenti à un proche ou à un soignant au courant d'un état de santé grave est annulable pour absence d'aléa, bien au-delà du délai de vingt jours. Un certificat médical au dossier et un acheteur sans lien avec le vendeur sont la meilleure sécurité pour tout le monde." },
        ],
      },
      { type: "p", text: "Un viager se décide une fois et s'exécute pendant vingt ans. Les clauses énumérées ci-dessus ne coûtent rien à inscrire le jour de l'acte et sont impossibles à ajouter après. Si vous hésitez entre un viager et une vente classique, [faites estimer votre bien](/estimation) : c'est gratuit, cela prend moins de deux minutes, et cela vous donne le seul chiffre que le notaire ne calculera pas pour vous." },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un bouquet dans une vente en viager ?",
        a: "C'est la somme payée comptant à la signature de l'acte de vente, en plus de la rente. Il n'est pas obligatoire : le vendeur et l'acheteur peuvent convenir qu'il n'y aura qu'une rente. Quand il existe, il représente en général 30 % de la valeur totale du bien, soit environ 58 500 € au prix médian d'un appartement villeurbannais. Plus le bouquet est élevé, plus la rente est faible.",
      },
      {
        q: "Combien vaut le droit d'habiter que je conserve en viager occupé ?",
        a: "Le barème de l'article 669, I du code général des impôts fixe la valeur fiscale de l'usufruit selon l'âge : 40 % de la valeur du bien entre 61 et 70 ans, 30 % entre 71 et 80 ans, 20 % entre 81 et 90 ans. Pour un simple droit d'usage et d'habitation, l'article 762 bis retient 60 % de cette valeur d'usufruit, mais il est écrit pour les donations et les successions, pas pour une vente : dans un viager c'est un repère, pas une règle opposable.",
      },
      {
        q: "Le barème fiscal donne-t-il le prix de mon viager ?",
        a: "Non. Le barème de l'article 669 sert à liquider les droits d'enregistrement et la taxe de publicité foncière, pas à fixer un prix. Le montant de la rente est calculé par le notaire à partir de barèmes consultables auprès d'une compagnie d'assurance ou d'un notaire, en fonction de l'âge et de l'espérance de vie du vendeur, de la valeur du bien, du bouquet et du loyer que le logement rapporterait s'il était loué.",
      },
      {
        q: "Quelle part de la rente viagère est imposée ?",
        a: "Une partie seulement de la rente entre dans le revenu imposable, et elle dépend de l'âge du vendeur au premier versement : 70 % avant 50 ans, 50 % de 50 à 59 ans, 40 % de 60 à 69 ans, et 30 % seulement au-delà de 69 ans. Cette part est figée à la date du premier versement et n'est jamais révisée ensuite.",
      },
      {
        q: "Le bouquet est-il imposé ?",
        a: "Non, le bouquet n'est pas considéré comme un revenu. Il relève du régime de la plus-value immobilière, dont il est exonéré lorsque le logement vendu en viager est la résidence principale du vendeur — le cas le plus fréquent. Hors résidence principale, c'est le régime général de la plus-value qui s'applique.",
      },
      {
        q: "Qui paie la taxe foncière dans un viager occupé ?",
        a: "À défaut de clause contraire dans l'acte, c'est le vendeur occupant : aucune règle impérative n'impose de répartition, et à défaut de stipulation ce sont les règles de l'usufruit qui s'appliquent, l'article 608 du code civil mettant à la charge de l'usufruitier toutes les charges annuelles du bien. À ne pas confondre avec le nom qui figure sur l'avis : l'article 1400 du code général des impôts établit la taxe au nom de l'usufruitier quand l'immeuble est grevé d'usufruit, et au nom du propriétaire sinon.",
      },
      {
        q: "Qui paie les grosses réparations en viager occupé ?",
        a: "L'acheteur. Les grosses réparations sont énumérées : gros murs, voûtes, rétablissement des poutres et des couvertures entières, réparation d'une digue, d'un mur de soutènement ou d'une clôture en entier. Tout le reste — entretien courant, réparations, factures d'énergie — reste à la charge du vendeur occupant à défaut de clause contraire. En viager libre, l'acheteur paie tout.",
      },
      {
        q: "Puis-je reprendre mon logement si l'acheteur arrête de payer la rente ?",
        a: "Pas automatiquement. L'article 1978 du code civil prévoit que le seul défaut de paiement des arrérages n'autorise pas à exiger le remboursement du capital : le recours de droit commun est de faire saisir et vendre les biens de l'acheteur. Pour pouvoir reprendre le bien, il faut une clause résolutoire inscrite dans l'acte, complétée par une clause pénale qui permet de conserver le bouquet déjà versé.",
      },
      {
        q: "La rente viagère est-elle revalorisée automatiquement ?",
        a: "Non, seulement si une clause d'indexation figure dans l'acte de vente. Cette clause permet la révision automatique de la rente, le plus souvent sur l'indice des prix à la consommation publié par l'Insee. Sans elle, la rente reste nominalement identique pendant toute la durée du viager, qui dure souvent quinze à vingt-cinq ans.",
      },
      {
        q: "L'acheteur peut-il se libérer en remboursant le capital ?",
        a: "Non. L'article 1979 du code civil interdit au débiteur de la rente de se libérer du paiement en offrant de rembourser le capital : il doit servir la rente pendant toute la vie de la personne sur la tête de laquelle elle a été constituée, quelle que soit la durée de cette vie. En contrepartie, l'article 1983 prévoit que le vendeur ne peut réclamer les arrérages qu'en justifiant de son existence.",
      },
      {
        q: "La vente est-elle annulable si je décède peu après la signature ?",
        a: "Oui, et pas seulement dans les vingt jours. L'article 1975 du code civil prive d'effet la vente si le vendeur meurt, de la maladie dont il était atteint, dans les vingt jours de l'acte. Mais la Cour de cassation juge que cet article n'interdit pas d'annuler une vente en viager pour absence d'aléa sur le fondement du droit commun, même en cas de décès bien plus tardif : il suffit que l'acheteur ait eu connaissance de la gravité de l'état de santé du vendeur (première chambre civile, 16 avril 1996, pourvoi n° 93-19.661, et 2 mars 1977, pourvoi n° 75-14.556).",
      },
      {
        q: "Quelle différence entre réserver l'usufruit et un droit d'usage et d'habitation ?",
        a: "L'usufruit permet au vendeur d'habiter le logement ou de le louer et d'en percevoir les loyers ; le droit d'usage et d'habitation ne permet que l'usage personnel, sans possibilité de louer. La différence se lit dans la valeur de ce que le vendeur conserve, et aussi sur l'avis de taxe foncière, qui est établi au nom de l'usufruitier quand un usufruit existe et au nom de l'acheteur propriétaire quand le vendeur ne garde qu'un droit d'usage.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/**
 * Articles liés : les `n` articles qui SUIVENT l'article courant dans son
 * groupe (même page « argent »), la liste étant triée du plus récent au plus
 * ancien et **parcourue en boucle**.
 *
 * Pourquoi une boucle, et pas « les n plus récents du groupe » (version
 * d'origine) — mesuré sur le HTML rendu en production le 22/09/2026 :
 * ce choix-là ne désignait jamais que les **deux articles les plus récents de
 * chaque groupe**, soit 8 articles sur 26. Les 18 autres ne recevaient de lien
 * d'aucun article frère, et **13 d'entre eux n'avaient, sur tout le site, que
 * la liste `/blog` comme unique page entrante**. Le blog était un entonnoir :
 * tout le monde pointait vers les mêmes 8 pages.
 *
 * Le parcours cyclique donne à chaque article d'un groupe d'au moins 3
 * articles exactement 2 liens entrants et 2 liens sortants — un cycle, pas un
 * entonnoir. Il reste déterministe (aucun aléa, aucune dépendance à la date du
 * jour) : le rendu statique est stable d'un build à l'autre.
 *
 * Groupes au 22/09/2026 : `/vendre` (9), `/acheter` (8), `/estimation` (5),
 * `/gestion-locative` (4) — tous ≥ 3, donc tous les articles sont couverts.
 */
export function getRelatedArticles(slug: string, n = 2): Article[] {
  const current = getArticle(slug);
  if (!current) return [];
  const groupe = getArticlesSorted().filter(
    (a) => a.internalHref === current.internalHref,
  );
  const i = groupe.findIndex((a) => a.slug === slug);
  if (i < 0) return [];
  const suivants: Article[] = [];
  for (let k = 1; k < groupe.length && suivants.length < n; k++) {
    suivants.push(groupe[(i + k) % groupe.length]);
  }
  return suivants;
}

/** Articles triés du plus récent au plus ancien (pour le hub). */
export function getArticlesSorted(): Article[] {
  return [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));
}
