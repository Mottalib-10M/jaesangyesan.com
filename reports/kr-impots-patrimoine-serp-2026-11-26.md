# SERP — Impôts patrimoniaux, succession et famille (Corée du Sud) — 2026-11-26

**Méthode.** Pas de Chrome pour cette préparation : relevé par recherche web (moteur de l'outil, **non géolocalisé en Corée**),
six requêtes : « 상속세 계산기 2026 », « 종합부동산세 계산기 1세대1주택 공제 12억 », « 양도소득세 계산기 1세대1주택 비과세 12억
장기보유특별공제 », « 한정승인 비용 절차 기간 », « 양육비 산정기준표 2025 계산 », « 유류분 계산 방법 2024 헌법재판소 ». S'ajoutent
les relevés de l'agent d'étude du 2026-11-25 (IDEES.md, fiche 1). Pas de capture : **à refaire dans Chrome, géolocalisé en Corée
(google.co.kr, hl=ko), avant la mise en ligne** (§2.1).

**Naver.** En Corée, Naver porte la plus grande part des recherches (l'étude l'estime à ≈ 2/3, Google ≈ 1/3) ; le KP ne mesure que
Google. Le volume ci-dessous est donc le volume Google seul, c'est lui qui compte pour le critère (§2.0). Naver n'est pas relevé ici
(VIEW/블로그 et 지식iN y dominent ces requêtes d'après l'étude, non vérifié) : bonus possible, jamais compté.

**Volume (§2.0).** ≈ 193 000 recherches par mois (192 899, `check-volumes.py`, bornes basses 61 000), 16 requêtes-cibles,
KP objetech 2026-11-25 (zone Corée du Sud, Korean), liste fermée `kr-impots-patrimoine-volumes-2026-11-25.csv`.
5 têtes à 10 k – 100 k (상속세, 증여세, 양도소득세, 종합부동산세, 재산세), 11 pages à 1 k – 10 k. Enchère haute : 유류분 33,41 €,
한정승인 14,94 €, 재산분할 10,18 €, 양육비 9,18 €, 상속포기 8,71 €, 위자료 7,86 €, 증여세 4,07 €, 상속세 3,30 € ; médiane 3,58 €.

## Top 10 consolidé (toutes requêtes)

| # | Site | Classe | Ce qu'on y voit |
|---|---|---|---|
| 1 | hometax.go.kr / nts.go.kr (모의계산), law.go.kr | BLOQUÉ | Officiels : 세금모의계산 de Hometax (connexion, formulaires longs) et textes de loi ; pas d'explication du résultat. |
| 2 | realty.daangn.com (당근부동산 tools) | CLONE | 상속세, 종부세, 양도세 : calculateurs propres, « 기준일 2026-05-19 ». Marque forte. |
| 3 | glasswallet.com | CLONE | 상속세 (+ 상속세율표), 종부세, 양도세, blog 한정승인 : calculateurs « 2026년 기준 ». |
| 4 | calcnara.com | CLONE (faible) | 상속세, 양도세 : la page affiche « 2024년 시행 기준 (자녀공제 5천만 / 최고세율 50%) » et « 2026년 기준» ensemble ; page « tax-policy-tracker » qui suit des propositions. |
| 5 | oursupporter.com, moneynestlab.com, knowingasset.com, findsemusa.com, thecheck.co.kr | PRENABLE | Petits calculateurs indépendants (종부세, 양도세) ; « 간이 계산 ». |
| 6 | wikidocs.net (blogs @TaxSave, @Insight_Lab), tilnote.io, brunch.co.kr, innno.co.kr, blanclucy.co.kr, enjoytax.net, cutlinecheck.com | PRENABLE | Articles « 2026 » sans outil ou avec exemples figés ; plusieurs annoncent des réformes non votées. |
| 7 | lawtalk.co.kr, albup.co.kr, help-me.kr, braindetox.kr | DÉFENDU, leads | Plateforme d'avocats et cabinets : 한정승인, 상속포기, 양육비, 유류분 = articles d'appel vers une consultation ; help-me.kr affiche un forfait (≈ 44만 원). |
| 8 | lawtimes.co.kr, hankyung.com, shinkim.com, ajunews.com, bizwatch, landvalueup.hankyung.com | média | Presse juridique et économique : réforme du 유류분, 종부세 ; aucun calcul. |
| 9 | mediahub.seoul.go.kr, lawtimes (양육비 산정기준표) | BLOQUÉ / média | Annonce du barème 2021 ; pas de calculateur. |
| 10 | xn--vj4b13a.com, xn--989a00af8jnslv3dba.com, weolbu.com, yellowit.co.kr | PRENABLE | Guides et wikis immobiliers ; yellowit titre encore « 2021년 양도소득세 ». |

**Décompte.**
- CLONE : 3 (daangn, glasswallet, calcnara) sur les têtes fiscales ; aucun sur 한정승인, 상속포기, 유류분, 재산분할, 양육비,
  위자료, 협의이혼 (articles et cabinets seulement).
- Indépendants et blogs nombreux en première page : le SERP **n'est pas imprenable**.

**Décision (§2.1) : GO.** Volume Google ≈ 193 k > 100 k, 3 CLONE, nombreux PRENABLE ; les pages famille/succession (les mieux
payées : 유류분, 한정승인, 재산분할) n'ont aucun outil classé.

**Réserves dites franchement.**
- Volume = Google seul ; marché coréen dominé par Naver (le site n'y sera pas présent au début).
- daangn (당근) est une marque grand public : sur 상속세 / 종부세 / 양도세 les têtes seront dures ; le gain viendra des pages famille
  et des requêtes datées (« 2027 », réforme votée).
- YMYL fiscal et juridique : relecture coréenne native + niveau fiscaliste sur chaque paramètre (voir `PLAN-PAGES.md`).
- Fenêtre d'actualité : le 세법개정안 2026 (재정경제부, 2026-08-03) est en commission (조세소위) ; vote attendu début décembre 2026.
  L'angle « réforme publiée le jour du vote, avec date d'effet » ne vaut que si la mise en ligne suit le vote.

## Défauts constatés (§2.4)

1. **Réformes non votées données pour acquises.** calcnara mêle « 2024년 시행 기준 » et « 2026년 기준 » ; innno.co.kr et
   blanclucy.co.kr présentent un 자녀공제 relevé ou un « 일괄공제 10억 » comme en vigueur ; sites qui donnent 40 % comme taux
   maximal du 상속세. **Texte en vigueur lu le 2026-11-26** : 자녀공제 5 000만 원 (상증법 §20①1), 일괄공제 5억 (§21), taux
   10-50 % (§26). Le 종부세 « 14억 실거주 » est une **proposition** (세제개편안 2026), pas une loi.
2. **Changement réel ignoré.** La suspension du 양도세 중과 des multipropriétaires (소득세법 시행령 §167조의3, 167조의10) a pris fin
   pour les ventes **après le 9 mai 2026** (sauf exception 토지거래허가) ; des pages « 2026 » calculent encore sans majoration.
3. **Le droit des successions a changé en 2026 et les pages ne le disent pas.** 민법 (법률 제21454호, 2026-03-17, en vigueur
   le jour même) : 1112조 4호 (형제자매) supprimé depuis 2024-09-20, 1008조 (특별수익 pour soins), 1115조 (restitution en valeur
   + intérêts pour les successions ouvertes depuis le 2026-03-17), 1004조의2 (상속권 상실). Les guides 유류분 classés sont
   antérieurs ou flous (« 공포 절차만 남겨두고 »).
4. **Texte sans simulateur.** 한정승인, 상속포기, 유류분, 재산분할, 위자료, 협의이혼 : articles ; aucun ne calcule la date limite
   (3 mois de 민법 §1019, 1 an / 10 ans de §1117, 2 ans de §839조의2, 숙려기간 1 / 3 mois de §836조의2).
5. **Coûts contradictoires** (étude du 25) : frais de 상속포기 139 700 ₩ (brunch @onjolaw) contre « 3만원대 » (glasswallet) ;
   한정승인 « 35 000-55 000 ₩ » de frais de tribunal selon lawtalk, sans source de tarif.

## Ce qu'on fait de mieux que chaque classé

- daangn, glasswallet : mêmes calculs, avec l'article de loi sous chaque ligne, la date du texte lu, et les deux années :
  « 2026 (en vigueur) » et « 2027 (si le 세법개정안 est voté : statut au jour J) ».
- calcnara : une seule base légale par page, datée ; les propositions dans un encadré séparé, jamais dans le résultat.
- Cabinets (lawtalk, albup, help-me) : la date limite et le coût de tribunal tout de suite, sans formulaire ni mise en relation.
- Blogs et presse : un outil par page, chiffres dans `params-2026.json` / `params-2027.json`, jamais dans le texte.

## Actif de données (§2.2)

- Barèmes et abattements lus sur law.go.kr (상증법, 소득세법, 종부세법, 지방세법, 지방세특례제한법, 증권거래세법 시행령,
  조세특례제한법 §104조의27) avec version et date d'effet ; suivi du 세법개정안 2026 par mesure (proposé / voté / en vigueur).
- Délais civils calculés au jour (민법 §§ 1019, 1032, 1041, 1117, 839조의2, 836조의2, 766).
- 2027 : rien de voté au 2026-11-26 (voir `PLAN-PAGES.md`) ; à remplir dès la promulgation.

## Leads (§2.3)

Cabinets et plateformes vendent la consultation (한정승인, 유류분, 이혼). La v1 calcule sans rien demander ; aucune mise en relation.

## Sources lues (2026-11-26)

- Résultats de recherche listés ci-dessus (pages de résultats, non géolocalisées).
- 국회도서관 국가전략포털, « 2026년 세제개편안 상세본 » (재정경제부, 2026-08-03) :
  https://nsp.nanet.go.kr/plan/subject/detail.do?nationalPlanControlNo=PLAN0000065941 (fiche lue ; PDF non lu).
- Statut parlementaire : 머니투데이 via supple.kr, 2026-11-26 (https://supple.kr/news/cmwx8fy2or8onkwp8mu2h7vna) : 조세소위 en cours,
  projet de loi budgétaire (예산부수법안) → texte du gouvernement en plénière le 1er décembre si la commission n'a pas fini le 30 novembre.
- Lois : voir `PLAN-PAGES.md`, section « Paramètres ».
