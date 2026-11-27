# Test naïf : 김민준, 24 ans, a reçu aujourd'hui 1억 de ses parents pour un 전세 (증여세 계산기, tour 02)

**En bref :** il a sa réponse en moins d'une minute. Le site affiche **« 485만 원 »** à payer et la date limite **« 2027년 2월 28일 »** (déclarer et payer). Les deux chiffres sont exacts pour son cas : 1억 moins l'abattement de 5,000만, taxé à 10 %, moins 3 % si la déclaration est faite à temps. Il manque surtout le « comment » : où et comment déclarer concrètement (rien sur 홈택스, la déclaration en ligne). Il manque aussi le contexte 전세, et un lien peut l'induire en erreur (difficulté 2).

## 1. Concept

- **Après 5 secondes (accueil `01-accueil-1`).** Le titre « 재산 세금 계산기 2026: 상속·증여·집·이혼 » reprend mot pour mot le résultat Google, donc il est rassuré tout de suite. Il pense : « un calculateur d'impôts quand de l'argent passe dans la famille ». Le bouton « 재산을 주거나 받는다 » lui parle directement.
- **Après 2 minutes (`11-…`).** Il voit un outil gratuit, sans inscription, qui donne la somme à payer, la date limite et le guichet. C'est clair. Le site s'adresse aux particuliers face à un événement familial (décès, don, maison, divorce).
- **Bénéfice concret :** un chiffre, une date et une démarche, avec le détail du calcul.

## 2. Tout le monde peut-il comprendre ?

**Oui, en grande partie.** Les termes techniques sont doublés de mots simples, par exemple « 세금 없이 받을 수 있는 금액 (증여재산공제, 10년 합산) » et « 공제 뒤 남은 금액 (과세표준) ».

Ça décroche à quatre endroits :
- la phrase « 결과의 신고·납부 기한입니다 » est bancale ;
- le repli « 계산에 쓰는 다른 항목 바꾸기 (예시 값) » est obscur (« 예시 값 » pour quoi ?) ;
- rien n'explique comment déclarer en pratique ;
- rien ne dit ce qui se passe s'il ne déclare pas.

## 3. Parcours écran par écran

