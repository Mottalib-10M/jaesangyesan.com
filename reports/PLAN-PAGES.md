# Plan de pages et paramètres — Impôts patrimoniaux, succession, famille KR (site n° 19) — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Langues : `ko` + `en` (mêmes pages, mêmes outils). Une page = une requête-cible mesurée = **une question
et un outil qu'aucune autre page ne porte**. Chiffres : jamais dans le texte, toujours `params-2026.json` (+ `params-2027.json` quand
une valeur 2027 est votée) + moteur testé.

## Compte de pages

| Bloc | KO | EN | Total |
|---|---|---|---|
| Accueil + 16 pages de contenu | 17 | 17 | 34 |
| Service (méthode et sources, à propos, rédaction, contact, mentions, confidentialité, cookies, widget) | 8 | 8 | 16 |
| Racine de redirection, `/embed/` (1 outil × 2) | — | — | 3 |
| **Total** | | | **≈ 53 / 100** |

Réserve (seulement après mesure KP, §2.0.2) : 증여세 면제한도, 1세대 1주택 비과세, 상속세 신고기한, 상속 순위 (graines du lot09,
volumes propres non lus).

Personnage d'exemple unique (`params.exemple`) : famille à Séoul, père décédé le 2026-09-15, mère + 2 enfants majeurs ;
appartement (공시가격 9억, valeur 12억) + 3억 d'épargne ; dettes 1억. Le même foyer sert d'exemple aux pages fiscales
(종부세, 재산세, 양도세 sur l'appartement), aux pages succession (포기, 한정승인, 유류분) et, pour la famille, au fils (divorce).

## Frontière avec beopgyesan.com (litiges, dettes, procédures)

Aucune question en double, aucun lien (§6.5). beopgyesan tient : frais de procès, 지급명령, saisie, 채무조정/파산, 내용증명,
plaintes, amendes, accident (dont 교통사고 위자료), licenciement, salaires, 전세사기, 임차권등기. Ici : impôts patrimoniaux,
succession (acceptation/renonciation, 유류분), divorce (재산분할, 양육비, 위자료 **de divorce seulement**, 협의이혼).
상속포기 / 한정승인 parlent des dettes du défunt, jamais du surendettement de l'héritier (renvoi : aucun ; beopgyesan n'a pas de page succession).

## Les pages (KO ; EN = même outil sous `/en/`)

