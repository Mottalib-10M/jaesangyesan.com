# jaesangyesan.com — rapport de construction (site n° 19, vague « tous les sites d'abord », 2026-11-26)

Impôts sur le patrimoine, succession, famille — Corée du Sud, coréen + anglais. Port 6519. Commits locaux seulement (aucun remote, aucun push, aucun achat de domaine, aucun déploiement).

## Domaines
Préféré : **jaesangyesan.com** (재산계산). Autres : segeumgyesan.com, sangsokgyesan.com. Détail et vérification : `reports/DOMAINES.md` (repris de la préparation, `check-domaines.sh` du 2026-11-26 ; `new-site.py` a revérifié « vierge, aucune capture Wayback »).

## Pages
53 pages HTML (≤ 100) : accueil + 16 pages de contenu, en ko et en en (34) ; 8 pages de service × 2 (16) ; racine de redirection ; 2 pages `/embed/` ; plus 404.
Les 16 pages (un fichier `src/content/outils/<id>.ts`, deux langues, un outil propre chacune) : 상속세, 증여세, 상속세율, 증여세율, 취득세, 재산세, 양도소득세 (slug `yangdo-sodeukse`), 종합부동산세, 주식 세금, 상속포기, 한정승인, 유류분, 협의이혼 절차, 재산분할, 양육비, 위자료. Accueil : outil d'orientation (événement → page et échéance), 5 boutons.
Menu : 4 rubriques (상속·증여세 · 집·주식 세금 · 상속 절차 · 이혼).

## Contrôles (voir « Résultats » en fin de fichier pour les chiffres du dernier passage)
- `npm run build` : sans erreur ; check-snippets 36 pages indexables conformes.
- `npx vitest run` : 6 fichiers, 102 tests verts (moteur : 13 tests aux bornes et sur le foyer d'exemple).
- `npm run check:statique` : voir « Résultats ».
- Non faits (reportés par le brief) : testeurs naïfs, captures, `check:navigateur` (layout, premier écran, contraste, saisie, nombres), Playwright, Keyword Planner page par page (« non mesuré »), SERP géolocalisé dans Chrome.

## Ce qui a été construit
- `_trame/_cfg-jaesangyesan.com.json` (copie de la préparation), `new-site.py`, `node_modules` en liens durs + `npm install`.
- Le gabarit sorti de `new-site.py` n'a ni `i18n/routes.ts`, ni `nav.ts`, ni `ui.ts`, ni pages de service coréennes : j'ai repris le **code** du modèle beopgyesan.com (lecture seule : `ContentPage.astro`, `guide-types.ts`, `guides.ts`, `helpers.ts`, `today.ts`, `mini-specs.ts`, `minis/_kit.ts`, `minis/_loi.ts`, `formatWon`/`formatMan`, test `citations-hors-resultat`), et réécrit tout le texte (accueil, méthode, à propos, contact, charte éditoriale, widget ; mentions, confidentialité et cookies adaptés au sujet). Aucun lien vers beopgyesan.com, aucune question en commun (check-portefeuille : 0 paragraphe copié, 0 site lié).
- Texte de fond dans `<Fond>` (replié), citations de loi dans `out.sources` (repli « 출처 »), un seul personnage d'exemple (`params.exemple` : famille de Séoul, décès le 2026-09-15, appartement 공시가격 9억 / valeur 12억, 3억 d'épargne, 1억 de dettes) ; les outils dont l'exemple du foyer donnerait 0 (종부세 : 공시가격 20억) ou hors sujet (양육비, 재산분할, 주식) ont des valeurs propres rangées dans `params.exemple.valeurs`, et la mention d'exemple le dit.
- Choix décisifs en boutons sans valeur d'avance (`choisir`) : accueil (événement), 상속포기 (qui renonce), 한정승인 (cas), 유류분 (lien avec le défunt), 위자료 (contre qui). Restent en liste avec valeur d'exemple (avertissement de check-simulateurs, non bloquant) : nombre de logements (양도세, 취득세), nombre de dons (증여세율), 세대생략 (상속세율).
- Icône propre (maison blanche et signe ₩ bleu sur fond rouge et bande bleue) : `public/favicon.svg`, copiée dans `_trame/icones-propres/jaesangyesan.com.svg` ; PNG/ICO par `gen-icons.mjs` ; images OG par `npm run og`.
- Charte : bandeau héros rouge (accent), carte d'outil à filet bleu, titres soulignés de bleu (inverse de beopgyesan.com).