| Écran | Ce qu'il comprend / où il bloque |
|---|---|
| `01-accueil-1` | **Compris.** Il veut appuyer sur « 재산을 주거나 받는다 ». La zone « 해당하는 일을 고르세요 / 선택하면 결과가 나옵니다 » est claire. |
| `01-accueil-suite1` | **Compris.** Sous « 계산기 16개 », il voit « 증여세 계산기 — 누구에게서 얼마를 받는지로 낼 증여세와 신고기한 ». C'est sa ligne, il appuie. |
| `01-accueil-suite3` | **Compris.** Le texte « 증여는 받은 달의 말일부터 3개월 안에 신고하고, 성인 자녀는 부모에게서 10년 동안 5,000만 원까지 세금 없이 받습니다 » lui donne déjà la règle. Il calcule de tête qu'il sera taxé sur 5,000만. |
| `02-menu-1` / `-suite1` | **Compris.** Le menu est clair et « 증여세 계산기 » est en 2e position. En bas de `-suite1`, le texte de la page dessous apparaît sous le menu (« 누구에게서 얼마를 받는지로… ») : petit défaut visuel. |
| `04-ko-jeungyeose-1` (page vide) | **Coince un peu.** Le champ est déjà rempli avec « 150,000,000 » en noir, comme une vraie saisie, et le résultat affiche « 970만 원 ». L'avertissement « 예: 성인 자녀가 부모에게서 1억 5,000만 원을 받는 경우 » est petit et gris (`-suite1`). S'il lit trop vite, il croit que 970만 le concerne. |
| `11-…-1` | **Compris.** « 누구에게서 받나요? » est déjà sur « 부모·조부모에게서 (나는 성인) ». Il tape 1억 dans « 이번에 받는 금액 ». « 같은 사람에게서 지난 10년 동안 받은 금액 » est à 0, ce qui est juste. « 아버지와 어머니는 같은 사람으로 봅니다 » est utile. |
| `11-…-suite1` | **Compris pour la date, hésitation pour le repli.** « 받은 날 » est déjà réglé sur aujourd'hui, et « 신고 마지막 날은 이 날짜로 정해집니다 » rassure. Le repli « (예시 값) » avec « 조부모가 손자녀에게 주나요? 아니요 » l'interroge : il vient de choisir « 부모·조부모 », doit-il changer quelque chose ? Le résultat **« 485만 원 »** est gros et lisible, avec l'explication sur fond orange. |
| `11-…-suite2` | **Compris.** Le détail est limpide, puis « 신고·납부 기한 2027년 2월 28일 ». Le « 다음 단계 » dit d'aller au 세무서 de son domicile. Lui pense « je ne vais pas aller à un guichet, je fais ça sur 홈택스 ? » : pas de réponse. Le lien « 나눠 주면 얼마나 줄어드는지 보기 » le trouble (voir difficulté 2). |
| `11-…-suite3` | **Compris.** Le paragraphe redit la règle. « 세무·법률사무소와 관계없는 독립 발행인 » le rassure. |
| `11-…-suite4` | **Partiellement.** La FAQ « 부모님께 5천만 원을 받으면 신고해야 하나요? » est proche de son cas mais ne le couvre pas (il a reçu 1억). Aucune question sur le 전세 ni sur « et si on appelle ça un prêt ? ». |
| `11-…-replis-*` | **Compris.** Les menus déroulants s'ouvrent normalement. Le repli « 혼인·출산 공제로 쓸 금액 » est expliqué par « 혼인신고 전후 2년… ». |
| `03`, `05` | Pas son sujet. Même structure, donc il reconnaît tout de suite le fonctionnement. |

## 4. Les fonctions

| Fonction | Trouvée | Comprise | Utile pour lui | Évidence /5 |
|---|---|---|---|---|
| Choix de situation sur l'accueil (« 무슨 일이 있으신가요? ») | oui | oui | oui | 4 |
| Liste « 계산기 16개 » | oui | oui | oui (accès direct) | 5 |
| Menu ☰ | oui | oui | oui | 4 |
| 증여세 계산기 (saisie et résultat) | oui | oui | **oui, sa réponse** | 5 |
| Date du don → date limite | oui | oui | oui | 5 |
| « 계산에 쓰는 다른 항목 바꾸기 (예시 값) » | oui | à moitié | peut-être (혼인 공제) | 2 |
| « 다음 단계 » | oui | oui | moyen (pas de 홈택스) | 3 |
| « 나눠 주면 얼마나 줄어드는지 보기 » | oui | oui | non (trop tard) | 2 |
| FAQ, « 전체 안내 », « 출처 » | oui | oui | moyen | 3 |
| « 함께 보면 좋은 계산기 » | oui | oui | non | 3 |

## 5. Enchaînement et navigation