| # | Slug | Requête-cible (tranche, enchère) | La question de la page | L'outil (unique) | Textes |
|---|---|---|---|---|---|
| 0 | `/` | — (hub) | Quel impôt ou quelle démarche me concerne ? | Événement (décès / don / achat / possession / vente / divorce) → page + échéance | — |
| 1 | `sangsokse` | 상속세 (10-100 k, 3,30 €) | Combien de 상속세 la famille paiera-t-elle ? | Biens, dettes + 장례비, dons < 10 / 5 ans, conjoint (part reçue), enfants, mineurs, 65+, 금융재산, 동거주택 → impôt, 신고세액공제 3 %, date limite | 상증법 §§13, 14, 18-24, 26, 67, 69 |
| 2 | `jeungyeose` | 증여세 (10-100 k, 4,07 €) | Ce don est-il taxé, et combien ? | Lien (époux, parent → enfant majeur/mineur, enfant → parent, autre parent), montant, dons du même donateur < 10 ans, 혼인·출산 공제 → impôt, date limite | 상증법 §§47, 53, 53조의2, 56, 57, 68, 69 |
| 3 | `yangdoseu` (*) | 양도소득세 (10-100 k, 0,94 €) | Combien d'impôt en vendant mon logement ? | Prix d'achat/vente, frais, durées de détention et d'habitation, nb de logements, 조정대상지역 → 비과세 12억, quote-part imposable, 장특공 tableau 1/2, taux, 기본공제, 지방소득세 10 % | 소득세법 §§89, 95, 103, 104 ; 시행령 §§154, 167조의3, 167조의10 |
| 4 | `jongbuse` | 종합부동산세 (10-100 k, 1,62 €) | Combien sur l'avis de décembre ? | 공시가격 total, 1주택 ou non, nb de logements, âge, durée de détention → 과표, impôt, crédits âge/détention (≤ 80 %), déduction approx. du 재산세 | 종부세법 §§8, 9, 10, 16 ; 시행령 §2조의4 |
| 5 | `jaesanse` | 재산세 (10-100 k, 2,01 €) | Combien en juillet et en septembre ? | 공시가격, 1주택 ou non → 과표 (공정시장가액비율 43/44/45 % ou 60 %), barème (특례 ≤ 9억), moitié juillet / septembre | 지방세법 §§110, 111, 111조의2, 115 ; 시행령 §109 |
| 6 | `chwideukse` | 취득세 (1-10 k, 1,93 €) | Combien de 취득세 à l'achat ? | Prix, nb de logements après achat, 조정대상지역, 1er achat → taux (1 % → 3 % linéaire), 중과 8/12 %, réduction 생애최초 200/300만 | 지방세법 §§11, 13조의2 ; 지특법 §36조의3 |
| 7 | `sangsok-pogi` | 상속포기 (1-10 k, 8,71 €) | Jusqu'à quand renoncer, et qui hérite ensuite ? | Date où j'ai su → dernier jour (3 mois) ; qui renonce → héritiers suivants (ordre légal) | 민법 §§1000, 1003, 1019, 1041-1043 |
| 8 | `hanjeong-seungin` | 한정승인 (1-10 k, 14,94 €) | Quelles étapes et quelles dates après le 한정승인 ? | Date de connaissance / de découverte de l'excédent de dettes → délai de dépôt (3 mois, cas particulier §1019③④), puis 공고 5 jours, période de déclaration ≥ 2 mois | 민법 §§1019, 1028-1034 |
| 9 | `yuryubun` | 유류분 (1-10 k, 33,41 €) | À combien ai-je droit au minimum ? | Patrimoine, dons < 1 an (ou en fraude), dettes, héritiers → base, part légale, 유류분, manque à réclamer, date limite (1 an / 10 ans) | 민법 §§1008, 1009, 1112-1118 |
| 10 | `jaesan-bunhal` | 재산분할 (1-10 k, 10,18 €) | Combien peut me revenir au partage ? | Biens et dettes communs, part de contribution choisie (pas de taux légal) → montant, date limite (2 ans) | 민법 §§839조의2, 843 |
| 11 | `jeungyeose-yul` | 증여세율 (1-10 k, 2,07 €) | Vaut-il mieux donner en une fois ou étaler sur 10 ans ? | Montant total, nb de tranches espacées de 10 ans → impôt total et taux marginal de chaque option | 상증법 §§26, 47②, 53, 56 |
| 12 | `sangsokse-yul` | 상속세율 (1-10 k, 2,57 €) | Quel taux marginal et effectif sur mon 과세표준 ? | 과세표준 → tranche, 누진공제, taux effectif, majoration 세대생략 (30 % / 40 %) | 상증법 §§26, 27 |
| 13 | `jusik-segeum` | 주식 세금 (1-10 k, 2,28 €) | Combien d'impôt sur mes plus-values et dividendes de l'année ? | Plus-values étrangères, actions coréennes (대주주 ?), ventes (marché), dividendes → 22 % après 250만, 증권거래세, 15,4 % / seuil 2 000만 | 소득세법 §§14, 94, 103, 104, 129 ; 시행령 §157 ; 증권거래세법 §8 + 시행령 §5 ; 조특법 §104조의27 |
| 14 | `yangyukbi` | 양육비 (1-10 k, 9,18 €) | Combien de pension pour mon enfant ? | Revenus des deux parents, âge et nombre d'enfants → 표준양육비 du barème × part du parent débiteur | 민법 §837 ; **barème 서울가정법원 2021 (non lu)** |
| 15 | `wijaryo` | 위자료 (1-10 k, 7,86 €) | Jusqu'à quand demander le 위자료 de divorce, et quelle place à côté du partage ? | Dates (connaissance / faute) → prescription (3 ans / 10 ans) ; montant demandé vs partage (pas de barème légal) | 민법 §§766, 806, 843 |
| 16 | `hyeobui-ihon` | 협의이혼 절차 (1-10 k, 3,86 €) | À partir de quand le juge peut confirmer, et que préparer ? | Date de 안내, enfant à charge → date la plus tôt de 확인 (1 / 3 mois), pièces (협의서 양육·친권) | 민법 §§834, 836, 836조의2, 837 |

(*) Slugs romanisés comme sur beopgyesan.com ; à revoir dans la config (`yangdo-sodeukse` plus fidèle).

## Paramètres sourcés (lus sur la source le 2026-11-26)

Toutes les URL : `https://www.law.go.kr/법령/<loi>/<조>` (corps lu via le service de texte du site). Version lue entre crochets.

### 상속세 및 증여세법 [시행 2026. 1. 2., 법률 제21065호]