## Paramètres : ce qui est lu sur la source, ce qui reste à relire
Outil de lecture : `reports/sources/loi.py <법령명> <제N조>` (texte servi par law.go.kr `lsInfoR.do`, cache `reports/sources/cache-*.txt`, formules en image lues par leur texte alternatif LaTeX).

**Lu sur law.go.kr le 2026-11-26 (par moi)** : 상증법 시행령 §9 (장례비 500만 / 1 000만 / 봉안 500만) ; 상증법 §21 (일괄공제), §19② (partage du conjoint : 9 mois), §25 (과세최저한 50만), §53 (공제 : 6억 / 5 000만 / 2 000만 / 5 000만 / **1 000만 pour 4촌 혈족·3촌 인척**), §53조의2, §70 (분납 > 1 000만, 2 mois) ; 소득세법 §95② (장특공 exclue pour les biens du §104⑦), §105 (예정신고 2 mois) ; 소득세법 시행령 §160 (formule 고가주택 : × (양도가액 − 12억) / 양도가액, pour la plus-value et pour la 장특공), §167조의10 (중과 배제 jusqu'au 2026-05-09, contrats signés avant et délais 4 / 6 mois) ; 종부세법 §3, §10, §10조의2 (공동명의, demande du 16 au 30 septembre), §16, §20 (분납 > 250만, 6 mois) ; 종부세법 시행령 §2조의4 (60 %), §4조의3 (formule du 재산세 déduit ; logements hérités hors compte) ; 지방세법 §6 19호 (중과기준세율 2 %), §13조의2 (8 % / 12 %), §20 (60 jours), §103조의3 (지방소득세 sur 양도), §111조의2 + 부칙 (특례세율 valable pour les obligations nées jusqu'au 2026-12-28), §114 (1er juin), §115 (juillet / septembre, 20만), §151 (지방교육세 : achat de logement, 중과, 재산세 20 %) ; 지방세법 시행령 §28조의3 (세대), §109 (43 / 44 / 45 % pour 2026 seulement) ; 지방세특례제한법 §36조의3 (생애최초 : 12억, 200만 / 300만, jusqu'au 2028-12-31, **réservé aux nationaux coréens**) ; 농어촌특별세법 §5 (0,15 % KOSPI, 10 % du 취득세 à 2 %, 20 % du 종부세) et 시행령 §4 (서민주택 = 국민주택규모) ; 증권거래세법 시행령 §5 (0,05 / 0,10 / 0,20 %) ; 민법 §§766, 806, 836조의2, 837, 839조의2, 843, 1004조의2, 1005, 1008 (단서 du 2026-03-17), 1008조의2, 1019, 1026, 1030, 1032–1034, 1037, 1038, 1042, 1043, 1112–1118 ; 가족관계등록법 §75 (신고 dans les 3 mois) ; 가사소송수수료규칙 §3 (라류 : 5 000원, par 청구인) ; 가사소송법 §2 (n° 32).
**Lu par la préparation sur law.go.kr le 2026-11-26 (PLAN-PAGES.md), non relu par moi** : barèmes 상증법 §26, 소득세법 §55, §104, 종부세법 §9, 지방세법 §11, §111, §112 ; 상증법 §§13, 18–20, 22–24, 27, 57, 67–69 ; 소득세법 §89, §103, §14, §129 ; 시행령 §154, §157 ; 조특법 §104조의27 ; 민법 §§1000, 1003, 1009 ; 부칙 de la loi 제21454호 (application aux successions ouvertes depuis le 2026-03-17 : bloc replié sur law.go.kr, non relu).

**À relire avant la mise en ligne (non lu sur la source d'origine, ou lu en extrait)** :
1. **양육비** : la grille (11 tranches × 6 âges) a été lue cellule par cellule sur le calculateur officiel de 양육비이행관리원 (`/common/childCost.do`, « 2021년 서울가정법원 양육비산정기준표 »), copie dans `reports/sources/yangyukbi-grille-childsupport-2026-11-26.json`. Le PDF du tribunal n'a pas été lu ; fourchettes min–max et pourcentages de 가산·감산 non lus et **non utilisés** (la page le dit).
2. **송달료** : montant unitaire 5 640원 (avis du tribunal de Daejeon, page en EUC-KR, chiffres lus) ; le nombre de tours pour 상속포기 / 한정승인 n'a pas été lu : l'outil n'affiche que le montant par tour.
3. **Réforme fiscale 2026** : l'historique des lois sur law.go.kr (lu le 26/11) ne montre aucune loi promulguée après le projet (dernières lois : 종부세법 제21224호 du 2025-12-23, 상증법 제21219호 du 2025-12-23, 지방세법 제21308호 du 2025-12-31). L'état en commission et le contenu du projet n'ont **pas** pu être relus sur assembly.go.kr / moef.go.kr (budget WebSearch de la session épuisé) : le site ne cite aucun chiffre du projet et écrit « non promulgué au 26 novembre 2026 ». À refaire le jour de la mise en ligne (vote attendu début décembre).
4. **Tableaux en image sans texte sur law.go.kr** : 지방세법 §92 (barème du 지방소득세 ; le site applique 10 %, cohérent avec les taux fixes lus au §103조의3) et §111조의2 (barème 특례 : valeurs de la préparation).
5. **Jurisprudence et pratique non relues** (connues, à faire relire) : 대법원 2023. 3. 23. 2020그42 (le conjoint hérite seul quand tous les enfants renoncent ; utilisé par l'outil 상속포기) ; point de départ de la prescription du 위자료 entre époux (jour du divorce) ; 사망보험금 = bien propre de l'héritier ; relation commencée après la rupture de fait ; 특별수익 rapportées sans limite de date et évaluées à l'ouverture ; 재산분할 non imposé / 위자료 payé en immobilier = cession ; valeur d'acquisition d'un logement hérité ; 연부연납, 납부유예 ; déclaration des actions étrangères en mai ; évaluation des actions cotées (2 mois avant / après) ; 분할연금 (5 ans) ; deux dates de 확인 en 협의이혼 ; 민법 §174 (mise en demeure : 6 mois) ; liste actuelle des 조정대상지역 (l'outil demande au lecteur).
6. **Approximations du moteur** (dites à l'écran et sur la page méthode) : 재산세 déduit du 종부세 calculé comme pour un seul logement ; 과세표준상한 et 세부담상한 non calculés ; 지역자원시설세 absente ; 배우자공제 = min(reçu, part légale) sans 사전증여 du conjoint ; 증여세 des dons antérieurs supposé au barème actuel ; 지방교육세 / 농특세 après 생애최초 감면 non recalculés ; jours fériés coréens non gérés dans les délais (week-ends reportés au lundi).
7. Chiffres écrits en toutes lettres dans le texte (non tirés des paramètres) : dates de lois (2024-04-25, 2024-09-20, 2026-03-17), « 60 jours », « 2 mois », « 9 mois », « 6 mois », seuils 1 000만 / 50만, exemples chiffrés de FAQ (1천만 원, 400만 원), parts de logement hérité (40 %, 6억 / 3억), numéros 126 / 132 / 1644-6621 (ce dernier lu sur childsupport.or.kr).

## Échéances signalées sur le site
- 양도세 : fin de la suspension du 중과 au 2026-05-09 (alerte de l'outil quand 2 logements ou plus en 조정대상지역 ; section de la page).
- 재산세 : 특례세율 du logement unique valable pour les obligations nées jusqu'au 2026-12-28 → 2027 au barème standard sauf prorogation ; ratio 43–45 % fixé pour 2026 seulement.
- Aucune valeur 2027 : pas de `params-2027.json`.

## Ce qui reste avant la mise en ligne
1. `check:navigateur` + captures + trois testeurs naïfs (phase de test) ; en-tête à 1 024 px à vérifier (4 rubriques courtes).
2. Volume page par page au Keyword Planner ; SERP à refaire dans Chrome géolocalisé.
3. Relecture des points « à relire » ci-dessus, d'abord l'état de la réforme 2026 et le PDF du barème 양육비.
4. Achat du domaine, dépôt, DNS, GA4 / Clarity, Search Console (éditeur).

## Défauts de factory rencontrés
1. **`new-site.py` l. 174–178** : l'icône n'est inscrite dans `_trame/icones-drapeau.txt` que si la config porte `"flag"` ; le `_cfg` de la préparation (comme celui de beopgyesan.com) n'en a pas → **aucune ligne pour jaesangyesan.com dans le registre** (non ajoutée à la main, comme demandé).
2. **Gabarit `_template`** : `astro.config.mjs` importe `./src/i18n/routes.js`, mais le gabarit n'a ni `routes.ts`, ni `nav.ts`, ni `ui.ts`, ni pages de service pour le coréen (`gen-service-pages.py` / `gen-legal-pages.py` ne gèrent pas `ko`) : un site coréen ne se construit qu'en reprenant ces fichiers d'un autre site.
3. **`check-regles.py` l. 57 et 72** : cache partagé relu / réécrit sans écriture atomique → `JSONDecodeError` quand deux agents tournent en même temps (vu une fois, passé au second lancement).
4. **`guide-types.ts` (commentaire `resume`)** dit « ko : ≥ 300 caractères » ; `check-seo.py` compte 120 « mots » = 300 caractères **hors espaces**, et `check-trame.py` l. 324–328 exige des réponses de FAQ de 120 à 280 caractères hors espaces : non documenté, 26 réponses et 2 résumés à rallonger après coup.
5. **Limite de 20 sous-agents et budget WebSearch commun (200)** atteints dès le début : aucune délégation possible, aucune recherche web après la première.
6. **Scratchpad commun** : avant de relire la consigne « dossier de travail à soi », j'ai écrit dans le scratchpad de session `dl/a.pdf`, `dl/b.pdf` (un `dl/b.txt` d'un autre agent existait déjà : son `b.pdf` a pu être écrasé), `j.txt`, `b.txt` et le dossier `loi/`. Tout mon travail est ensuite passé dans `reports/sources/` du site.

## Résultats du dernier passage (commit 7f203b5, 2026-11-26)
`npm run check:statique` : **RC = 0** (journal `reports/logs/jaesangyesan.com-statique-2026-11-26-b.log`).
- check-code : 0 défaut · build : 53 pages + 404 · check-snippets : 36 pages indexables conformes
- vitest : 6 fichiers, 102 tests verts · typo-nbsp : 0 · check-legal : identité complète
- check-seo : 36 pages indexables, 0 à corriger · check-unique : 36 pages, 0 paire trop proche, 0 question recyclée
- check-trame : 53 pages, 0 à corriger · check-liens : 57 pages, 0 cible morte
- check-sources : 80 sources, 0 morte, **2 injoignables** (non bloquant ; le script ne dit pas lesquelles : sans doute l'avis du tribunal de Daejeon et childsupport.or.kr, lents) , 0 bloquée
- check-simulateurs : 34 pages de contenu, 0 sans simulateur, 0 défaut (7 avertissements « liste courte réglée d'avance », voir plus haut)
- check-hreflang : 36 / 36 · check-anglais : 18 pages, 0 sans version anglaise · check-portefeuille : 0 paragraphe copié, 0 site lié (59 comparés)
- check-cookies : 0 · check-droits : 0 · check-regles : 0 règle KO (331 accueils) · check-motcle : 0 / 34
Non lancés : `check:navigateur` (Playwright, reporté), `tsc` (typescript absent des dépendances du site).
Disque en fin de construction : 4,6 Go libres sur /System/Volumes/Data (seuil d'arrêt du brief : 4 Go).

---

# Relecture avant la phase de test (2026-11-26, second passage)

Outils de lecture laissés dans `reports/sources/relecture/` : `../loi.py` (texte en vigueur d'une loi), `hist.py` (historique des versions promulguées), `prec.py` (décision de justice sur law.go.kr), `lire.py` (texte visible d'une page de `dist/`, pour la lecture naïve). Les articles ont été relus sur un téléchargement neuf de law.go.kr (et non sur les caches du premier passage) ; les caches gardés dans `reports/sources/` sont ceux du premier passage, plus cinq lois nouvelles (조세특례제한법, 국민연금법, 헌법재판소법, 관공서의 공휴일에 관한 규정, 국경일에 관한 법률). `loi.py` se lance depuis `reports/sources/`.

## Confirmé sur la source (lu le 2026-11-26)
| Point | Source lue | Ce qui a été lu |
|---|---|---|
| Barème 상속세·증여세 | law.go.kr/법령/상속세및증여세법/제26조 (시행 2026-01-02) | 1억 이하 10 % ; 5억 이하 20 % ; 10억 이하 30 % ; 30억 이하 40 % ; 초과 50 % ; §56 renvoie au §26 |
| 할증 세대생략 | 같은 법 §27, §57 | 30 % ; 40 % si mineur et plus de 20억 |
| 상속공제, 과세가액, 신고 | 같은 법 §13, §18, §19, §20, §21, §22, §23조의2, §24, §47, §53, §53조의2, §67, §68, §69 | 10 ans / 5 ans ; 2억 ; 30억 et minimum 5억 ; 5 000만 par enfant, 1 000만 × années jusqu'à 19 ans, 65 ans ; 5억 ; 20 % (2 000만 à 2억) ; 6억 / 10 ans ; plafond du §24 ; 6억 / 5 000만 / 2 000만 / 1 000만 ; 1억 mariage-naissance ; 6 mois (9 mois à l'étranger) ; 3 mois ; 3 % |
| Barème de l'impôt sur le revenu | 소득세법 §55 (시행 2026-07-01) | 8 tranches de 6 % à 45 % (1 400만, 5 000만, 8 800만, 1,5억, 3억, 5억, 10억) |
| 양도소득세 | 소득세법 §89, §95 (표 1 et 표 2), §103, §104 ; 시행령 §154, §157 | 12억 ; 6 % → 30 % ; 4 % par an × 2, 8 % pour 2 à 3 ans d'habitation ; 250만 ; 70 % / 60 % ; +20 / +30 points ; actions : 20 % / 25 % au-delà de 3억, 30 %, 10 % / 20 % ; 대주주 1 % / 2 % / 4 % ou 50억 |
| Dividendes | 소득세법 §14, §129 ; 조특법 §104조의27 | 2 000만 ; 14 % ; 14 / 20 / 25 / 30 % jusqu'à l'exercice 2028 |
| 종합부동산세 | 종부세법 §8, §9 ; 시행령 §4조의2 | 12억 / 9억 ; 60 %–100 % ; deux barèmes (0,5 % → 2,7 % et → 5 %) ; âge 20 / 30 / 40 % ; durée 20 / 40 / 50 % ; plafond 80 % ; logement hérité : 5 ans, 40 %, 6억 (3억 hors région capitale) |
| 취득세, 재산세 | 지방세법 §11, §111, §111조의2, §112 | 2,8 % succession, 3,5 % donation, 1 % / formule / 3 % ; 0,1 → 0,4 % ; 특례 0,05 → 0,35 % (le tableau, donné « en image » au premier passage, se lit par son texte alternatif) jusqu'au 2026-12-28 ; 도시지역분 0,14 % |
| Droit civil | 민법 §1000, §1003, §1008, §1009, §1019, §1043, §1112–§1118, §839조의2, §766, §806, §843, §836조의2, §174, §4 ; 부칙 des lois 제20432호 et 제21454호 | ordre des héritiers ; +50 % du conjoint ; 유류분 1/2, 1/2, 1/3, 4호 supprimé ; 1 an / 10 ans ; 2 ans ; 3 ans / 10 ans ; 3 mois / 1 mois ; mise en demeure 6 mois ; majorité 19 ans |
| 대법원 2020그42 | law.go.kr/판례/(2020그42) | « 대법원 2023. 3. 23. 자 2020그42 전원합의체 결정 » : « 자녀 전부가 상속을 포기한 경우 … 배우자가 단독상속인이 된다 » |
| 양육비 : les 66 cases | PDF officiel « 2021 양육비산정기준표.pdf » joint à l'avis de 서울가정법원 (slfamily.scourt.go.kr/dcboard/new/DcNewsViewAction.work?seqnum=9654&gubun=41), copie `reports/sources/yangyukbi-2021-seoul-family-court.pdf` | les 11 tranches × 6 âges sont identiques aux paramètres ; revenu avant impôt ; moyenne par enfant d'un foyer de 4 personnes à 2 enfants ; exemple officiel 2 542 000 × 60 % = 1 525 200 |
| Réforme fiscale 2026 | historique law.go.kr (`hist.py`) des 13 lois et décrets du site | aucune loi promulguée après le projet : dernières modifications de fond 상증법 제21219호 (2025-12-23), 소득세법 제21221호 (2025-12-23), 종부세법 제21224호 (2025-12-23), 지방세법 제21308호 (2025-12-31) |
| Divers en dur | 상증법 §63 (2 mois avant / après) ; 소득세법 §110 (mai), §105 (2 mois) ; 국민연금법 §64 (5 ans) ; klac.or.kr (132) ; nts.go.kr (126) | conformes au texte du site |

## Corrigé selon la source
1. **취득세, logement de 6억 à 9억** (`engine/property.ts`) : le taux était arrondi à 4 décimales de pour-cent (7억 → 1,6667 %) ; 지방세법 §11 ① 8호 나목 dit d'arrondir le **taux** à la quatrième décimale (7억 → 1,67 %, soit 11 690 000원 au lieu de 11 666 900원). Test du moteur mis à jour.
2. **Loi civile du 2026-03-17 (제21454호), disposition transitoire** : la 가액 반환 du §1115 ① s'applique bien aux successions ouvertes à partir du 2026-03-17 (부칙 제3조, confirmé) ; mais la 단서 du §1008 s'applique aux successions ouvertes depuis le **2024-04-25** (부칙 제2조) : phrase ajoutée. La 상속권 상실 선고 (§1004조의2) était attribuée à la loi de 2026 : elle vient de la loi du 2024-09-20, en vigueur le **2026-01-01** : corrigé (ko + en).
3. **유류분 des frères et sœurs** : le site écrivait « depuis le 2024-09-20 » ; la décision du 2024-04-25 est une 위헌 simple, qui prive le texte d'effet le jour même (헌법재판소법 §47 ②, lu) ; le 2024-09-20 est la date de la loi qui supprime l'alinéa. Corrigé sur l'accueil, la page et l'outil (ko + en).
4. **상속포기 / 한정승인, dernier jour** : l'outil et le tableau donnaient le 1er janvier 2027 et le 1er mars 2027, jours fériés. `rollWeekend` saute maintenant les fériés à date fixe (관공서의 공휴일에 관한 규정 §2 et 국경일에 관한 법률 §2, lus : 1/1, 3/1, 5/1, 5/5, 6/6, 7/17, 8/15, 10/3, 10/9, 12/25). Fériés lunaires, 대체공휴일 et jours d'élection restent non gérés : dit à l'écran. Deux tests ajoutés.
5. **양육비** : la source des paramètres et de la page est maintenant l'avis du tribunal (et non le calculateur de 양육비이행관리원) ; la phrase sur le parent sans revenu cite le principe écrit dans le barème.

## Retiré ou nuancé (source non lue)
1. **Contenu de la réforme 2026** : « il est rapporté que le projet modifie le 종부세 / le 양도세 » retiré des pages 종합부동산세 et 양도소득세 (ko + en). Le site dit seulement que le projet n'est pas promulgué au 26 novembre 2026. assembly.go.kr n'a pas été lu.
2. **Prescription du 위자료 entre époux** : aucune décision lue ne fixe mot pour mot le point de départ au jour du divorce. Lu : 대법원 1993. 5. 27. 선고 92므143 (law.go.kr/판례/(92므143)) : le droit « 이혼시점에서 확정, 평가 ». L'outil et la page disent maintenant que la loi ne parle que de « 손해와 가해자를 안 날부터 3년 », que le calcul part du jour du divorce d'après cette décision, et de faire vérifier si la date est proche.

## Défauts trouvés à la lecture du HTML, corrigés
- Aucune étape suivante sous le résultat (les 16 outils avaient `cta: ''`) : un lien par outil, posé une fois dans `mini-specs.ts` (`SUITE`).
- Deux listes courtes réglées d'avance étaient des choix décisifs (nombre de logements : 양도세, 취득세 ; l'impôt varie de 1 à 400) : passées en boutons sans valeur d'avance, libellé en question entière. Les deux autres restent des listes, à dessein : nombre de dons (증여세율 : c'est le paramètre de la comparaison) et 세대생략 (상속세율 : oui / non, « non » dans presque tous les cas).
- « 조정대상지역 » sans explication dans trois champs : aide ajoutée en mots simples.
- Particules fautives après un montant (« 360만 원를 », « 360만 원로 ») ; « 월 91만 154원 » → « 910,154원 ».
- FAQ de l'accueil : « aucune loi promulguée portant des valeurs 2027 » était inexact (la loi 소득세법 제21221호 de 2025 a des articles au 2027-01-01) → « aucune loi promulguée reprenant ce projet ».
- Aucun reste d'un autre site vu (nom, pays, monnaie, mentions).

## Ce qui reste à relire par un humain
- Le jour de la mise en ligne : refaire `hist.py` (vote de la réforme attendu début décembre) ; si une loi est promulguée, `params-2027.json`.
- Prolongation du 재산세 특례세율 au-delà du 2026-12-28 (même contrôle).
- Point de départ de la prescription du 위자료 entre époux (avocat).
- Jurisprudence et pratique toujours non relues : 사망보험금 bien propre de l'héritier ; relation née après la rupture de fait ; 특별수익 sans limite de date ; 재산분할 non imposé / 위자료 payé en immobilier = cession ; 연부연납 ; deux dates de 확인 en 협의이혼 ; nombre de tours de 송달료.
- 지방세법 §92 (barème du 지방소득세, non relu : le site applique 10 %).
- Les pages de contenu ont été relues par balayage de tous les nombres écrits hors paramètres (liste complète vérifiée ci-dessus) et par lecture du HTML de 14 pages (8 ko, 6 en), pas phrase à phrase pour les 34.

## Résultats du passage de relecture (2026-11-26)
`npm run check:statique` : **RC = 0** (journal `reports/logs/jaesangyesan.com-statique-2026-11-26-relecture.log`) : build 53 pages + 404 ; vitest 6 fichiers, 102 tests verts ; check-seo, check-unique, check-trame, check-liens, check-hreflang, check-anglais, check-portefeuille, check-regles, check-motcle à 0 ; check-sources 100 sources, 0 morte, 3 injoignables (non bloquant, le script ne les nomme pas) ; check-simulateurs 0 défaut, 4 avertissements « liste courte » (les deux listes gardées à dessein, en ko et en en). Plan de test : `reports/PLAN-TEST.md`.

## Phase de test — tour 1 (repris le 2026-11-27 après coupure)

**Non validé** (`check-test-naif.py` : 1 défaut, Facilité 6,7 < 7). Un seul tour, aucune correction après (consigne de l'éditeur).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 박지영, 45 ans, 상속세 | 8 | 6 | 7 |
| 김민준, 24 ans, 증여세 | 8 | 7 | 7 |
| 이영수, 61 ans, 양도세 + confidentialité | 8 | 7 | 8 |
| Moyenne | 8,0 | 6,7 | 7,3 |

Les trois résultats chiffrés sont justes et vus (0원 / 2027-04-30 ; 485만 ; 244만).
Reproches principaux : (1) la date décisive (décès, don) est dans le repli « 다른 항목 바꾸기 (선택, 예시 값 입력됨) », donc la date limite affichée vient de l'exemple (증여세 : 2026-09-15, déjà passée) ; (2) le détail du résultat est en jargon, sans phrase en clair (pourquoi 0, pourquoi 244만, 장례비 500만 implicite, faut-il déclarer à 0) ; (3) page de confidentialité : GDPR, France, IP, États-Unis, CNIL avant la réponse rassurante.
À la reprise : rien refait. Passage navigateur et captures (26/11, 23 h 51, sortie 0, après le correctif a9fa674 de `captures.mjs`) valides sur le code commité `11f46a8` ; build, vitest, tsc verts ; journaux commités ; 3 testeurs (opus) lancés un par un (limite d'agents de la session).
Détail : `reports/test-naif-2026-11-26-tour01/synthese.md`.
Défaut de factory : le repli « 다른 항목 바꾸기 (선택, 예시 값 입력됨) » de la trame peut cacher un champ qui change le résultat (date) ; une date d'exemple fixe dans le passé fausse la date limite. À traiter dans `_trame` (non modifié ici).

## Correctif D de la factory (2026-11-27), tour 2 des testeurs

Porté par fusion trois voies (base `banc-D/_trame` 6bc88c2, trame `_trame` 386eb58) : 21 fichiers repris tels quels (le site était à la base), `MiniSim.tsx` et `format.ts` fusionnés sans conflit, `mini-specs.ts` fusionné à la main (cache `DEJA` + `SUITE` du site). `package.json` : check-charte, check-reste-autre-site, relever-statique. Commit `49e8938` (code testé), `27687eb` (captures).
- **Date décisive** (`_kit.ts`, `champsDate`) : toutes les dates des outils sont `decisif` + `dateExemple` (écart au jour du build gardé : 상속세 = aujourd'hui − 73 j ; 증여세 = aujourd'hui). Plus jamais dans le repli.
- **Étape suivante** : `ENSUITE` dans `mini-specs.ts`, 16 outils, chacune tirée d'un article lu dans `reports/sources/cache-*.txt` (cité en commentaire) ; accueil en `sansEnsuite`. Impôt à 0 (상속세, 증여세, 양도세 비과세) : le site dit qu'il ne tranche pas l'obligation de déclarer et renvoie au 세무서 / 126 (aucune source lue ne la tranche).
- **Détail en clair** : 상속세, 증여세, 양도세 : phrase « pourquoi » sous le chiffre (`alert`), libellés en mots simples (sigle entre parenthèses), ligne 장례비 affichée (500만 sans justificatif) et aide du champ ; 혼인·출산 dans le repli ; « 샀던 가격 », « 실제로 살았던 기간 (거주 기간) ».
- **Confidentialité** (ko, en) : encadré « 입력하신 금액과 날짜는 어떤 서버로도 전송되지 않습니다 » avant le cadre GDPR. Page générée par `gen-legal-pages.py` : l'encadré est à reporter à la main si le script est relancé (aucun marqueur site en tête de page : défaut de factory).
- **Non fait** : `<Exemple>` (les exemples chiffrés sont dans le résumé citable `Clamp`, un seul `<p>` exigé par check-seo, et dans `<Fond>` replié : rien n'est posé sous l'outil) ; `reponse` (aucun outil à verdict : le gros chiffre est déjà la réponse).
- Contrôles : build 54 pages, tsc 0, vitest 137 / 137, `check:statique` RC 0 ; passage navigateur + captures sous verrou RC 0 (0 erreur JS).
- À relire : 증여세 du jour → 신고 기한 affiché 2027-02-28 (dimanche) ; le report au jour ouvré des délais fiscaux (국세기본법 §5) n'est pas appliqué aux impôts et n'a pas été lu.
- **Tour 2 (2026-11-27) : validé** (`check-test-naif.py` : 0 défaut). Notes 8,0 / 7,0 / 7,7 (tour 1 : 8,0 / 6,7 / 7,3). T1 8/6/7, T2 8/8/8, T3 8/7/8. Restent : déclarer à impôt nul (source à lire), repli « (예시 값) » qui cache 금융재산 et 필요경비, boutons Oui/Non sans état pressé, 홈택스 / date de cession non lus. Détail : `reports/test-naif-2026-11-27-tour02/synthese.md`.