Le chemin est court : accueil → « 증여세 계산기 » (lien sur l'accueil ou dans le menu) → une seule saisie → résultat. Le fil d'Ariane « 처음 / 증여세 계산기 » et une structure identique sur toutes les pages rendent la navigation prévisible.

Les seuls freins :
- sur la page vide, l'exemple prérempli ressemble à une vraie saisie ;
- après le résultat, le seul lien d'action pousse vers « nos 나눠 주면 », qui ne sert plus à rien pour lui ;
- aucun lien vers la déclaration elle-même.

## 6. Difficultés, par ordre d'importance

1. **Pas de « comment déclarer » concret (`11-…-suite2`).** Il lit « 세무서에 신고하고 세금을 냅니다 » et se demande s'il doit vraiment aller au guichet. Il peut remettre à plus tard, puis oublier.
   → Remplacer par : « **다음 단계:** 2027년 2월 28일까지 홈택스(온라인) 또는 주소지 세무서에서 증여세를 신고하고 485만 원을 내세요. »
2. **« 나눠 주면 얼마나 줄어드는지 보기 » sous un don déjà reçu (`11-…-suite2`).** Il croit qu'il peut encore étaler le don et réduire la taxe. C'est faux : il a reçu le 1억 aujourd'hui.
   → Si « 받은 날 » est aujourd'hui ou passé, remplacer par : « 다음에 또 받을 계획이라면: 10년 합산 규칙 보기 ».
3. **Le délai dépassé n'est pas chiffré (`11-…-suite1/2`).** « (기한 안에 신고할 때) » sous-entend que ce sera plus cher en retard, sans dire de combien. À 24 ans, c'est ce qui le ferait agir.
   → Ajouter sous la date : « 기한을 넘기면 3% 공제가 사라지고 신고·납부 가산세가 붙습니다. »
4. **Rien sur le 전세 (toutes les pages vues).** Sa vraie situation est « mes parents paient mon 보증금 ». Il se demande si on peut le traiter comme un prêt ou si le 집주인 et le fisc vont vérifier la provenance de l'argent. Le site ne dit rien.
   → Ajouter une FAQ : « 부모님이 전세 보증금을 주셨는데 빌린 돈으로 하면 증여세가 없나요? »
5. **Repli « (예시 값) » ambigu (`11-…-suite1`).** Il ne sait pas s'il doit y toucher. La ligne « 조부모가 손자녀에게 주나요? 아니요 » semble contredire « 부모·조부모에게서 » qu'il vient de choisir.
   → Titre : « 결과를 바꿀 수 있는 다른 조건 (해당 없으면 그대로) ». Et ajouter « 혼인 예정이면 1억 원 더 공제될 수 있어요 », un cas très parlant à son âge.
6. **Exemple prérempli qui ressemble à une saisie (`04-ko-jeungyeose-1`/`-suite1`).** « 150,000,000 » en noir et « 970만 원 » en gros : en lecture rapide, il prend ce chiffre pour le sien.
   → Mettre l'exemple en gris clair (placeholder), ou afficher au-dessus du résultat en gras : « 아직 예시입니다 — 받은 금액을 넣으세요 ».
7. **Phrase bancale dans « 다음 단계 ».** « 마지막 날은 받은 달의 말일부터 3개월, 결과의 신고·납부 기한입니다 » se lit mal.
   → « 마지막 날은 받은 달 말일부터 3개월 뒤인 2027년 2월 28일입니다. »
8. **Texte qui déborde sous le menu (`02-menu-suite1`).** Le texte de la page apparaît sous la dernière rubrique. C'est mineur, mais ça fait brouillon.

## 7. À garder

- Le titre qui reprend la promesse Google, et « 이 돈을 받으면 세금이 얼마일까 ».
- Une seule saisie suffit : relation et date déjà réglées sur le cas courant.
- Le résultat énorme « 485만 원 », expliqué en une phrase sur fond orange.
- Le détail ligne par ligne, avec le terme officiel entre parenthèses.
- La date limite calculée, accompagnée de « 신고 마지막 날은 이 날짜로 정해집니다 ».
- « 아버지와 어머니는 같은 사람으로 봅니다 », qui évite un piège classique.
- « 무료 · 회원가입 없음 · 입력한 금액은 이 기기 밖으로 나가지 않습니다 » et « 독립 발행인 », qui inspirent confiance.

## 8. Notes

Clarté : 8/10
Facilité : 8/10
Utilité : 8/10

Non vérifié : les réponses de la FAQ (non dépliées dans les captures) et le résultat du bouton « 재산을 주거나 받는다 » de l'accueil (pas de capture). La remarque « rien sur le 전세 » ne repose que sur ce qui est visible.
