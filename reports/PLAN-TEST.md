# jaesangyesan.com — plan de test (testeurs naïfs), préparé le 2026-11-26

Site n° 19 : impôts sur le patrimoine, succession, famille — Corée du Sud. Langue principale : coréen (`/ko/`), version anglaise (`/en/`).

## Réglages
- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/jaesangyesan.com`
- Port : **6519** (`npm run preview` sert `dist/` sur `127.0.0.1:6519` ; `npm run build` avant)
- `--langue=ko-KR` · `--site=jaesangyesan.com`
- Les testeurs sont **coréens et lisent le coréen** (le senior aussi). Avant le site, ils ont seulement vu un résultat Google : « 재산 세금 계산기 2026: 상속·증여·집·이혼 — jaesangyesan.com ».

## Gestes de capture
- 2026-11-27 (correctif D) : toute liste de 5 options au plus est un groupe de boutons `[data-boutons] [data-choix=<valeur>]` (oui = 1, non = 0 ; 배우자 생존 compris). Un choix décisif : `cliquer=[data-boutons] [data-choix="N"]` (valeur de l'option ; ici = rang à partir de 1). Tant qu'aucun bouton n'est choisi, l'outil affiche « 선택하면 결과가 나옵니다 » : **il faut cliquer, sinon la capture n'a pas de résultat**.
  - Accueil (`/ko/`) : 1 가족이 돌아가셨다 · 2 재산을 주거나 받는다 · 3 집을 사거나 판다 · 4 집을 가지고 있다 · 5 이혼을 생각한다
  - `/ko/yangdo-sodeukse/` : 1채 · 2채 · 3채 이상 · `/ko/chwideukse/` : 1채 · 2채 · 3채 · 4채 이상
  - `/ko/sangsok-pogi/` : 자녀 중 나 혼자 · 자녀 모두 · 배우자와 자녀 모두 · aussi `/ko/hanjeong-seungin/`, `/ko/yuryubun/`, `/ko/wijaryo/` (un groupe chacun)
- Un montant : `taper=#p-<page>-<page>-<champ>=<valeur>` (ex. `taper=#p-sangsokse-sangsokse-assets=900000000`). Les montants se tapent en wons, sans séparateur.
- Une liste de plus de 5 options (année, mois, jour, relation de 증여세) : `choisir=#p-<page>-<page>-<champ>=<valeur>`. La date (décès, don) est maintenant HORS du repli, juste sous les champs principaux ; sa valeur d'exemple est calculée depuis aujourd'hui (상속세 : 73 jours avant ; 증여세 : aujourd'hui).
- Le repli des autres données (금융재산, 장례비…) : `taper` l'ouvre seul ; `ouvrir=main details` reste admis.

## Parcours commun (avant les cas)
`/ /ko/ /ko/sangsokse/ /ko/jeungyeose/ /ko/yangdo-sodeukse/ /ko/sangsok-pogi/ /ko/yangyukbi/ /ko/method/`

## Un cas par persona (chacun après `--neuf`)

### 1. Cœur de cible — 박지영, 45 ans, salariée à Séoul
Son père est mort le 3 octobre 2026. Il laisse un appartement et de l'épargne : 9억 en tout, 5 000만 de dettes ; sa mère vit, ils sont 2 enfants ; la mère recevra 4억. Sa question : « 상속세를 내야 하나, 언제까지 신고하나 ? »
```
--neuf '/ko/|cliquer=[data-boutons] [data-choix="1"]' \
       '/ko/sangsokse/|taper=#p-sangsokse-sangsokse-assets=900000000|taper=#p-sangsokse-sangsokse-debts=50000000|taper=#p-sangsokse-sangsokse-spGets=400000000|taper=#p-sangsokse-sangsokse-children=2|ouvrir=main details|taper=#p-sangsokse-sangsokse-fin=200000000|choisir=#p-sangsokse-sangsokse-dm=10|choisir=#p-sangsokse-sangsokse-dj=3'
```
Résultat attendu à l'écran : 낼 상속세 **0원** (과세가액 8억 4,500만 원 ; 일괄공제 5억 + 배우자 공제 5억 + 금융재산 공제 4,000만 원 dépassent la valeur taxable), 신고·납부 기한 **2027년 4월 30일**. À dire au testeur : « les captures de ce cas montrent 9억 de biens, 5 000만 de dettes, la mère et 2 enfants, décès le 3 octobre 2026 ».

### 2. Jeune pressé — 김민준, 24 ans, premier emploi
Ses parents lui donnent 1억 pour le dépôt de son logement, en une fois, cette année ; il n'a rien reçu avant. Sa question : « 증여세가 얼마야 ? »
```
--neuf '/ko/jeungyeose/|taper=#p-jeungyeose-jeungyeose-amount=100000000'
```
Résultat attendu : 낼 증여세 **485만 원** (공제 5,000만 원, 과세표준 5,000만 원, 세율 10 %, 신고세액공제 3 %), 신고·납부 기한 calculé depuis la date du don = aujourd'hui (exemple, non modifiée : le dire au testeur).

### 3. Senior méfiant — 이영수, 61 ans, lit couramment le coréen
Il vend l'appartement où il vit depuis 15 ans, son seul logement : acheté 5억, vendu 14억. Sa question : « 집을 팔면 세금이 얼마 나오나, 내 정보는 어디로 가나 ? »
```
--neuf '/ko/yangdo-sodeukse/|taper=#p-yangdo-sodeukse-yangdo-sodeukse-sell=1400000000|taper=#p-yangdo-sodeukse-yangdo-sodeukse-buy=500000000|taper=#p-yangdo-sodeukse-yangdo-sodeukse-holdY=15|taper=#p-yangdo-sodeukse-yangdo-sodeukse-liveY=15|cliquer=[data-boutons] [data-choix="1"]' \
       '/ko/privacy/'
```
Résultat attendu : 과세되는 양도차익 1억 2,857만 원 (14,3 % de 9억), 장기보유 특별공제 80 %, 과세표준 2,321만 원, 낼 세금 environ **244만 원** (양도소득세 222만 원 + 지방소득세 22만 원). Second cas selon l'âge inutile : la réponse ne dépend pas de l'âge.

## À relire sur les captures avant de lancer les testeurs
- Les trois captures de cas montrent bien un résultat chiffré (pas « 선택하면 결과가 나옵니다 »).
- Le lien d'étape suivante sous le résultat est visible (ex. « 빚이 더 많다면: 상속포기 기한 보기 »).
- En-tête à 1 024 px : 4 rubriques sur une ligne.
- Version anglaise : `--langue=en-KR` ne sert qu'à un contrôle de mise en page (`/en/`, `/en/inheritance-tax/`) ; les testeurs jugent le site coréen.