| Paramètre | Valeur 2026 | Source |
|---|---|---|
| Barème (상속 et 증여) | ≤ 1억 10 % ; 1-5억 1 000만 + 20 % ; 5-10억 9 000만 + 30 % ; 10-30억 2억4 000만 + 40 % ; > 30억 10억4 000만 + 50 % | §26 ; §56 renvoie à §26 |
| 기초공제 | 2억 | §18 |
| 자녀공제 | 5 000만 par enfant (fœtus inclus) | §20①1 |
| 미성년자공제 | 1 000만 × années jusqu'à 19 ans (fraction = 1 an) | §20①2, ③ |
| 연로자공제 | 5 000만 (65 ans et plus) | §20①3 |
| 장애인공제 | 1 000만 × espérance de vie (table 국가데이터처) | §20①4 (table non lue) |
| 일괄공제 | max(기초 + 인적, 5억) ; 5억 sans déclaration ; conjoint seul héritier : pas d'일괄공제 | §21 |
| 배우자공제 | réel reçu, plafond min((A − B + C) × part légale − E, 30억) ; minimum 5억 ; partage avant 9 mois après la date de déclaration | §19 |
| 금융재산공제 | net ≤ 2 000만 : tout ; > 2 000만 : max(20 %, 2 000만), plafond 2억 | §22 |
| 동거주택공제 | 100 % du logement net de dette, plafond 6억 (10 ans de cohabitation, 1 logement, héritier enfant) | §23조의2 |
| Plafond des déductions | 과세가액 − legs à non-héritiers − part reçue par renonciation − dons rapportés (si > 5억) | §24 |
| Dons rapportés | 10 ans (héritiers), 5 ans (autres) | §13① |
| Dettes, frais | 공과금, 장례비용 (montant non lu : 시행령 §9), dettes | §14 (montants funéraires : 시행령, non lu) |
| 세대생략 할증 | + 30 % ; + 40 % si petit-enfant mineur et > 20억 ; sauf 대습상속 | §27 (상속), §57 (증여) |
| 신고세액공제 | 3 % | §69 |
| Délai 상속세 | 6 mois après la fin du mois du décès (9 mois si à l'étranger) | §67 |
| Délai 증여세 | 3 mois après la fin du mois du don | §68 |
| 증여재산공제 (10 ans) | conjoint 6억 ; ascendant → majeur 5 000만, → mineur 2 000만 ; descendant 5 000만 ; autres parents 1 000만 | §53 |
| 혼인·출산 공제 | 1억 (mariage ± 2 ans ou naissance/adoption < 2 ans), total 1억 | §53조의2 |
| Cumul 10 ans | dons du même donateur (ascendant + son conjoint) ≥ 1 000만 additionnés | §47② |

### 소득세법 [시행 2026. 7. 1., 법률 제21221호] et 시행령 [시행 2026. 10. 1., 대통령령 제36737호]

| Paramètre | Valeur 2026 | Source |
|---|---|---|
| 기본세율 | 6 / 15 / 24 / 35 / 38 / 40 / 42 / 45 % (seuils 1 400만, 5 000만, 8 800만, 1,5억, 3억, 5억, 10억) | §55① |
| 1주택 비과세 | prix ≤ 12억 ; 2 ans de détention (+ 2 ans d'habitation si acquis en 조정대상지역) | §89①3 ; 시행령 §154① |
| 고가주택 | part imposable = plus-value × (prix − 12억) / prix | §95③ → 시행령 (formule : extrait de presse ; article 시행령 §160 non lu) |
| 장특공 tableau 1 | 3 ans 6 % … + 2 %/an … 15 ans 30 % | §95② 표 1 |
| 장특공 tableau 2 (1주택) | détention 3 ans 12 % … 10 ans 40 % + habitation 2 ans 8 % (si détention ≥ 3 ans), 3 ans 12 % … 10 ans 40 % | §95② 표 2 |
| Courte durée | logement < 1 an 70 % ; 1-2 ans 60 % ; autres biens 50 % / 40 % | §104①2, 3 |
| 중과 조정대상지역 | + 20 points (2 logements), + 30 points (3 et plus) ; suspension finie pour les ventes après le **2026-05-09** (sauf 토지거래허가) | §104⑦ ; 시행령 §167조의3, §167조의10 |
| 기본공제 | 250만 / an et par catégorie | §103 |
| Actions 대주주 | ≤ 3억 20 % ; > 3억 6 000만 + 25 % ; < 1 an (hors PME) 30 % | §104①11 가 |
| Actions non 대주주 (hors bourse) | PME 10 %, autres 20 % | §104①11 나 |
| Actions étrangères | PME 10 %, autres 20 % | §104①12 ; §94①3 다 |
| 대주주 (bourse KOSPI) | ≥ 1 % ou ≥ 50억 au 31/12 précédent (KOSDAQ 2 % / 50억, KONEX 4 % / 50억) | 시행령 §157 |
| 원천징수 dividendes | 14 % | §129①2 나 |
| Seuil de 종합과세 | intérêts + dividendes > 2 000만 | §14③6 |
| 지방소득세 | 10 % de l'impôt sur le revenu | 지방세법 (article non lu : à citer) |

### 종합부동산세법 [시행 2026. 1. 1., 법률 제21224호] et 시행령 [시행 2026. 10. 1.]

| Paramètre | Valeur 2026 | Source |
|---|---|---|
| Base | (공시가격 total − 12억 si 1세대 1주택, sinon 9억) × 공정시장가액비율 | §8① |
| 공정시장가액비율 | 60 % | 시행령 §2조의4① |
| Barème ≤ 2 logements | 0,5 / 0,7 / 1,0 / 1,3 / 1,5 / 2,0 / 2,7 % (seuils 3, 6, 12, 25, 50, 94억) | §9①1 |
| Barème ≥ 3 logements | 0,5 / 0,7 / 1,0 / 2,0 / 3,0 / 4,0 / 5,0 % | §9①2 |
| Déduction du 재산세 | 재산세 afférent à la base du 종부세 | §9③ (formule : 시행령 §4조의2, non lu) |
| Crédit âge | 60-64 : 20 % ; 65-69 : 30 % ; 70 + : 40 % | §9⑥ |
| Crédit détention | 5-9 ans 20 % ; 10-14 ans 40 % ; 15 ans + 50 % | §9⑧ |
| Plafond des crédits | 80 % | §9⑤ |
| Plafond de hausse | 150 % de l'année précédente | §10 |
| Paiement | 1er-15 décembre | §16 |

### 지방세법 [시행 2026. 7. 1., 법률 제21308호] et 시행령 [시행 2026. 10. 1.] ; 지방세특례제한법 [시행 2026. 6. 2.]

| Paramètre | Valeur 2026 | Source |
|---|---|---|
| 취득세 logement (achat) | ≤ 6억 1 % ; 6-9억 (prix × 2/3억 − 3) % arrondi à 4 décimales ; > 9억 3 % | §11①8 |
| 취득세 succession / don | 2,8 % (hors terres agricoles) / 3,5 % | §11①1, 2 |
| 취득세 중과 | 2e logement en 조정 / 3e hors : 4 % + 2 × 2 % = 8 % ; 3e en 조정 / 4e hors : 12 % (taux = 7호 나목 4 % + 중과기준세율 × 200 % / 400 %) | §13조의2① (중과기준세율 2 % : §16 et suivants, non relu) |
| 지방교육세 (취득) | logement acheté : (taux × 50 %) × 20 % | §151①1 |
| 농어촌특별세 | non lu | — |
| 생애최초 감면 | prix ≤ 12억 : impôt ≤ 200만 exonéré, sinon − 200만 (300만 pour petits logements / zones en déclin), jusqu'au 2028-12-31 | 지특법 §36조의3 |
| 재산세 base | 공시가격 × 60 % ; 1세대 1주택 en 2026 : 43 % (≤ 3억), 44 % (3-6억), 45 % (> 6억) | §110① ; 시행령 §109①2 |
| 재산세 barème | 0,1 % ≤ 6 000만 ; 6 만 + 0,15 % ; 19,5만 + 0,25 % (≤ 3억) ; 57만 + 0,4 % | §111①3 나 |
| 재산세 특례 1주택 (≤ 9억) | 0,05 / 0,1 / 0,2 / 0,35 % ; **valable pour les obligations nées jusqu'au 2026-12-28** | §111조의2 + 부칙 |
| Plafond de base | hausse limitée à 5 % / an (과세표준상한율) | §110③ ; 시행령 §109조의2 |
| 도시지역분 | base × 0,14 % | §112 |
| Paiement logement | moitié 16-31 juillet, moitié 16-30 septembre (tout en juillet si ≤ 20만, par arrêté) | §115①3 |

### 증권거래세 et 조세특례제한법

| Paramètre | Valeur 2026 | Source |
|---|---|---|
| 증권거래세 | KOSPI 0,05 %, KONEX 0,10 %, KOSDAQ 0,20 % (taux légal 0,35 %) ; 농특세 sur KOSPI non lu | 증권거래세법 §8 ; 시행령 §5 [시행 2026. 1. 2.] |
| 고배당 분리과세 | ≤ 2 000만 14 % ; ≤ 3억 280만 + 20 % ; ≤ 50억 5 880만 + 25 % ; > 50억 + 30 % (dividendes versés jusqu'à l'exercice 2028) | 조특법 §104조의27 [시행 2026. 9. 18.] |

### 민법 [시행 2026. 3. 17., 법률 제21454호]

| Paramètre | Valeur | Source |
|---|---|---|
| Ordre des héritiers | descendants, ascendants, frères et sœurs, collatéraux au 4e degré ; conjoint avec 1er ou 2e rang, sinon seul | §§1000, 1003 |
| Parts légales | égales ; conjoint + 50 % | §1009 |
| Délai d'option | 3 mois après avoir su l'ouverture (prolongeable par le tribunal) | §1019① |
| 특별한정승인 | 3 mois après avoir su l'excédent de dettes ; mineur : après la majorité | §1019③④ |
| 한정승인 : 공고 | dans les 5 jours, période ≥ 2 mois | §1032① |
| 포기 | déclaration au tribunal de la famille dans le délai ; rétroactive ; part aux autres | §§1041-1043 |
| 유류분 | descendants et conjoint ½, ascendants ⅓ de la part légale ; frères et sœurs supprimés (2024-09-20) | §1112 |
| Base du 유류분 | biens au décès + dons < 1 an (ou en connaissance de cause) − dettes | §§1113, 1114 |
| Restitution | en valeur + intérêts depuis la demande (successions ouvertes depuis le 2026-03-17) | §1115 + 부칙 §3 |
| Prescription 유류분 | 1 an (connaissance) / 10 ans (ouverture) | §1117 |
| 상속권 상실 | demande dans les 6 mois | §1004조의2 |
| 숙려기간 | 3 mois avec enfant à élever, 1 mois sinon, depuis le 안내 | §836조의2② |
| 재산분할 | prescription 2 ans après le divorce | §839조의2③ |
| 위자료 | renvoi à §806 (préjudice moral) ; prescription 3 ans / 10 ans | §§843, 806, 766 |

## Réforme 2026/2027 : ce qui est voté et ce qui ne l'est pas (au 2026-11-26)

- **Voté et en vigueur en 2026** : 민법 du 2026-03-17 ; 조특법 §104조의27 (고배당 분리과세, 2025-12-23) ; 증권거래세 시행령 du 2025-12-31 ;
  재산세 공정시장가액비율 1주택 2026 (시행령 du 2026-05-29) ; fin de la suspension du 중과 양도세 au 2026-05-09.
- **Proposé, NON voté** : 2026년 세제개편안 (재정경제부, 2026-08-03 ; projets de loi déposés en septembre) : 종부세 1주택 실거주 14억,
  공정시장가액비율 70 % (80 % en 2028 pour 3 logements +), barème par valeur ; 양도세 장특공 réformé, 기본공제 2 500만 pour 10 ans
  d'habitation, 중과 allégé 2027-2028 ; 가업상속공제. En 조세소위 au 2026-11-26 ; texte gouvernemental en plénière le 1er décembre si
  la commission n'a pas fini. **Rien dans `params-2027.json` avant la promulgation.**
- **Échéance non tranchée** : 재산세 1주택 특례세율 (§111조의2) expire pour 2027 sauf prorogation ; 1주택 공정시장가액비율 2027 non fixé.

## Ce qui n'est PAS encore lu sur la source (à faire avant d'écrire la page concernée)

- **양육비산정기준표 2021 (서울가정법원)** : table complète (page 14). Bloquant pour l'outil de la page.
- 시행령 상증법 §9 (장례비 500만-1 000만, 봉안 500만), §160 소득세법 시행령 (고가주택 formule exacte), 종부세법 시행령 §4조의2 (재산세 déduit).
- 농어촌특별세법 (취득세 > 85 ㎡ 0,2 %, KOSPI 0,15 %) ; 지방세법 지방소득세 (10 %) ; 지방교육세 sur 재산세 (20 %, §151①6 non lu).
- Frais de tribunal pour 상속포기 / 한정승인 (가사소송수수료 / 인지액, 송달료) ; 가족관계등록법 §75 (délai de déclaration du divorce).
- PDF du 세제개편안 2026 (mesure par mesure, dates d'effet proposées).
